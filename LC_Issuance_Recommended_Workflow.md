# Simple LC Issuance Workflow with Dummy MT700
## System checks + human-in-the-loop approval

> **IMPORTANT: TRAINING / TESTING ONLY — NOT FOR SWIFT TRANSMISSION.**
> All names, addresses, references and transaction details below are fictional. This illustrative sample is not a bank-approved MT700 template. Confirm the current SWIFT MT700 message specification, bank procedures and applicable rules before configuring a production system.

## 1. Simple workflow

1. **Branch submits LC request**
   - Upload the signed/authorized LC application, proforma invoice and supporting documents in BPM.
   - BPM creates one case/reference number.

2. **System reads and checks the application**
   - Extract proposed MT700 fields from the application and supporting documents.
   - Check mandatory fields, formats, dates, amounts, currency and consistency between documents.
   - Highlight missing, conflicting or low-confidence information.
   - System prepares a *draft only*; it does not approve or issue the LC.

3. **Branch corrects missing information**
   - System sends one consolidated query through BPM.
   - Branch/customer supplies corrections and uploads revised documents.
   - System repeats the checks and keeps the document/version history.

4. **LC Officer reviews the draft**
   - Compare every important field with the original application and supporting documents.
   - Check LC terms, facility/limit, approvals, margin/funding, regulatory requirements and unusual conditions.
   - Correct the draft and record the review in BPM.
   - Refer specific issues to Credit, Compliance, Treasury or Legal only when required.

5. **Customer confirms the draft**
   - Send the reviewed draft to the branch/customer.
   - Record confirmation against the exact draft version.
   - If the customer requests a change, update and recheck the draft; obtain fresh confirmation.

6. **Supervisor independently verifies and authorizes**
   - Check the final draft against the application, supporting documents, customer confirmation and required approvals.
   - Confirm all exceptions are resolved and maker-checker separation is maintained.
   - Return any error for correction. The preparer must not approve their own work.

7. **Authorized personnel release through SWIFT**
   - Generate the final message from the approved draft.
   - Release only through the bank's approved SWIFT dual-control process.
   - No automated release based solely on system checks.

8. **System completes the record**
   - Store the issued message, approvals, customer confirmation and supporting documents.
   - Update the relevant LC register/system and notify the branch/customer.

## 2. Dummy MT700 — illustrative example

The following is a simplified training example showing typical field content. It is not a complete or validated production message.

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

**Illustrative data only:** The issuing/receiving bank identifiers, routing, field options, dates, ports, document requirements, clauses and message syntax must be checked and completed against the actual transaction and current SWIFT standards. The sample's bank name is a placeholder, not a valid BIC. Do not copy this message into SWIFT.

## 3. System checks and human checks

| MT700 / application item | System check | Human-in-the-loop check |
|---|---|---|
| :20: Documentary credit number | Unique reference and permitted format | Officer confirms reference and no duplicate case |
| :31C: Date of issue | Valid date format and date logic | Officer confirms correct issuance date |
| :40A: Form of credit | Check permitted code/value | Officer confirms requested type is approved |
| :40E: Applicable rules | Check field is present and value is supported | Officer confirms applicable rules and any agreed variation |
| :31D: Expiry | Check date and place are present and logical | Officer checks expiry is acceptable and matches application |
| :50: Applicant / :59: Beneficiary | Extract names and compare across documents; flag differences | Officer verifies legal names and relevant party details |
| :32B: Currency and amount | Validate currency code, numeric format and arithmetic/limits where integrated | Officer confirms amount against application, invoice and approved facility |
| :41a: Available with/by | Check field completeness and permitted format | Officer confirms nominated bank and availability method are appropriate |
| :42C: Drafts at | Check field format if applicable | Officer confirms tenor and payment terms |
| :43P: Partial shipments / :43T: Transshipment | Check selected values and consistency | Officer confirms they match the trade arrangement |
| :44A-F: Shipment details | Check required dates/places and obvious date conflicts | Officer checks route, ports and latest shipment date |
| :45A: Goods description | Compare with application and invoice; flag differences | Officer checks clarity, consistency and acceptability |
| :46A: Documents required | Check list against approved checklist/template | Officer checks each document requirement is clear and practical |
| :47A: Additional conditions | Flag non-standard wording and prohibited/template deviations | Officer reviews clauses; refer legal/compliance issues when needed |
| :48: Presentation period | Check field format and date logic | Officer confirms period is appropriate |
| :49: Confirmation instructions | Check permitted value | Authorized person confirms whether confirmation is required/approved |
| :71B: Charges | Check field presence/format | Officer confirms allocation matches application and bank policy |

The system may flag and propose corrections, but it must not silently change commercial terms or make credit, compliance, legal or documentary acceptability decisions.

## 4. Who does what?

| Participant | Responsibility |
|---|---|
| System / BPM | Register case, read documents, prepare draft fields, run rule checks, raise one consolidated query and keep audit trail |
| Branch / customer | Submit accurate information, resolve queries and confirm the draft |
| LC Officer (maker) | Verify source documents and LC terms, correct MT700, manage exceptions and submit for approval |
| Specialist control owner | Decide referred credit, compliance, treasury or legal matters within their authority |
| LC Supervisor (checker) | Independently verify and authorize the final LC |
| Authorized SWIFT releaser | Release under the bank's dual-control arrangements |

## 5. Lean staffing recommendation

Pilot with **3 pooled LC Officers and 1 Issuance Supervisor**, compared with the current 7 processing staff and 2 supervisors dedicated to LC issuance in the working proposal.

- Use one BPM queue and cross-train officers.
- Automate routine reading, field population and consolidated queries.
- Keep the supervisor independent from preparation and retain final authorization.
- Involve specialist teams only for cases requiring their decisions.
- Maintain appropriate backup authorization coverage.

This is a pilot sizing proposal, not an automatic permanent headcount decision. Validate actual volumes, complexity, peak workload, turnaround, rework and control performance before reducing staffing.

## 6. Non-negotiable control

**System prepares and flags → LC Officer checks → Customer confirms → Supervisor independently approves → Authorized personnel release through SWIFT.**

No LC may proceed while required information, approvals or compliance alerts remain unresolved. No maker may approve their own work. Automated checks do not replace human judgment or bank authorization.

Before production implementation, obtain approval from CTO, Credit, Compliance, Legal, IT/Security and relevant governance owners, and validate the workflow against bank policy, applicable Nepal Rastra Bank requirements, current SWIFT standards and relevant documentary-credit rules.
