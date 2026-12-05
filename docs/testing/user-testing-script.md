# StudentWallet — Real User Testing Script

**Purpose:** Collect genuine usability feedback from at least three people who are not part of the development team, if the course requirement asks for external users.

**Important:** Complete this session with each participant. Do not fill in answers on their behalf, and do not reuse the fictional sample reviews in `docs/demo/sample-user-reviews.md` as evidence.

## Before the session

- Open the deployed application: https://student-wallet-seven.vercel.app/
- Ask permission before taking notes or screenshots.
- Do not ask participants to share real bank details, passwords, or sensitive financial information.
- Use a test account and clearly fictional transaction amounts.
- Record an anonymous participant code (P1, P2, P3), date, device type, and browser. Do not publish names or personal contact details.

## Tasks

Ask the participant to try these tasks without coaching unless they become blocked:

1. **Account access:** Register or sign in using a test account.
2. **Add an expense:** Add a fictional expense (for example, 120 EGP for Food) and confirm it appears in the transaction history.
3. **Edit a transaction:** Change the amount or category of the expense and verify the updated value.
4. **Set a budget:** Set a fictional monthly budget (for example, 1,000 EGP) and inspect the budget status.
5. **Review a report:** Open the monthly report and explain what the totals and category breakdown mean.

If a feature is unavailable or the participant cannot complete a task, record that as an observation rather than pretending it succeeded.

## Questions after the tasks

Ask the same questions of each participant:

1. Which task was easiest, and why?
2. Which task was confusing or difficult?
3. Did you encounter an error, unexpected result, or unclear message? Describe it.
4. What is the one improvement that would make the application more useful?
5. Overall, how would you rate the experience from 1 to 5? Why?

## Record the actual results

Copy this section once per participant and complete it immediately after the session.

### Participant P__

- **Date/time:**
- **Device/browser:**
- **Tasks attempted:**
- **Tasks completed successfully:**
- **Where they got stuck / errors observed:**
- **What worked well (participant's own words or faithful summary):**
- **Suggested improvement:**
- **Overall rating (1–5) and reason:**
- **Evidence reference (optional, with permission):**

## After all sessions

- Group recurring issues by theme.
- Add the genuine feedback to `docs/user-feedback.md`.
- Update the product backlog only after the Product Owner/team reviews the feedback.
- Record the related Jira issue keys and the reason for accepting, deferring, or rejecting each suggestion.
- Keep participant information anonymous.

**Completion rule:** This script is a procedure, not evidence that testing has occurred. The requirement is complete only after three real sessions have been conducted and documented.
