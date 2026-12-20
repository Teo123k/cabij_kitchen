# CABIJ Kitchen repository instructions

Read [V1 scope](docs/PRODUCT_VISION_CONTRACT.md), [active task](state/PHASE_GOAL.md), [backlog](state/ROADMAP.md) and [project status](PROJECT_STATUS.md) before making changes. Work on one approved task at a time. Preserve unrelated work in the checkout.

- Keep calculations, recipe truth, Supabase contracts and integration authority with the the existing ownership boundaries in the V1 contract. Never substitute estimated data for verified measurements or approvals.
- Use isolated fixtures locally. Verify hosted changes in staging under the [release runbook](docs/DEVELOPMENT_RELEASE.md). Production releases, schema changes, credentials and external writes require explicit authorization.
- Use feature branches and independently reviewed pull requests. Include the task ID, verification evidence and rollback impact. Never publish inherited history before credential exposure review.
- Keep client data and credentials out of Git and CI artifacts. Keep sample output visibly labeled.
- Update the status evidence and task state as part of the reviewed change. Local checks, staging acceptance and kitchen acceptance are distinct.
