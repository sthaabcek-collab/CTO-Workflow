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
