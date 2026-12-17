# Recommended LC Issuance Workflow
## Human-in-the-loop controls and lean staffing model

### 1. Purpose and design principles

This workflow redesigns the LC issuance process described in the existing CTO working proposal. The current arrangement has 7 LC processing staff and 2 supervisors. The proposal introduces automated document reading, system-prepared MT700 fields, consolidated clarification requests and human review.

The recommended design aims to:
- Reduce repetitive manual data entry and duplicate checking.
- Keep accountable human decisions for trade, compliance, wording and authorization.
- Preserve maker-checker independence and dual control over SWIFT release.
- Route specialist approvals only when a defined risk or policy trigger applies.
- Use one BPM case record as the source of truth from application to issuance.

Automation is decision support. It must not independently approve an LC, waive a discrepancy, interpret ambiguous legal wording, override a limit, or release a SWIFT message.

### 2. Recommended lean team

**Pilot core team: 3 pooled LC officers + 1 issuance supervisor.**

| Role | Pilot allocation | Accountability |
|---|---:|---|
| LC Processing / Review Officers | 3 | Intake exception handling, substantive review, MT700 draft validation, customer clarification and case follow-up. Officers work as a pooled team, not separate desks for each channel. |
| LC Issuance Supervisor | 1 | Independent final review, control oversight and authorization under the bank's delegated authority. |
| Specialist control owners | Existing shared resources, as triggered | Credit, Compliance/AML, Treasury/FX, Legal or other relevant control owner decides matters within their mandate. Not a routine approval layer for every case. |
| Branch / customer | Existing roles | Complete application, provide accurate underlying trade information, respond to consolidated queries and confirm the draft. |

The four-person core is a **pilot sizing hypothesis**, not a proven permanent staffing requirement. Validate it against actual monthly volumes, complexity mix, peak-day arrivals, rework rates, leave/absence cover and service-level targets. If volumes do not support three officers, adjust only after measured workload and resilience analysis. Maintain trained backup authorization coverage without allowing self-approval.

### 3. End-to-end workflow

1. **Application submission — Branch/customer**
   - Submit the LC application and supporting documents through one BPM intake route.
   - Capture structured mandatory data and attach the proforma invoice and required supporting documents.
   - Email/counter requests, where still accepted, must be registered in BPM before processing; they must not create parallel untracked workflows.
   - Branch confirms customer identity, authority to request the LC and completeness of information within its responsibility.

2. **Automated intake and extraction — System**
   - Register a unique case ID and timestamp.
   - OCR/extract applicant, beneficiary, amount, currency, expiry, shipment dates, ports, goods description, availability, presentation period, charges and requested documents.
   - Compare extracted values across the application and supporting documents; identify missing, unreadable, conflicting or low-confidence fields.
   - Retrieve relevant customer/facility/reference data from approved systems where integration is available.
   - Display source document and page reference beside each extracted field so an officer can verify it.
   - System validation is a preliminary check only; it is not a compliance or credit approval.

3. **Completeness gate and consolidated query — System/branch**
   - If mandatory information is missing or inconsistent, generate one consolidated query list.
   - Return the complete query to the branch/customer in BPM; avoid repeated piecemeal emails.
   - On resubmission, preserve prior versions and rerun validation.
   - Do not progress an incomplete application to final drafting.

4. **Substantive review and MT700 draft — LC officer**
   - A designated officer reviews the original application and evidence, not just the OCR output.
   - Verify consistency of parties, amount, currency, goods, shipment and presentation terms, expiry, place of expiry, availability, required documents, charges and special conditions.
   - Check facility/limit availability, required approvals, margin/funding arrangements and applicable internal and regulatory requirements using authoritative systems and records.
   - Review standard clauses against approved templates; non-standard, ambiguous or conflicting clauses must be escalated.
   - Validate the proposed MT700 fields against the source documents and record the review outcome in BPM.
   - The officer may prepare and revise the draft but cannot authorize their own LC.

5. **Risk-triggered specialist referral — Relevant control owner**
   - Route only triggered issues to the relevant owner: Credit for facility/limit or approval exceptions; Compliance for AML, sanctions, restricted parties/countries or other compliance alerts; Treasury for FX/deal matters; Legal for unusual or ambiguous legal clauses.
   - The specialist makes and records the decision within their delegated mandate.
   - A referral must have a reason code, owner, timestamp, outcome and evidence.
   - Unresolved mandatory approval or alert = hold; no issuance.
   - Do not add all specialist teams as serial signatories to every routine LC.

6. **Customer draft confirmation — Branch/customer**
   - Send the reviewed draft through the approved channel for customer confirmation.
   - Record the exact draft version confirmed and the confirmation evidence.
   - Any amendment requested by the customer must be logged and revalidated.
   - Changes affecting credit, compliance, risk, facility or previously approved terms return to the relevant approval owner before proceeding.

7. **Independent final verification — Issuance supervisor**
   - Independently compare the final MT700 against the approved application, supporting documents, customer-confirmed draft and all mandatory approvals.
   - Confirm that exceptions are resolved, required checks are evidenced and the message is complete and internally consistent.
   - Confirm maker/checker separation and authorization limits.
   - Reject/return the case with specific reasons if any item is incomplete or incorrect.
   - Supervisor authorization is a human control and must not be replaced by an automated score.

