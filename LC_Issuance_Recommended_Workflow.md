# Simple LC Issuance Workflow
## Lean process with human review and authorization

### Recommended workflow steps

1. **Branch/customer submits the application**
   - Submit the completed LC application, proforma invoice and supporting documents through BPM.
   - Register any email or counter request in BPM so every case has one tracking number.

2. **System checks and reads the documents**
   - Check whether required information and documents are present.
   - Read key details and prepare proposed MT700 fields.
   - Flag missing, unclear or conflicting information for human attention.

3. **Branch/customer corrects missing information**
   - BPM sends one consolidated list of questions or missing items.
   - Branch/customer uploads the corrections; the system checks the updated file again.

4. **LC Officer reviews and prepares the draft**
   - Verify the application, documents, key LC terms, facility/limits, required approvals and regulatory requirements.
   - Correct the system-prepared MT700 draft and check any unusual conditions.
   - Do not rely on automated extraction without checking the source documents.

5. **Refer exceptions to the right specialist**
   - Send only relevant issues to Credit, Compliance, Treasury or Legal.
   - Record the decision in BPM.
   - Keep the LC on hold if a mandatory approval or alert is unresolved.

6. **Customer confirms the LC draft**
   - Send the reviewed draft to the branch/customer.
   - Record confirmation in BPM.
   - Recheck any changes before proceeding.

7. **Supervisor independently checks and authorizes**
   - Check the final draft against the application, supporting documents, customer confirmation and required approvals.
   - Ensure the officer who prepared the LC is not approving their own work.

8. **Authorized personnel issue the LC through SWIFT**
   - Release the LC using the bank's approved dual-control process.
   - Do not allow automated systems to issue or release an LC without authorized human approval.

9. **System updates records and closes the case**
   - Save the final MT700, approvals, customer confirmation and supporting documents.
   - Update the LC register and required systems/reports.
   - Notify the branch/customer and close the BPM case.

### Simple responsibility split

| Who | Main responsibility |
|---|---|
| Branch/customer | Submit complete information and confirm the draft |
| System | Read documents, check completeness, prepare draft fields and send consolidated queries |
| LC Officer | Check documents and LC terms, resolve queries and prepare the draft |
| Specialist teams | Decide referred Credit, Compliance, Treasury or Legal issues |
| Supervisor | Independently verify and authorize issuance |
| Authorized SWIFT releaser | Release the LC under dual control |

### Lean staffing recommendation

**Pilot with 3 pooled LC Officers and 1 Issuance Supervisor**, instead of the current 7 processing staff and 2 supervisors dedicated to LC issuance.

- Officers should work from one common BPM queue and be cross-trained.
- Routine data entry, document reading and query preparation should be system-supported.
- The supervisor must remain independent from preparation and retain final authorization responsibility.
- Specialist teams should be involved only when an exception requires their decision.
- Keep appropriate backup authorization coverage.

The four-person team is a pilot proposal, not an automatic permanent staffing decision. Confirm suitability using actual LC volumes, case complexity, peak workload, turnaround time and error/rework levels before changing staffing.

### Essential control rule

**Automation prepares and flags; people review and decide; an independent authorized person approves; authorized personnel release through SWIFT under dual control.**

No LC should be issued while required information, approvals or compliance alerts remain unresolved.

### Implementation note

Pilot this simplified workflow while retaining existing controls. Measure processing time, clarification rounds, rework, exceptions and staff workload. Adjust staffing only after the pilot demonstrates that service quality and control standards are maintained.

Before implementation, obtain approval from the relevant CTO, Credit, Compliance, Legal, IT/Security and governance owners, and confirm alignment with bank policy, applicable Nepal Rastra Bank requirements and SWIFT controls.
