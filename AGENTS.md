# CABIJ Kitchen repository instructions

Read [V1 scope](docs/PRODUCT_VISION_CONTRACT.md), [active task](state/PHASE_GOAL.md), [backlog](state/ROADMAP.md) and [project status](PROJECT_STATUS.md) before making changes. Work on one approved task at a time. Preserve unrelated work in the checkout.

- Keep calculations, recipe truth, Supabase contracts and integration authority within the ownership boundaries in the V1 contract. Never substitute estimated data for verified measurements or approvals.
- Use isolated fixtures locally. Verify hosted changes in staging under the [release runbook](docs/DEVELOPMENT_RELEASE.md). Production releases, schema changes, credentials and external writes require explicit authorization.
- Use feature branches and require all configured CI checks before merge. Obtain independent review when another maintainer is available. If not, record the owner self-review and reason; never describe it as independent. Include the task ID, verification evidence and rollback impact. Never publish inherited history before credential exposure review.
- Keep client data and credentials out of Git and CI artifacts. Keep sample output visibly labeled.
- Update the status evidence and task state as part of the reviewed change. Local checks, staging acceptance and kitchen acceptance are distinct.
