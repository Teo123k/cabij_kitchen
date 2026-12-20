# Development and release controls

Use sample mode for the normal local check. Use a disposable database for SQL tests. Staging and production need separate Supabase projects, server credentials and integration accounts. Record environment verification in [project status](../PROJECT_STATUS.md).

`main` requires the `unit`, `integration` and `browser` GitHub Actions checks to pass against the latest base commit before merge. The rule applies to repository administrators. Branch protection does not require an independent reviewer because this repository currently has one maintainer account. Obtain independent review when another maintainer is available; otherwise record the owner's self-review and reason without calling it independent.

For a clean local check, run `npm ci`, then `npm run lint`, `npm run test:unit`, `npm run test:integration`, `npm run build`, `npm run build-storybook` and `npm run test:acceptance`. Install the Playwright Chromium browser first when needed with `npx playwright install chromium`. GitHub CI runs these checks in clean jobs. Hosted SQL, integrations and signed-in workflows need separate staging verification. CI does not deploy.

Release the reviewed revision manually after staging acceptance. Record its prior known-good revision, matching settings and recovery steps. Confirm the buyer and chef can use the same dated approved plan before client delivery.
