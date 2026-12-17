# LC Issuance Demo Workflow Specification

> **TRAINING / TESTING ONLY — NOT FOR SWIFT TRANSMISSION.** All transaction details are fictional. The sample below is illustrative and is not a bank-approved MT700 template. Validate the current SWIFT MT700 specification, bank procedures and applicable rules before any production configuration.

## 1. Demo objective

Demonstrate a simple LC issuance workflow with automated system checks and mandatory human-in-the-loop controls. The system may extract, compare, validate and prepare a draft. It must never approve or issue an LC automatically.

## 2. End-to-end workflow

1. **Branch submission:** Register one case/reference and upload the signed/authorized LC application, proforma invoice and supporting documents.
2. **System extraction and validation:** Extract proposed MT700 fields. Check mandatory fields, formats, dates, currency, amount and cross-document consistency. Highlight missing, conflicting and low-confidence values. Prepare a draft only.
3. **Consolidated query:** Send one consolidated query to the branch through the demo BPM queue. Record replies and revised document versions, then rerun checks.
4. **LC Officer / maker:** Compare important fields with source documents; review terms, facility/limit, approvals, margin/funding, regulatory requirements and unusual conditions. Correct the draft and record review. Refer issues to Credit, Compliance, Treasury or Legal only when required.
5. **Customer confirmation:** Record confirmation against the exact draft version. Any change creates a new draft version and requires fresh confirmation.
6. **Supervisor / checker:** Independently verify the final draft against source documents, customer confirmation and required approvals. Return errors for correction. Maker and checker must be different users.
7. **SWIFT release simulation:** Demonstrate the final release stage only. No SWIFT connectivity or transmission is permitted in this demo.
8. **Record completion:** Retain the issued-message simulation, approvals, confirmation, documents, versions and audit history.

## 3. Dummy MT700 sample

This is simplified training content, not a complete or validated production message. Do not copy it into SWIFT.

```text
{4:
:27:1/1
:40A:IRREVOCABLE
:20:DEMO-LC-2026-001
:31C:261217
:40E:UCP LATEST VERSION
:31D:270630KATHMANDU
:50:ABC IMPORTS PVT LTD
KATHMANDU, NEPAL
:59:XYZ EXPORTS LTD
SINGAPORE
:32B:USD10000,00
:41A:DEMO BANK
BY PAYMENT
:42C:AT SIGHT
:43P:NOT ALLOWED
:43T:NOT ALLOWED
:44E:PORT OF LOADING SINGAPORE
:44F:PORT OF DISCHARGE KOLKATA
:44C:270430
:45A:SUPPLY OF 100 UNITS OF
DEMO INDUSTRIAL EQUIPMENT
AS PER PROFORMA INVOICE PI-DEMO-001
:46A:
1. SIGNED COMMERCIAL INVOICE IN 3 COPIES.
2. PACKING LIST IN 3 COPIES.
3. FULL SET OF CLEAN ON BOARD
   OCEAN BILLS OF LADING.
:47A:
ALL DOCUMENTS MUST QUOTE
THE ABOVE LC NUMBER.
:48:21 DAYS AFTER SHIPMENT
:49:WITHOUT
:71B:ALL BANK CHARGES OUTSIDE
ISSUING BANK COUNTRY FOR BENEFICIARY
-}
```

All parties, addresses, references, bank identifiers, routing, dates, ports, terms and clauses are fictional placeholders. The sample bank name is not a valid BIC.

## 4. System checks and human checks

| Field / item | System check | Human check |
|---|---|---|
| :20: Credit number | Unique reference and permitted format | Confirm reference and no duplicate case |
| :31C: Issue date | Date format and date logic | Confirm intended issue date |
| :40A: Form of credit | Permitted code/value | Confirm requested type is approved |
| :40E: Applicable rules | Presence and supported value | Confirm applicable rules and agreed variations |
| :31D: Expiry | Date/place presence and logical date | Confirm expiry is acceptable and matches application |
| :50: Applicant / :59: Beneficiary | Extract and compare names across documents | Verify legal names and party details |
| :32B: Currency and amount | Currency code, numeric format and arithmetic/limits where integrated | Confirm against application, invoice and approved facility |
| :41a: Available with/by | Completeness and permitted format | Confirm nominated bank and availability method |
| :42C: Drafts at | Format where applicable | Confirm tenor and payment terms |
| :43P / :43T | Selected values and consistency | Confirm trade arrangement |
| :44A-F: Shipment | Required dates/places and obvious conflicts | Confirm route, ports and latest shipment date |
| :45A: Goods | Compare with application/invoice; flag differences | Check clarity, consistency and acceptability |
| :46A: Documents | Compare with checklist/template | Check each requirement is clear and practical |
| :47A: Conditions | Flag non-standard wording and deviations | Review clauses; refer legal/compliance issues as needed |
| :48: Presentation period | Format and date logic | Confirm period is appropriate |
| :49: Confirmation | Permitted value | Confirm whether required/approved |
| :71B: Charges | Presence and format | Confirm allocation against application and policy |

System flags and proposed corrections must not silently change commercial terms or make credit, compliance, legal or documentary acceptability decisions.

## 5. Demo roles

- **Branch / customer:** Submit information, resolve queries and confirm the exact draft.
- **LC Drafting & Exception Review Officer (maker):** Verify source documents, prepare/correct the draft, manage exceptions and submit for approval.
- **Specialist control owner:** Record a referred Credit, Compliance, Treasury or Legal decision when needed.
- **LC Compliance & Issuance Supervisor (checker):** Independently verify and authorize; must not be the maker.
- **Authorized SWIFT releaser:** Represent the final bank-controlled release step. In the demo this is simulation only.
- **System / BPM:** Register case, assist extraction and checks, consolidate queries and maintain version/audit history.

## 6. Non-negotiable controls

**System prepares and flags → LC Officer checks → Customer confirms → Supervisor independently approves → Authorized personnel release through SWIFT.**

- No automated approval or SWIFT transmission.
- No maker may approve their own work.
- Customer confirmation is bound to a specific draft version.
- Any draft change after confirmation invalidates that confirmation and requires fresh confirmation.
- Required information, approvals and compliance alerts must be resolved before the demo can reach the simulated release step.
- All screens, records and exports must be visibly marked DEMO / DUMMY DATA.

## 7. Pilot staffing hypothesis

The working proposal is 3 pooled LC Officers and 1 Issuance Supervisor versus the current planning assumption of 7 processing staff and 2 supervisors. This is a pilot hypothesis only, not an automatic headcount decision. Validate volumes, complexity, peak workload, turnaround, rework and control performance before any staffing decision.

## 8. Production boundary

Before production use, obtain approval from CTO, Credit, Compliance, Legal, IT/Security and relevant governance owners. Validate against bank policy, applicable Nepal Rastra Bank requirements, current SWIFT standards and relevant documentary-credit rules. Production hosting, identity, storage, integrations and authorization are outside this dummy-data demo.
