# StudentWallet — Real User Testing Script

**Purpose:** Collect genuine, task-based usability feedback from at least three people who are not part of the development team, if required by the course.

**Current status:** This is a protocol only. No participant sessions or results are claimed by this document.

## 1. Before each session

- Open https://student-wallet-seven.vercel.app/.
- Ask for consent before taking notes, audio, video, or screenshots. Participation is voluntary.
- Use anonymous participant codes P01, P02, P03. Do not publish names, email addresses, Firebase UIDs, passwords, account identifiers, or personal financial data.
- Use a dedicated test account and fictional transaction amounts. Do not ask participants to disclose personal Google credentials; let them sign in privately if they choose to participate.
- Record date/time, device, browser, build/deployment tested, and facilitator.
- Explain that you are testing the app, not the participant. Do not coach unless they are blocked; record any assistance given.
- Stop if the app exposes another user's data or if a real-data risk appears. Record the issue without copying sensitive data.

## 2. Standard task scenarios

Ask the participant to attempt each task. Use only features available in the deployed build. If a feature is missing or inaccessible, mark it Not available / Not tested and describe what happened.

1. **Account access:** Open the app and locate the sign-in flow. If using an authorized test account, sign in privately. Do not record credentials.
2. **Add an expense:** Add a fictional expense (for example, 120 EGP for Food) and check whether it appears in transaction history.
3. **Edit or delete a transaction:** Change the test expense amount or category. Verify the updated result and check for duplicates. Delete only the fictional test transaction if the participant is comfortable and the app provides a confirmation step.
4. **Set a monthly budget:** Set a fictional monthly budget (for example, 1,000 EGP) and inspect the displayed status.
5. **Review a report:** Open the monthly report and explain what the totals and category breakdown mean.

Do not claim a task passed merely because the participant reached a page. Record the observable expected result and whether it actually occurred.

## 3. Outcome definitions

- **Pass:** Participant completed the task and the expected result was observed.
- **Partial:** Participant reached part of the goal but needed help or the result was incomplete.
- **Fail:** Participant attempted the task but could not complete it or the observed result was incorrect.
- **Not tested:** Task was not attempted.
- **Not available:** The tested build did not expose the feature or the route was unavailable.

## 4. Questions after the tasks

Ask the same questions of each participant:

1. Which task was easiest, and why?
2. Which task was confusing or difficult?
3. Did you encounter an error, unexpected result, or unclear message? Describe it.
4. What is the one improvement that would make the application more useful?
5. Overall, how would you rate the experience from 1 to 5? Why?

Record a verbatim quote only with permission and exact wording. Otherwise label it as a paraphrase.

## 5. Record the actual results

Copy this section once per participant and complete it immediately after the session.

### Participant P__

- **Date/time:**
- **Facilitator:**
- **Build / deployment:**
- **Device/browser:**
- **Consent for notes:**
- **Tasks attempted:**
- **Task outcomes (Pass / Partial / Fail / Not tested / Not available):**
- **Assistance given:**
- **Errors / blockers observed:**
- **What worked well (quote or faithful paraphrase):**
- **Suggested improvement:**
- **Overall rating (1–5) and reason:**
- **Evidence reference (optional, with permission; anonymized):**

## 6. After all sessions

- Add only genuine feedback to `docs/user-feedback.md`.
- Aggregate results by task and theme; do not identify participants.
- Record the number of participants and actual Pass / Partial / Fail / Not tested outcomes.
- Bring findings to the Product Owner/team. Link accepted, deferred, or rejected suggestions to Jira issues and explain the decision.
- Keep raw notes securely and publish only anonymized evidence.

**Completion rule:** This script is a procedure, not evidence that testing has occurred. The requirement is complete only after at least three genuine sessions have been conducted and documented. If a participant did not attempt a task, mark it Not tested; never infer a pass.
