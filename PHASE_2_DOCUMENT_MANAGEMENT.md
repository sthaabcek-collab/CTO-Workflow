# Phase 2 — Document Management

## Objective

Provide controlled document intake and lifecycle management for each LC application. The current `index.html` is a browser-only prototype: its file input records filenames and does not upload or retain file contents. Phase 2 must not present that behaviour as a completed upload.

## Scope

1. Upload one or more documents against an existing LC application.
2. Classify each document using a controlled category list.
3. Show document metadata, upload status, uploader and upload timestamp.
4. Preview supported formats in the browser through a protected download/preview endpoint.
5. Download the original file without exposing a public storage URL.
6. Add a new version while retaining prior versions and their audit history.
7. Record document actions in the application audit trail.
8. Enforce role- and case-level access on the server, not only in the interface.

## Initial document categories

- LC Application
- Proforma Invoice
- Sales Contract / Purchase Order
- Import / Export Permit or Licence
- Insurance Document
- Transport / Shipping Document
- Beneficiary / Applicant Supporting Document
- Bank / Regulatory Approval
- Customer Confirmation
- Other Supporting Document

CTO administrators should be able to maintain the category list. Category changes must not rewrite historical document metadata.

## Document metadata

Each uploaded version should retain:

| Field | Purpose |
|---|---|
| document_id | Stable logical document identifier |
| application_id | Parent LC application |
| category | Controlled document category |
| original_filename | Filename supplied by the uploader |
| storage_key | Private object-storage key; never a public URL |
| content_type | Detected MIME type |
| file_size | Bytes |
| checksum_sha256 | Integrity verification |
| version_number | Sequential version within the logical document |
| uploaded_by | Authenticated user ID |
| uploaded_at | Server-generated timestamp |
| scan_status | Pending, Clean, Quarantined or Failed |
| status | Active, Superseded or Deleted (soft-delete) |
| remarks | Optional uploader note |

## Security and control requirements

- Accept files only from an allowlist agreed by CTO and Information Security. Initial proposal: PDF, JPG/JPEG, PNG and XLSX. Do not trust the browser-provided MIME type; inspect file signatures server-side.
- Set configurable per-file and per-application size limits.
- Require authenticated sessions and enforce application-level permissions for upload, preview, download, version replacement and deletion.
- Store files in private object storage or a private persistent volume. Never store customer documents in the Git repository, browser local storage or a public static directory.
- Generate opaque storage keys; retain the original filename only as metadata.
- Scan files for malware before making them available for preview/download. Quarantine files while scanning and reject failed scans.
- Protect preview/download endpoints against path traversal, IDOR and unauthorized cross-application access.
- Use HTTPS in deployed environments and encrypt storage/backups according to Bank policy.
- Log upload, preview, download, version creation, quarantine, soft-delete and administrative actions.
- Do not allow hard deletion through the normal user interface. Retention and disposal must follow the Bank's approved records policy.
- Apply rate limits and request-size limits. Add CSRF protection if cookie-based sessions are used.
- Do not use real customer data until Information Security, CTO and relevant control owners approve the deployment and operating controls.

## Proposed API

All endpoints require authentication. The server must authorize access to the requested application and document on every request.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/applications/:applicationId/documents` | List documents and versions |
| POST | `/api/applications/:applicationId/documents` | Upload a new document |
| GET | `/api/documents/:documentId/versions/:version/download` | Protected download |
| GET | `/api/documents/:documentId/versions/:version/preview` | Protected inline preview |
| POST | `/api/documents/:documentId/versions` | Add a new version |
| PATCH | `/api/documents/:documentId` | Update permitted metadata |
| DELETE | `/api/documents/:documentId` | Soft-delete, subject to permission and retention rules |

Upload requests should use multipart form data with the file, category and optional remarks. The API must return the document metadata and scan status, not a public storage URL.

## Suggested data model

- `lc_documents`: one row per logical document, linked to an LC application.
- `lc_document_versions`: immutable metadata for every uploaded version, including checksum and storage key.
- `audit_events`: append-only events for document and workflow actions.
- `users`, `roles`, `permissions` and application assignments: used by server-side authorization.

A new version creates a new `lc_document_versions` row. It must not overwrite the previous file. The active version pointer can be updated transactionally after the new file passes validation and malware scanning.

## User interface behaviour

- Add a Documents workspace and a Documents panel within each application.
- Show category, filename, version, size, uploader, upload time and scan status.
- Provide Upload, Preview, Download and Version History actions according to the user's permissions.
- Show a clear pending-scan or quarantined state; never offer a quarantined file for preview/download.
- Require confirmation before soft-delete or adding a replacement version.
- Keep a visible audit/history timeline.
- On upload failure, retain the form state and show a useful error; do not create a successful document record.

## Dependencies and release gates

Before enabling real uploads, confirm:
1. Approved hosting environment and private storage choice (Render persistent disk/private service or Bank-managed infrastructure).
2. Bank-approved file types, maximum file sizes, malware-scanning service and retention schedule.
3. Identity provider/session approach and the exact role-to-permission matrix.
4. Whether branch users may upload after CTO receipt and who may preview/download each category.
5. Backup, disaster recovery, encryption and audit-log retention requirements.

## Acceptance criteria

- A permitted user can upload an allowed file to the correct LC application.
- A user without application access cannot list, preview or download its documents, even by changing an ID in the URL.
- The server validates type and size and computes the checksum.
- A file remains unavailable until its scan status is Clean.
- Re-uploading a document creates a new version and preserves the old version.
- Authorized users can preview/download each retained version.
- Every document action records actor, timestamp, application, document/version and outcome.
- Invalid, oversized, malicious or unauthorized uploads are rejected without creating an active document.
- No document binary or customer information is committed to Git.

## Current implementation status

**Not implemented yet.** The existing demo's file input records filenames only. This specification is the Phase 2 control and build baseline; it is not evidence of a working secure upload service.
