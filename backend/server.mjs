import Fastify from 'fastify';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import multipart from '@fastify/multipart';
import pg from 'pg';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { fileTypeFromBuffer } from 'file-type';
import { createHash, randomUUID } from 'node:crypto';
import { mkdir, writeFile, readFile, unlink } from 'node:fs/promises';
import path from 'node:path';
import { spawn } from 'node:child_process';

const required=['DATABASE_URL','OIDC_ISSUER','OIDC_AUDIENCE','OIDC_JWKS_URL','ANTIVIRUS_COMMAND'];
for (const key of required) if (!process.env[key]) throw new Error('Missing required environment variable: '+key);
const app=Fastify({logger:true,bodyLimit:Number(process.env.MAX_FILE_BYTES||10485760)+1048576});
await app.register(helmet);
await app.register(rateLimit,{max:60,timeWindow:'1 minute'});
await app.register(multipart,{limits:{fileSize:Number(process.env.MAX_FILE_BYTES||10485760),files:1,fields:5}});
const {Pool}=pg;
const pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.DATABASE_SSL==='true'?{rejectUnauthorized:true}:undefined});
const root=path.resolve(process.env.PRIVATE_STORAGE_DIR||'./private-document-storage');
await mkdir(root,{recursive:true,mode:0o700});
const jwks=createRemoteJWKSet(new URL(process.env.OIDC_JWKS_URL));
const allowedRoles=new Set(['CTO_ADMIN','LC_DRAFTING_OFFICER','LC_COMPLIANCE_SUPERVISOR']);
const categories=new Set(['LC Application','Proforma Invoice','Sales Contract / Purchase Order','Import / Export Permit or Licence','Insurance Document','Transport / Shipping Document','Beneficiary / Applicant Supporting Document','Bank / Regulatory Approval','Customer Confirmation','Other Supporting Document']);
const maxBytes=Number(process.env.MAX_FILE_BYTES||10485760);
const cleanName=n=>path.basename(String(n||'file')).replace(/[^a-zA-Z0-9._-]/g,'_').slice(0,150)||'file';

