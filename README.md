# CTO Workflow — Proposed LC Issuance Demo

This repository currently contains a **front-end design prototype** for the Proposed LC Issuance workflow.

## Run locally
Open `index.html` in a modern browser. No build step is required.

## Demo features
- LC issuance dashboard and sample application register
- New application form with supporting-document selection
- Application search and status filters
- My Approvals queue
- Prototype status actions (review, return, confirm, authorize, issue, reject)
- CSV export
- Responsive layout

## Important limitations
This is a UI demonstration only. It uses sample data and browser local storage. File selection records file names only; files are not uploaded to a server. There is no authentication, server-side authorization, secure document storage, audit-grade event log, BPM/CBS/SWIFT integration, or production approval control. Do not enter real customer information or use it for live LC processing.

The next development stage must add a secure backend, authenticated users, role/permission enforcement, protected document storage, immutable audit events, configurable approval rules, validation and integration controls before any production use.


## Secure document backend foundation (new)

A backend foundation is now available under `backend/`:
- OIDC access-token validation (requires Bank identity-provider configuration)
- PostgreSQL document metadata, version and application-access schema
- Private file storage using opaque keys
- PDF/JPEG/PNG signature validation and SHA-256 checksums
- Fail-closed ClamAV scanning requirement
- Protected document listing, preview and download API routes
- Document upload and audit-event recording

See [backend/README.md](backend/README.md) for setup and configuration.

**Important:** the existing `index.html` remains an offline demo and is not yet wired to this API. The backend has not been deployed or connected to the Bank identity provider, database or malware scanner. XLSX uploads are disabled in this first backend increment. Do not upload real customer documents until CTO, Information Security and the Bank's technology/control owners approve the environment and controls.
