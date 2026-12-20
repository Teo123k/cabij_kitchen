# CABIJ Kitchen — Product Vision and Building Direction

This file is the authoritative V1 scope. [Project status](../PROJECT_STATUS.md) records current evidence and release decisions. [The backlog](../state/ROADMAP.md) orders implementation without changing scope.

Status: **confirmed product authority**
Confirmed: 14 November 2026
Repository authority: CABIJ Kitchen

This document is the primary reference for product design, architecture, implementation and acceptance. It overrides conflicting older prompts, prototypes and experiments. The older `Cabij_app_project` repository is read-only reference material.

## 1. Product purpose

CABIJ Kitchen combines:

- managed recipe standardisation;
- operational consulting;
- role-controlled kitchen software.

The system connects:

`Operation → Menu → Recipe → Production → Prep → Purchasing → Stock → Sales → Food cost → Reporting`

Initially, CABIJ configures and reviews each client manually. Automation increases only after real evaluations prove that it is reliable.

## 2. V1 operating scope

### Restaurant

A continuing single-kitchen operation with menus, approved recipes, service forecasts, recurring prep, POS sales, purchasing, stock and weekly food-cost reporting.

### Catering

A project containing one or more event days, venues and service periods. It records guest forecasts, occasion, dietary requirements, menu responsibility, staff, equipment, sourcing constraints and deadlines.

### Deferred

Multi-location restaurant groups, central production kitchens and satellite finishing kitchens are later phases. Recipe sharing across locations must remain possible, but V1 first proves one restaurant and individual catering projects.

## 3. Roles and permissions

- **Owner:** complete operational and financial access.
- **Executive/head chef:** complete access when authorised by the owner.
- **Sous/prep chef:** menus, recipes, prep, orders and stock; no commercial, approval or setup-edit authority.
- **CABIJ operator:** client configuration, evidence review, recipe review and automation policy.

Allergens and critical handling warnings remain visible to every chef role. Cost, margin, production approval and operation-edit controls are restricted.

## 4. Operation onboarding

Restaurant/catering setup is a deliberate onboarding state, not a recurring daily page.

The onboarding page collects:

- restaurant or catering;
- client, operation, event and venue identity;
- dates and service periods;
- expected customers for breakfast, lunch and dinner;
- menu responsibility and dietary requirements;
- staff, roles and shifts;
- equipment and capacity;
- timing, sourcing and execution constraints;
- recipe sourcing requirements.

The page supports repeated event rows and **Apply to all** controls.

Onboarding does not autosave. The user explicitly confirms and saves it. After saving:

- a versioned operation profile is created;
- the user moves to Recipes;
- setup disappears from normal daily navigation;
- normal access shows a read-only operation summary;
- changing setup requires **Edit operation**, authority, confirmation and a new revision.

## 5. Navigation

The normal application does not show a setup-step sidebar.

The top context shows restaurant/project name. Page-specific navigation is used only when useful:

- **Recipes:** recipe search, menu dishes, approval status and forecast portions.
- **Prep:** full-width operational schedule and view filters.
- **Orders & stock:** daily/weekly and supplier filters.
- **Finance & documents:** imports, exceptions and reporting filters.
- **Reports:** approved operational periods.
- **Settings & team:** people, permissions and connected services.

## 6. Recipe sourcing

Source priority:

1. Client’s existing recipe.
2. Approved CABIJ recipe library.
3. CABIJ chef document database.
4. Professional external sources.
5. AI-generated suggestion.

Suitability must consider service time, staff, skills, equipment, capacity, dietary needs, ingredient availability, cost, selling price and the client’s previous style. AI suggestions remain provisional until authorised approval.

## 7. Recipe truth and standardisation

The standard recipe begins with **1 kg total ingredient input before execution**.

The system keeps separate:

- raw ingredient input;
- preparation loss;
- weight entering cooking;
- cooked weight;
- usable finished weight;
- approved portion weight;
- whole portions produced;
- usable remainder;
- recorded waste.

One kilogram input must never be presented as one kilogram finished output unless measured evidence proves it.

Approved recipes are versioned. Corrections create a new version; approved history is retained.

## 8. Recipe page

### Visible to every kitchen role

- recipe name and approval status;
- ingredient list and quantities;
- portions per standard batch;
- method;
- allergens and critical handling warnings.

### Owner and authorised executive/head chef

- editable forecast and production quantity;
- client-selected portion size;
- measured finished yield;
- preparation and cooking loss;
- scaled production requirement;
- food cost and margin per portion;
- approval controls.

Authorised users edit values directly on the recipe page. A separate full-page correction form is not the normal workflow.

## 9. Restaurant demand and production quantity

Restaurant onboarding records typical expected customers by service period and day pattern.

After recipes are attached, each dish shows:

- expected portions;
- recommended portions;
- approved prep portions;
- forecast source and confidence.

The user must select **Recommended prep quantity** before recommendations affect prep or purchasing.

Deterministic calculation:

1. Read manual forecast or projected POS demand.
2. Add the approved production buffer.
3. Deduct usable prepared stock.
4. Multiply portions by approved portion weight.
5. Use measured usable yield from the 1 kg input standard.
6. Calculate required batches.
7. Scale ingredients.
8. Generate prep and purchasing requirements.

AI may recommend portion size, buffer and culinary suitability with reasons and confidence. An authorised chef approves the final quantity.

## 10. Prep scheduling

The default Prep page is **Whole kitchen**.

Available views:

1. Whole kitchen.
2. My role.
3. My tasks.
4. Dish.
5. Day.
6. Week.

