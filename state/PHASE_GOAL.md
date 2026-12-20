# Completed task

**CABIJ-002 — Independent checks and PR rules**

- Owner: CABIJ maintainer. Implementation: Codex.
- Status: Complete (2026-12-20; merged in PR #4, commit `2cca97e`).
- Scope: reproduce the unit, integration, browser, lint and build checks from a clean checkout, then require the passing CI checks on `main`.
- Exit criteria: clean-checkout commands pass; failing required checks block merge; rules are documented; reviewer constraints are recorded accurately.
- Verification: On clean GitHub `main` at `ab34ff8`, `npm ci`, `npm run lint`, `npm run test:unit`, `npm run test:integration`, `npm run build`, `npm run build-storybook` and `npm run test:acceptance` passed. Lint reports 37 warnings and no errors. Playwright passed after installing Chromium.
- Branch rule: GitHub `main` requires `unit`, `integration` and `browser` on the latest base commit, with admin enforcement. No required independent review is configured because the maintainer has one GitHub account.
- Negative check: A temporary PR with an intentional failing unit job was reported `BLOCKED` by GitHub. Browser and integration checks passed. The probe PR was closed and the temporary branch deleted.
- Outcome: The CABIJ-002 changes and evidence merged to GitHub `main`. The maintainer confirmed Hermes can read the canonical status files. CABIJ-003 is next in the backlog.
