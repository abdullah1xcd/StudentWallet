# AI Usage Log

Record AI assistance used during StudentWallet development. The entries below document the AI-assisted repository work performed on 2026-12-05. The team must add any earlier or additional AI use that is not represented here.

| Date | Team member | Tool/model | Task or prompt summary | Output used? | Human verification / changes | Related file or commit |
|---|---|---|---|---|---|---|
| 2026-12-05 | Abdullah Haroon (project requester) | ChatGPT (GPT-6) | Draft three fictional sample reviews for a demonstration and clearly separate them from genuine user research. | Yes — demo-only examples | Repository content and labeling were checked; team has not verified the examples with real participants. They must not be submitted as real feedback. | `docs/demo/sample-user-reviews.md`, `b0be6a7` |
| 2026-12-05 | Abdullah Haroon (project requester) | ChatGPT (GPT-6) | Prepare a repeatable protocol for three genuine usability sessions and improve documentation describing the limits of the current automated tests. | Yes | CI passed for the documentation commits. The team still needs to conduct the sessions and review the test strategy against the instructor's rubric. | `docs/testing/user-testing-script.md`, `docs/testing/automated-test-strategy.md`, `cff5fa0`, `4eb5e7c`, `c3217ef` |
| 2026-12-05 | Abdullah Haroon (project requester) | ChatGPT (GPT-6) | Update Firebase auth listener error handling, merge the reviewed Week 5 quality PR, and close the superseded auth PR after checking the current implementation. | Yes | GitHub Actions passed for commit `32aaed0`; Vercel deployment status for that commit is successful. A team member should still review the final source and test the deployed sign-in flow manually. | `src/context/AuthContext.tsx`, PR #2 merge `928afc4`, PR #1 closed, `32aaed0` |
| 2026-12-05 | Abdullah Haroon (project requester) | ChatGPT (GPT-6) | Create the Dr Cherry discussion guide, Sprint 3 execution/evidence plan, production release and rollback runbook, and refresh the submission-readiness report using verified repository, Jira, GitHub Actions, and Vercel records. | Yes | Checked current team-role records, project documentation, the Jira SW board snapshot, GitHub Actions run 47570204637, and the Vercel production deployment. Human decisions, participant sessions, actual sprint outcomes, and rollback execution remain unverified and are explicitly marked pending. | `docs/discussion/dr-cherry-discussion-guide.md`, `docs/project/sprint-3-execution-plan.md`, `docs/project/release-and-rollback-runbook.md`, `docs/project/submission-readiness.md`, commits `72f6d2a`, `8d0b435`, `a3bc82c`, `90e2f0f` |

## Guidelines

- Do not claim AI-generated work was written entirely by a team member.
- Record only tools that were actually used.
- Verify generated code by reviewing it and running relevant tests.
- Do not paste secrets, API keys, personal data, or credentials into AI tools.
- Add any AI use by other team members based on their own records; do not infer it.
