# CABIJ Kitchen project status

- Updated: 2026-12-20
- Active task: CABIJ-002, independent checks and PR rules; implementation is ready for owner review.
- Release decision: Hold
- Baseline: GitHub main at ab34ff8 (merged PR #2; governance changes from PR #1 at de840f9).
- Verification: Local operations/legacy/recipe contract/Python checks, app and Storybook builds, and Playwright recipe PDF download passed on the PR branch. Lint had no errors and 37 existing warnings. GitHub PR checks `unit`, `integration`, and `browser` passed before merge. No post-merge `main` runs were returned by GitHub at status update time.
- Review: PR #1 was reviewed by the repository owner and squash-merged. No independent reviewer was available; the single-account limitation remains.
- Hermes access: The status file is now on canonical GitHub `main`; successful Hermes access has not been verified.
- CABIJ-002 evidence: From a clean checkout, dependency install and local unit, integration, browser acceptance, lint, app build, and Storybook build all passed. GitHub `main` requires `unit`, `integration`, and `browser` checks against the latest base commit; admin enforcement is enabled. A temporary probe PR failed `unit`; GitHub reported `BLOCKED`. The probe was closed and its branch deleted.
- Design review: Existing components documented with sample stories. Visual approval pending.
- Staging acceptance and client acceptance: Pending.

See the [active task](state/PHASE_GOAL.md), [backlog](state/ROADMAP.md) and [V1 scope](docs/PRODUCT_VISION_CONTRACT.md). Hermes should read this file from the canonical default branch. Update the date, revision and verification evidence in each relevant reviewed PR.