async function auth(req,reply){
 const token=(req.headers.authorization||'').match(/^Bearer (.+)$/i)?.[1];
 if(!token)return reply.code(401).send({error:'Authentication required'});
 try{
  const {payload}=await jwtVerify(token,jwks,{issuer:process.env.OIDC_ISSUER,audience:process.env.OIDC_AUDIENCE});
  const claims=Array.isArray(payload.roles)?payload.roles:Array.isArray(payload.groups)?payload.groups:[];
  const role=claims.find(r=>allowedRoles.has(r));
  if(!payload.sub||!role)return reply.code(403).send({error:'No authorized CTO role'});
  req.actor={id:String(payload.sub),role};
 }catch{return reply.code(401).send({error:'Invalid or expired access token'});}
}
async function hasAccess(req,reply,appId,permission){
 if(req.actor.role==='CTO_ADMIN')return true;
 const {rows}=await pool.query('SELECT '+permission+' FROM user_application_access WHERE user_id=$1 AND application_id=$2',[req.actor.id,appId]);
 if(!rows[0]?.[permission]){reply.code(403).send({error:'No access to this LC application'});return false;}
 return true;
}
async function audit(actor,action,appId,docId,version,outcome,details={}){
 await pool.query('INSERT INTO audit_events(actor_id,action,application_id,document_id,version_number,outcome,details) VALUES($1,$2,$3,$4,$5,$6,$7)',[actor,action,appId,docId,version,outcome,JSON.stringify(details)]);
}
async function scan(buffer){
 return new Promise((resolve,reject)=>{
  const child=spawn(process.env.ANTIVIRUS_COMMAND,['--no-summary','--stdout','-'],{stdio:['pipe','ignore','pipe']});
  let err='';child.stderr.on('data',d=>err+=d.toString());child.on('error',reject);
  child.on('close',code=>code===0?resolve(true):code===1?resolve(false):reject(new Error('Scanner unavailable: '+err.slice(0,200))));
  child.stdin.end(buffer);
 });
}
async function detect(buffer,filename){
 const type=await fileTypeFromBuffer(buffer),ext=path.extname(filename).toLowerCase();
 const map={'.pdf':'application/pdf','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png'};
 if(!type||!map[ext]||type.mime!==map[ext])throw new Error('Only genuine PDF, JPEG and PNG files are accepted in this release');
 return type.mime;
}
app.get('/health',async()=>({status:'ok',service:'cto-document-api'}));
app.get('/api/applications/:applicationId/documents',{preHandler:auth},async(req,reply)=>{
 const id=req.params.applicationId;if(!await hasAccess(req,reply,id,'can_read'))return;
 const {rows}=await pool.query("SELECT d.id,d.application_id,d.category,d.original_filename,d.current_version,d.status,v.version_number,v.detected_mime,v.file_size,v.checksum_sha256,v.scan_status,v.uploaded_by,v.uploaded_at,v.remarks FROM lc_documents d JOIN lc_document_versions v ON v.document_id=d.id WHERE d.application_id=$1 AND d.status='ACTIVE' ORDER BY d.created_at DESC,v.version_number DESC",[id]);
 return rows;
});
app.post('/api/applications/:applicationId/documents',{preHandler:auth},async(req,reply)=>{
 const appId=req.params.applicationId;if(!await hasAccess(req,reply,appId,'can_upload'))return;
 const part=await req.file();if(!part)return reply.code(400).send({error:'File is required'});
 const category=String(part.fields.category?.value||''),remarks=String(part.fields.remarks?.value||'').slice(0,1000);
 if(!categories.has(category))return reply.code(400).send({error:'Invalid document category'});
 let buffer;try{buffer=await part.toBuffer()}catch{return reply.code(413).send({error:'File exceeds size limit'})}
 if(!buffer.length||buffer.length>maxBytes)return reply.code(413).send({error:'Invalid file size'});
 let mime;try{mime=await detect(buffer,part.filename)}catch(e){return reply.code(415).send({error:e.message})}
 let isClean;try{isClean=await scan(buffer)}catch(e){req.log.error(e);return reply.code(503).send({error:'Malware scanner unavailable; upload rejected'})}
 if(!isClean)return reply.code(422).send({error:'Malware detected; upload rejected'});
 const client=await pool.connect(),newId=randomUUID(),key=randomUUID(),checksum=createHash('sha256').update(buffer).digest('hex'),target=path.join(root,key);
 try{
  await client.query('BEGIN');
  const found=await client.query("SELECT id,current_version FROM lc_documents WHERE application_id=$1 AND category=$2 AND original_filename=$3 AND status='ACTIVE' FOR UPDATE",[appId,category,cleanName(part.filename)]);
  let docId=newId,version=1;
  if(found.rows[0]){docId=found.rows[0].id;version=Number(found.rows[0].current_version)+1;}
  else await client.query('INSERT INTO lc_documents(id,application_id,category,original_filename,current_version,created_by) VALUES($1,$2,$3,$4,1,$5)',[docId,appId,category,cleanName(part.filename),req.actor.id]);
  await writeFile(target,buffer,{flag:'wx',mode:0o600});
  await client.query("INSERT INTO lc_document_versions(document_id,version_number,storage_key,detected_mime,file_size,checksum_sha256,scan_status,uploaded_by,remarks) VALUES($1,$2,$3,$4,$5,$6,'CLEAN',$7,$8)",[docId,version,key,mime,buffer.length,checksum,req.actor.id,remarks]);
  if(found.rows[0])await client.query('UPDATE lc_documents SET current_version=$2 WHERE id=$1',[docId,version]);
  await client.query("INSERT INTO audit_events(actor_id,action,application_id,document_id,version_number,outcome,details) VALUES($1,'DOCUMENT_UPLOAD',$2,$3,$4,'SUCCESS',$5)",[req.actor.id,appId,docId,version,JSON.stringify({filename:cleanName(part.filename),checksum})]);
  await client.query('COMMIT');
  return reply.code(201).send({documentId:docId,version,filename:cleanName(part.filename),size:buffer.length,mime,checksum,scanStatus:'CLEAN'});
 }catch(e){await client.query('ROLLBACK');try{await unlink(target)}catch{}req.log.error(e);return reply.code(500).send({error:'Upload could not be completed'});}
 finally{client.release();}
});
async function serve(req,reply,inline){
 const {documentId,version}=req.params;
 const {rows}=await pool.query("SELECT d.application_id,d.original_filename,d.status,v.storage_key,v.detected_mime,v.scan_status FROM lc_documents d JOIN lc_document_versions v ON v.document_id=d.id WHERE d.id=$1 AND v.version_number=$2",[documentId,Number(version)]);
 const d=rows[0];if(!d||d.status!=='ACTIVE')return reply.code(404).send({error:'Document version not found'});
 if(!await hasAccess(req,reply,d.application_id,'can_read'))return;
 if(d.scan_status!=='CLEAN')return reply.code(423).send({error:'Document not cleared for access'});
 try{await audit(req.actor.id,inline?'DOCUMENT_PREVIEW':'DOCUMENT_DOWNLOAD',d.application_id,documentId,Number(version),'SUCCESS')}catch{return reply.code(500).send({error:'Audit event could not be recorded'})}
 const data=await readFile(path.join(root,d.storage_key));
 reply.header('Content-Type',d.detected_mime).header('X-Content-Type-Options','nosniff').header('Content-Disposition',(inline?'inline':'attachment')+'; filename="'+cleanName(d.original_filename)+'"').header('Cache-Control','private, no-store');
 return reply.send(data);
}
app.get('/api/documents/:documentId/versions/:version/download',{preHandler:auth},(req,reply)=>serve(req,reply,false));
app.get('/api/documents/:documentId/versions/:version/preview',{preHandler:auth},(req,reply)=>serve(req,reply,true));
app.setErrorHandler((e,req,reply)=>{req.log.error(e);if(!reply.sent)reply.code(500).send({error:'Internal server error'});});
await app.listen({host:'0.0.0.0',port:Number(process.env.PORT||4174)});
