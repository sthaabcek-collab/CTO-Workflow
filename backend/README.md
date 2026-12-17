# Secure Document API foundation

This is a backend foundation, not a production-approved bank deployment.

## Included
- OIDC JWT validation against configured issuer, audience and JWKS.
- CTO role claim validation and per-LC application permissions in PostgreSQL.
- Private filesystem storage with opaque storage keys.
- PDF/JPEG/PNG file-signature validation, configurable size limit, SHA-256 checksum and fail-closed ClamAV scanning.
- Version retention, protected preview/download and audit events.

XLSX is intentionally disabled until safe OOXML archive inspection is implemented and the Bank approves the file policy.

## Local setup
1. Install Node.js 22+ and PostgreSQL.
2. Create a database and apply schema.sql.
3. Copy .env.example to .env and configure a real Bank-approved OIDC issuer/audience/JWKS plus ClamAV clamscan.
4. Run npm install then npm start.
5. API listens on port 4174 by default. GET /health is a liveness check.

Placeholder identity settings are not usable. The service refuses to start without required configuration.

## Access provisioning
Create user_application_access mappings only after CTO and Information Security approve the role-to-application permission matrix. Non-admin users need explicit rows. The API does not infer application access from a role name.

## Upload
Multipart POST /api/applications/:applicationId/documents with category, optional remarks and one file. All API routes except /health require Authorization: Bearer <OIDC access token>.

## Mandatory deployment gates
- Bank-approved hosting, private object storage or encrypted persistent volume, TLS and managed secrets.
- Bank identity provider configuration and verified claim mapping.
- CTO role and application permission matrix plus source of application assignments.
- Monitored malware scanning; upload fails closed if unavailable.
- Backup/restore testing, retention/disposal, encryption and audit-log controls.
- Dedicated database role; restrict audit_events UPDATE/DELETE at database level.
- Security review, vulnerability testing and penetration testing.
- No real customer documents until all control owners approve.

The current index.html is not yet connected to this API. OIDC sign-in and API-backed document UI are a separate integration step. Do not use the demo identity label as authentication.