8. **SWIFT issuance — Authorized personnel**
   - Generate the final message from the approved version.
   - Apply the bank's configured dual-control process and SWIFT authorization entitlements.
   - The person who prepared the transaction must not be the sole authorizer/releaser.
   - Release only after all mandatory controls and approvals are complete.
   - Failed, rejected or repaired messages must be logged and reconciled.

9. **Post-issuance closure — System/LC officer**
   - Save the final issued MT700, message reference, approvals, customer confirmation, source documents, queries and review history in the case record.
   - Update LC register, core banking/trade system and required reporting records.
   - Notify the branch/customer through the approved channel.
   - Close the case only when issuance and record updates are confirmed.

### 4. Human-in-the-loop and decision rights

| Activity / decision | System may do | Human accountability |
|---|---|---|
| Document intake and OCR | Read, classify, extract, flag low confidence | Officer verifies critical fields against source documents |
| Completeness and consistency | Apply rules and create query list | Officer/branch resolves ambiguity and confirms evidence |
| Standard MT700 preparation | Populate proposed fields from verified data and approved templates | LC officer validates wording and field mapping |
| Credit/facility eligibility | Retrieve data and flag threshold/exception | Authorized Credit owner decides exceptions and approvals |
| AML/sanctions alerts | Screen and raise potential matches | Compliance resolves alerts and records disposition |
| Non-standard clauses | Flag against approved clause library | LC officer reviews; Legal/control owner decides where required |
| Customer confirmation | Send draft and capture version/evidence | Customer/authorized branch confirms |
| Final issuance | Prepare message and run technical validation | Independent supervisor authorizes |
| SWIFT release | Route to authorized queue | Authorized human(s) release under dual control |

### 5. Staffing economy and segregation of duties

- Replace channel-based or repetitive task allocation with one pooled queue and cross-trained officers.
- Use the three officers flexibly: one may own a case from substantive review through customer query resolution, while another officer can provide independent review only where the risk policy requires it. The supervisor remains the final independent authorizer.
- Do not create a separate employee role for OCR review, data entry, query preparation or routine template drafting; these should be system functions with officer exception oversight.
- Keep maker and final authorizer separate. No user may create and approve/release the same LC.
- Specialist teams should be consulted by exception, not inserted into every workflow.
- Maintain a named backup supervisor/authorized releaser for continuity, subject to the same segregation and delegated authority.
- Do not reduce staffing solely on the basis of projected automation. First measure the pilot's actual touch time, exception rate, rework, queue age and peak workload.

### 6. Exception and escalation rules

The case must stop and be referred when:
- OCR confidence is below the bank-approved threshold for a critical field, or the source is unreadable.
- Application, proforma invoice, approvals or supporting evidence conflict.
- Facility, limit, margin, funding or delegated approval is absent or insufficient.
- A sanctions/AML alert or regulatory restriction remains unresolved.
- A clause is non-standard, ambiguous, contradictory or outside approved templates.
- Customer requests a material change after confirmation.
- System integration, audit evidence, message generation or authorization control fails.

Every exception must have an owner, reason code, status, due date, decision/evidence and complete audit history. No silent override or manual bypass; emergency/manual processing must follow an approved contingency procedure with documented authorization and subsequent reconciliation.

### 7. Suggested service and control measures

Track at least:
- Application-to-completeness decision time.
- Complete-application-to-draft time.
- Draft-to-customer-confirmation time.
- Confirmation-to-issuance time.
- First-time-right rate and average clarification rounds.
- Percentage of fields corrected after OCR.
- Exception rate by category and age of pending referrals.
- Rework, repair and post-issuance correction rate.
- Cases processed per officer and actual staff touch time.
- Maker-checker breaches, unauthorized overrides and audit exceptions (target: zero).

Set service targets only after establishing a baseline and agreeing them with business, risk and operations stakeholders.

### 8. Implementation plan

**Phase 1 — Standardize:** Define mandatory application fields, document checklist, approved MT700 clause library, exception reason codes, role entitlements and BPM case states.

**Phase 2 — Configure and test:** Implement OCR with field-level source traceability, validation rules, consolidated queries, version control, audit logs and role-based access. Test false positives/negatives and integration failures.

**Phase 3 — Controlled pilot:** Run the four-person core-team hypothesis on a defined sample/period. Keep existing controls and staffing available as fallback. Sample-check both routine and exception cases.

**Phase 4 — Measure and adjust:** Compare actual volumes, touch time, rework, turnaround, control incidents and staff utilization against baseline. Adjust staffing only when evidence supports it.

**Phase 5 — Scale:** Obtain sign-off from CTO, Compliance, Credit, IT/Security and relevant governance owners; then roll out with training, SOPs, contingency arrangements and periodic quality assurance.

### 9. Key design conclusion

The best economy is not to remove the independent checker or automate the approval decision. It is to eliminate duplicate data entry, repeated manual comparison, fragmented communication and unnecessary serial referrals. A small pooled team can handle routine cases with system assistance while humans retain responsibility for substantive review, exceptions, final authorization and SWIFT release.

**Important:** This is an operating-process recommendation based on the supplied CTO working proposal. Before production use, validate it against the bank's current policies, delegated authorities, applicable Nepal Rastra Bank requirements, sanctions/AML controls, SWIFT security standards and relevant documentary-credit rules.