Assign tasks to roles first. Named-chef assignment is optional when the actual roster is known.

Deterministic priority order considers:

1. blocking dependencies;
2. low prepared stock carried from the previous day;
3. service deadline;
4. equipment bottlenecks and batch efficiency;
5. available staff and skills;
6. approved priority.

Compact tasks show priority and role/chef. Opening the task shows quantity, batches, dependencies, equipment, method, warnings, checkpoints and measured output.

## 11. Task completion, mobile and Slack

- Chefs complete their own tasks.
- A chef may report another chef’s task as complete; the assigned chef or head chef confirms it.
- Completion retains chef, time, schedule revision and measured output.
- Chefs sign off at end of shift.
- Advance prep and other eligible work remain available when current work finishes.
- Whole schedule, personal tasks, delivery checking and finished weights work offline and synchronise later.
- CABIJ is authoritative; Slack is a notification and interaction layer.
- Slack cannot independently change quantities or publish schedules.

## 12. Schedule lifecycle

- **Planning:** recalculates freely.
- **Published:** visible to the team; changes require approval.
- **In production:** completed work is preserved; changes create impact proposals.
- **Closed:** immutable shift record with auditable corrections.

Changes preserve completed/in-progress work and consider existing prepared stock before adding production.

## 13. Purchasing, receiving and stock

Purchase requirement:

`Recipe requirement − usable raw stock − usable prepared stock = quantity to purchase`

The system groups by supplier, rounds to packs, respects order cut-offs and delivery dates, and produces daily/weekly lists.

Receiving staff tick expected ingredients after checking the delivery and photograph the invoice/receipt. They do not type every delivered quantity. Extracted quantities and prices are compared with the purchase order and receiving checklist; discrepancies create review tasks.

Inventory events:

- receiving increases raw stock;
- prep completion reduces raw stock;
- measured prep output increases prepared stock;
- POS sales reduce expected prepared stock, not raw stock again;
- waste, staff food, complimentary food and transfers are separate;
- physical counts confirm actual stock;
- differences are unexplained variance until classified.

## 14. POS, finance and documents

Inputs include CSV, Excel, PDF, emailed reports, images and manual totals.

A high-capability model may classify and interpret unstructured POS, invoice and receipt files. Deterministic application code verifies totals, dates, currencies, mappings and evidence before persistence.

Safe import sequence:

`Upload → AI interpretation → deterministic validation → canonical matching → exception review → approved record`

AI cannot directly approve or overwrite financial truth.

V1 financial scope:

- ingredient cost;
- preparation/cooking loss;
- recorded waste;
- food cost per portion;
- selling price;
- contribution margin;
- optional labour cost.

Rent, utilities, general overhead, delivery, packaging, equipment hire and venue hire are deferred unless explicitly enabled later.

Approved weekly records can later be sent to an accounting platform.

## 15. Automation policy

Clients do not select an automation maturity level.

CABIJ controls automation policy behind the scenes. The client experience is:

- known data fills automatically;
- exact approved matches proceed automatically;
- previous operation details are reused;
- POS and invoice imports populate the system;
- only missing evidence, uncertainty, conflicts and high-impact approvals appear in **Attention required**.

The system may learn from reviewed corrections but never promotes its own authority. Every automatic action retains source, confidence, policy version and audit history.

## 16. Stable core and flexible workflow

The workflow and UX may evolve, but operational truth remains stable, versioned and reusable.

### Stable core

- source documents and evidence;
- canonical ingredients;
- versioned recipe truth;
- yield and portion measurements;
- operations, services, menus and forecasts;
- deterministic BOM;
- prep task dependencies and schedules;
- purchasing and inventory movements;
- POS and financial evidence;
- approvals, immutable snapshots and audit history.

### Flexible layer

- page order and navigation;
- onboarding questions;
- optional workflow steps;
- labels and explanations;
- role/chef presentation;
- provider adapters;
- notification formats;
- recommendation policies.

Every workflow step reads and updates the same core records. Moving or adding a step must not create another recipe model, BOM, scheduler or financial ledger.

## 17. Engineering rules

- One application and framework.
- One canonical data contract.
- Explicit statuses and allowed transitions.
- Versioned changes instead of overwriting approved records.
- Deterministic arithmetic and scheduling modules.
- AI adapters return suggestions, provenance and uncertainty.
- Integration adapters isolate Slack, POS, invoice and accounting providers.
- UI components never become calculation authority.
- Tests protect every core transition.

## 18. Repository authority

- `cabij-kitchen-v1` is the only product repository.
- `Cabij_app_project` is read-only reference material.
- No wholesale copying of old pages or engines.
- Existing modules are preserved only when proven compatible with this contract.
- Duplicate engines, obsolete experiments and unused components are removed only after evidence-led audit and explicit confirmation.
- Every implemented page follows an approved visual reference.

## 19. Product acceptance scenarios

The product is not complete until these pass end-to-end:

1. A single restaurant with recurring daily services.
2. A multi-day catering event with multiple service periods and dietary requirements.
3. A completed week with POS sales, prep records, invoices, stock variance and profitability reporting.

## 20. Controlled delivery sequence

1. Confirm product vision — complete.
2. Confirm page-by-page visual references — in review.
3. High-capability read-only repository audit.
4. Freeze authoritative modules and contracts.
5. Produce an incremental implementation sequence.
6. Build one missing milestone at a time.
7. Verify with tests and the three acceptance scenarios.
8. Repeat only against failed acceptance criteria.
9. Final product and repository cleanup review.
