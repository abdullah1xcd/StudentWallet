# StudentWallet — Production Release and Rollback Runbook

## Current deployment evidence

- Production project: student-wallet
- Repository: abdullah1xcd/StudentWallet
- Production domain: https://student-wallet-seven.vercel.app/
- Last verified production deployment: READY
- Deployment commit: a8f927020d9604416b73782d3186aa8a513e9654
- Deployment URL: https://student-wallet-grih9sf8r-haroon15.vercel.app
- Vercel deployment: https://vercel.com/haroon15/student-wallet/EycNcr6CTRjzeXqPrrwWruNHYC7p

## Pre-release checklist

- [ ] Team agrees the release candidate is ready.
- [ ] Jira stories included in the release are actually accepted and updated.
- [ ] GitHub Actions passes on the exact release commit.
- [ ] Production build succeeds.
- [ ] Required Firebase configuration is present in Vercel environment variables.
- [ ] Firestore Security Rules are deployed and reviewed.
- [ ] No credentials, real student records, or real financial data are included.
- [ ] Manual smoke test is completed against the production domain.
- [ ] Team approval is recorded before creating the v1.0 tag.

## Production smoke test

Use a dedicated test account and fictional data only.

1. Open the production URL and confirm the landing page loads.
2. Open Google sign-in and verify the expected authentication screen.
3. Sign in with an authorized test account.
4. Confirm the dashboard loads.
5. Add a small fictional income transaction and verify the list and totals.
6. Add a fictional expense and verify the list and totals.
7. Edit the test expense and confirm no duplicate is created.
8. Delete only the test expense after confirming the delete prompt.
9. Check budget and monthly report pages.
10. Sign out and confirm protected routes require authentication.

Record date, tester, test-account alias (never credentials), steps passed/failed, and any defect. If no dedicated account is available, do not attempt destructive testing with a real user's data.

## Rollback decision

Rollback is appropriate when a production release causes a serious user-facing regression, security issue, broken authentication, or data-integrity problem that cannot be safely fixed immediately.

Before rollback:
- Capture affected deployment ID, commit, time, route, and error.
- Identify the most recent known-good production deployment.
- Confirm whether any database/rules/schema change makes the previous frontend incompatible.
- If compatibility is uncertain, pause and get the technical owner to assess before promoting an older build.

## Vercel rollback procedure

1. Open Vercel dashboard and select the student-wallet project.
2. Open Deployments and locate the last known-good deployment.
3. Confirm its commit SHA and READY state.
4. Use the Vercel dashboard's Promote to Production action (or current equivalent).
5. Verify the production domain now serves the promoted deployment.
6. Run the production smoke test.
7. Record incident, deployment IDs, reason, verification result, and follow-up fix.

Do not delete deployments as a rollback method. Do not claim rollback completion unless the action was performed and verified.

## Post-rollback

- Notify the team.
- Create/update a Jira bug with reproduction steps and impact.
- Fix the issue on a branch and run the full CI suite.
- Deploy the fix only after review and verification.
- Record root cause and prevention action in the next retrospective.

## Rollback evidence log

| Date/time | Previous production deployment | Promoted known-good deployment | Reason | Smoke-test result | Jira issue |
|---|---|---|---|---|---|
| No rollback recorded | — | — | — | — | — |
