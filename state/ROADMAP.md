# Prioritized backlog

Only [the active task](PHASE_GOAL.md) is in progress. Entries below describe the order in which the maintainer should accept the work.

| ID | Priority | Work | Acceptance |
|---|---|---|---|
| CABIJ-001 | 1 | Reviewable baseline and repository authority | Preserve the checkout and approve a publishable baseline. |
| CABIJ-002 | 2 | Independent checks and PR rules | Separate local and CI checks run from a clean checkout. A failing check blocks a PR. |
| CABIJ-003 | 3 | Isolated staging and production | Confirm database and integration boundaries, smoke tests and rollback. |
| CABIJ-004 | 4 | Design baseline | Review existing component stories and record approved states. |
| CABIJ-005 | 5 | Controlled client pilot | Buyer and chef reconcile outputs from one approved revision and complete a documented real-service rehearsal. |

The previous scaler roadmap and phase goal remain in Git history. Product scope is maintained in the [V1 contract](../docs/PRODUCT_VISION_CONTRACT.md).
