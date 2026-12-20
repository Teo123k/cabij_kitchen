# Development and release controls

Use sample mode for the normal local check. Use a disposable database for SQL tests. Staging and production need separate Supabase projects, server credentials and integration accounts. Record environment verification in [project status](../PROJECT_STATUS.md).

Run the unit, integration, browser, application-build and Storybook-build checks on a feature PR. An independent reviewer verifies the changes and their impact on existing contracts. Hosted SQL, integrations and signed-in workflows need separate staging verification. CI does not deploy.

Release the reviewed revision manually after staging acceptance. Record its prior known-good revision, matching settings and recovery steps. Confirm the buyer and chef can use the same dated approved plan before client delivery.
