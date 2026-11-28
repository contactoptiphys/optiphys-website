# OptiPhys --- Software Requirements Specification

## Purpose

This Markdown document is the implementation baseline for the OptiPhys
SaaS application. Google Antigravity can work with Markdown files;
official Antigravity documentation explicitly supports Markdown for
persistent rules, workflows, skills, and custom agents. A normal `.md`
file can therefore be placed in the project workspace and referenced by
the agent.

## 1. Product

OptiPhys is a managed automation SaaS platform. OptiPhys builds,
configures, deploys, maintains, and sells automations to customers.
Customers do **not** create or edit workflows.

Customers can: - sign in/out and manage their profile/security; - see
purchased/assigned automations; - monitor automation status and
health; - review execution history and business-level results; - view
analytics and usage; - receive notifications; - submit support
requests; - use approved customer-facing actions such as New Post.

OptiPhys Super Admin can: - manage users and organizations; -
create/configure automation products; - build and deploy internal
workflows; - assign automations to customers; - manage integrations and
AI; - monitor executions and platform health; - manage usage, plans,
billing, notifications, support, audit logs, and platform settings.

## 2. Technology Baseline

-   React 18
-   Vite
-   Tailwind CSS
-   React Hooks and existing React contexts
-   Supabase
-   PostgreSQL
-   Supabase Auth
-   PostgreSQL Row Level Security
-   Vite/npm production build
-   Environment variables `VITE_SUPABASE_URL` and
    `VITE_SUPABASE_PUBLISHABLE_KEY`

Do not expose service-role keys, passwords, API keys, OAuth secrets, AI
secrets, or webhook signing secrets.

Provider choices for queue/workers, AI, billing, email, observability,
and error tracking may remain implementation-defined behind clean
service interfaces.

## 3. Application Roles

Only two application roles are allowed:

### super_admin

Platform owner/operator. Accesses only the Super Admin Console.

### user

Customer application user. Accesses only the customer portal.

Remove the application-level `admin` role. Do not add role switching or
Customer View/impersonation.

Organization roles remain `owner`, `admin`, and `member` and are
separate from application roles.

The platform-owner account must remain the `super_admin`.

## 4. Authentication

Required: - sign up - sign in - sign out - password reset - password
change - session persistence/refresh - protected routes - role-aware
routing - profile synchronization - secure password visibility toggles

Routing: - `super_admin` -\> `/admin` - customer `user` -\> `/app`

Customers must never access `/admin/*`.

Never store or hardcode plaintext passwords.

## 5. Public Marketing Site

Preserve the public marketing website and existing public routes: -
`/` - `/contact` - `/login` - `/signup` - `/reset-password`

Preserve the existing behavior where Login opens in a new browser tab.

Do not expose private SaaS/admin information publicly.

## 6. Customer Portal

Customer routes should include: - `/app` - `/app/dashboard` -
`/app/automations` - `/app/analytics` - `/app/executions` -
`/app/notifications` - `/app/support` - `/app/settings`

Do not leave fake Projects/Leads placeholder modules.

Customer navigation must not contain: - Super Admin - Customer View -
Cross-Tenant Mode - workflow builder - integration secrets - AI
internals - platform settings.

Remove the customer-facing Team Members section, but KEEP
`organization_members` and its RLS/backend functionality.

Remove every customer-facing `Requires Attention` section.

## 7. Customer Dashboard

Use real organization-scoped data for: - active automations - execution
counts - successful/failed/running executions - recent executions -
usage used/remaining - automation health - recent results -
notifications.

Never use fake/static production metrics.

Remove the old workspace-specific dashboard sentence: "OptiPhys is
actively operating business automations for Najeeb Uddin Hassaann's
Workspace. Review live execution status, system health, and business
outcomes below."

## 8. Managed Automation Model

Use separate concepts for:

### automation_products

OptiPhys-owned automation definitions.

### organization_automations

Customer-specific purchased/assigned/deployed automation.

### workflows

Internal workflow definitions and versions.

### workflow_executions

Actual execution records.

Customers see business-level automation descriptions and outcomes. They
must not see workflow graphs, internal nodes, triggers, AI prompts,
provider configuration, credentials, secrets, or internal worker
architecture.

## 9. New Post

Add **New Post** in the customer Automation area.

Clicking it opens a new browser tab.

Guided multi-step flow: 1. How many posts? 2. Choose platforms. 3.
Choose post type. 4. Enter caption. 5. Describe the post. 6. Review. 7.
Create request.

Platforms: - Instagram - YouTube - LinkedIn - Threads - Facebook -
X/Twitter - TikTok - Pinterest

Post type: - Photo - Video

Caption is REQUIRED. Description is REQUIRED.

Multiple requested posts are ONE customer-facing post-generation request
with a quantity. The backend may fan out internal jobs, but customers do
not see multiple internal workflows.

Do not fake AI/media generation or claim success before real backend
confirmation.

## 10. Customer Executions

Customer execution history must be organization-scoped.

Show: - execution reference - automation - start/completion time -
duration - status - business-level result - safe failure summary.

Internal states may include: - queued - running - successful - failed -
cancelled - retrying - timed out

Rename the filter label `All Statuses` to `All Executions`. Do NOT
rename actual status values.

Customer execution detail must hide raw stack traces, credentials,
provider payloads, internal prompts, and secrets.

## 11. Execution Engine

Internal execution engine must support: - triggers - actions -
conditions - branching - variables/mappings - scheduling - retries -
timeouts - cancellation - durable background execution - idempotency -
execution state - step telemetry - error handling - usage accounting -
webhook/event processing.

Do not depend on an open browser tab for execution.

Retries must distinguish retryable/non-retryable errors and use safe
backoff/idempotency.

## 12. Workflow Builder

Workflow creation/configuration is Super Admin only.

Support: - triggers - actions - conditions - branches - variables -
mappings - integrations - AI steps - schedules - retries - timeouts -
testing - validation - versioning - activation/deactivation -
deployment - rollback.

Customers must NEVER receive a workflow builder.

## 13. Automation Lifecycle

Support appropriate states such as: - draft - testing - active -
paused - disabled - deprecated - archived

Production deployment must validate required configuration,
integrations, permissions, variables, workflow validity, retries, and
timeouts.

## 14. Integrations

Create a connector abstraction for social platforms, email, CRM,
storage, calendars, messaging, webhooks, analytics, and AI.

Integration registry should describe: - provider - category -
capabilities - authentication method - supported operations -
version/status.

Credentials: - server-side only - securely stored/encrypted - never
logged - never shipped to the client - never exposed in customer UI.

OAuth requires secure state/CSRF protection, callback validation, token
lifecycle handling, and revocation/disconnect support.

Webhooks require signature verification, replay protection, idempotency,
validation, safe logging, and retries.

## 15. AI Layer

Use an AI gateway abstraction.

Track: - provider - model - operation - input/output metadata -
structured output - usage - latency - errors.

Support schema validation and safe retry handling.

Never expose provider API keys, system prompts, hidden instructions, or
unauthorized customer data.

## 16. Analytics

Customer analytics must use real organization-scoped data.

Useful metrics: - execution volume - success rate - failure rate -
average duration - automation activity - usage - results/outcomes -
trends.

Remove the placeholder `Automation Health` chart if it uses fake/static
data. Replace it with a real-data `Execution Success Rate` or
`Execution Volume` chart.

If no data exists, show an honest empty state.

Super Admin analytics may include cross-tenant totals, active
organizations, automation counts, executions, failures, remaining quota,
trends, and platform health.

## 17. Usage

Server-authoritative usage must support: - executions used - execution
limit - executions remaining - plan - period start/end - warning
thresholds - quota exhaustion policy - period reset.

Customers must see usage.

Do not trust client-submitted usage values.

Execution accounting must be atomic/idempotent and protected against
cross-tenant modification.

## 18. Billing

Architecture must support: - plans - plan features - subscriptions -
subscription status - billing periods - usage meters - entitlements -
invoices/payment references where applicable.

Possible subscription states: - trial - active - past_due - paused -
cancelled - expired

Never trust browser-submitted price, plan, or quota values.

Billing webhooks must be authenticated and idempotent.

## 19. Notifications

Support notifications for: - execution failures - automation state
changes - usage thresholds - quota exhaustion - important successful
outcomes - support updates - security/account events.

Notification fields: - organization - recipient - type - title -
message - severity - read/unread - timestamp - related entity.

## 20. Support

Customer support requests should support: - subject - description -
category - priority - status - requester - organization - timestamps -
optional automation/execution reference - replies where implemented.

Customers must not see internal support notes.

## 21. Settings

Customer Settings should include customer-relevant: - profile - full
name - avatar - security/change password - notification preferences -
approved customer settings.

Do not show: - technical tenant IDs - internal workspace identifiers -
development stages/phases - database details - RLS details - workflow
internals - integration secrets - platform architecture.

## 22. Super Admin Console

Only `super_admin`.

Capabilities: - users - organizations - automation products - customer
automation assignments - workflows - executions - integrations - AI -
analytics - usage - billing/plans - notifications/operations - support -
audit logs - platform settings - system health.

Do not show role-switching controls such as Customer View.

## 23. Super Admin Users

Support: - search - filter - sort - status - role - organization
summary - created date - last activity where available - usage -
automation count - execution summary.

Never expose passwords/secrets.

## 24. Super Admin Organizations

Support: - organization list - customer name - status - membership
summary - assigned automations - usage/quota - executions -
plan/subscription - creation date - health.

All cross-tenant access must be server-authorized.

## 25. Super Admin Automation Products

Support: - create - edit - version - activate/deactivate - archive -
assignments - performance - deployment/update.

Keep global product definitions separate from customer assignments.

## 26. Customer Automation Assignments

Support: - assign to organization - activate - pause - disable - safe
customer-specific configuration - deployed version - assignment history.

## 27. Audit Logs

Audit security-sensitive/admin operations: - role changes - organization
changes - automation assignment - activation/deployment -
integration/credential changes - billing/quota changes - user status
changes - destructive actions - platform settings.

Include actor, action, target, organization when applicable, timestamp,
safe metadata. Never log secrets.

## 28. Database

Core entities: - `profiles` - `user_roles` - `organizations` -
`organization_members` - `organization_usage` - `automation_products` -
`organization_automations` - `workflows` - workflow
versions/definitions - `workflow_executions` - execution
steps/events/telemetry - `notifications` - `support_requests` -
`integration_connections` - plans/plan features - subscriptions - audit
logs - platform settings where required.

Use foreign keys, constraints, indexes, and transactions.

## 29. RLS / Tenant Isolation

RLS is mandatory.

Customers may access only: - own profile - organizations they belong
to - their organization's automations - their organization's
executions - their organization's usage - their notifications - their
support requests.

Super Admin cross-tenant access must be explicitly authorized.

Privileged RPCs must use explicit authorization and secure
`search_path`.

Never trust a client-supplied organization ID.

## 30. Execution Security

Do not allow untrusted clients to insert authoritative successful
execution records.

Trusted backend logic must create/update execution state and
authoritative usage accounting.

## 31. API / Service Boundaries

Use clean boundaries for: - auth - profiles - organizations -
automations - workflows - executions - integrations - AI - analytics -
usage - billing - notifications - support - audit.

Every service operation must validate caller, role, organization,
ownership, and capability.

## 32. Errors

Provide: - user-friendly errors - technical operator logs - no secret
leakage - retry classification - correlation IDs where useful -
consistent service/API error formats - loading/error/empty states.

Never show raw SQL errors, stack traces, credentials, or provider
secrets to customers.

## 33. Observability

Support: - application logs - execution logs - worker logs - error
tracking - performance metrics - queue depth - execution latency -
success/failure rate - integration failures - AI usage/latency - billing
webhook failures - auth failures - database errors.

Redact sensitive values.

## 34. Performance

Use: - pagination - indexes - no N+1 queries - lazy loading/code
splitting where useful - debounced search - server-side aggregation for
large analytics - background jobs - bounded queries - appropriate
caching.

Never load entire multi-tenant datasets into the browser.

## 35. Reliability

Support: - durable jobs - retries - idempotency - timeout recovery -
graceful degradation - job recovery - dead-letter/error handling -
health checks - database backups - migration safety - rollback/recovery.

## 36. Privacy and Compliance Readiness

Design for: - data minimization - least privilege - access control -
auditability - data export - account deletion workflows - privacy
policy/terms - encrypted transport - secure backups.

Do not claim certifications unless actually obtained.

## 37. File/Media Security

For uploads/media: - validate type and size - safe filenames - protected
storage - signed URLs for private content - path traversal protection -
tenant isolation - appropriate scanning/validation.

## 38. Accessibility

Support: - keyboard navigation - visible focus - semantic controls -
accessible labels - accessible dialogs - accessible status messages -
contrast - screen-reader-friendly UI - no keyboard traps.

## 39. Responsive Design

All major pages must work on: - desktop - laptop - tablet - mobile.

Do not rely on hover-only interactions.

## 40. UX States

Every data-driven screen must support: 1. loading 2. success 3. empty 4.
error 5. unauthorized 6. degraded/offline where applicable 7. partial
data where applicable.

## 41. Modal/Dialog Requirements

Fix the current Super Admin issue where the sticky/fixed header appears
through or above an open Settings popup.

Correct hierarchy: - application content - header - full-screen modal
backdrop - modal content

The modal must cover the header.

When a modal is open: - background scrolling is locked; - modal is fixed
to viewport; - modal is not clipped by parent overflow; - focus is
managed; - Escape works where appropriate; - scroll restores after
close.

Prefer a shared dialog/portal implementation rather than arbitrary
one-off z-index values.

## 42. Rate Limiting

Rate-limit appropriate: - authentication - password reset - public
forms - support submissions - New Post requests - expensive execution
triggers - webhooks - AI operations - expensive analytics.

## 43. Security Baseline

Protect against: - XSS - SQL injection - command injection - template
injection - SSRF where applicable - malicious file uploads - open
redirects - CSRF where applicable.

Use parameterized queries and safe rendering.

## 44. Secrets

Never commit or expose: - `.env` secrets - service-role keys - API
keys - OAuth secrets - webhook secrets - passwords.

`.env.local` remains local.

## 45. Testing

Test: - auth - profile update - role routing - organization isolation -
RLS - admin authorization - automation assignment - executions -
retries - idempotency - usage accounting - notifications - support - New
Post - analytics - responsive UI - modal layering/scroll lock - security
boundaries.

Always run:

`npm run build`

## 46. Migration Rules

Never edit already-applied historical migrations.

For new schema changes: - create a new timestamped migration; - make it
deterministic; - verify actual current DB state; - test
RLS/functions/indexes/constraints; - avoid unsafe assumptions about
migration history.

## 47. Production

Support: - development/staging/production separation - secure
environment variables - auth redirect configuration - allowed origins -
integrations - AI - billing - email - observability - feature flags -
backups - recovery - smoke tests - rollback plan.

## 48. Customer UX Principle

Customers should understand: - what they purchased/received; - what it
does; - whether it is running; - what happened; - what result was
produced; - whether they need to act.

Customers should not need to understand: - workflow nodes - worker
queues - AI system prompts - API credentials - internal triggers -
provider architecture.

## 49. Super Admin UX Principle

Super Admin gets technical operational visibility but secrets must still
be masked/protected.

Super Admin can inspect: - cross-tenant telemetry - workflows -
integrations - executions - AI/provider telemetry - usage - billing -
audit logs - system health.

## 50. New Post Lifecycle

Business-level lifecycle:
`Draft -> Submitted -> Queued -> Processing -> Completed / Partially Completed / Failed`

Internal jobs may fan out across: - media generation - content
processing - platform publishing - result collection.

Customers see business progress, not internal job topology.

## 51. Partial Success

For multi-platform requests, support partial success.

Example: - Instagram successful - LinkedIn successful - YouTube failed

Customer sees which requested destinations succeeded/failed and a safe
explanation.

## 52. Retry

Customer retry, where permitted, must: - authorize request; - use
idempotency; - avoid duplicate side effects; - apply usage policy; -
hide workflow internals.

Admin retry must be authorized, audited, and idempotent.

## 53. Billing/Execution Policy

Document whether retries consume quota once per request or per internal
execution/job. Do not invent billing semantics silently.

## 54. Account Lifecycle

Support: - creation - verification - active - suspended - deactivated -
deletion request.

Suspended accounts cannot perform protected operations.

## 55. Organization Lifecycle

Support: - creation - membership - owner/admin/member -
active/inactive - automation assignments - usage - subscription -
archival where required.

Membership validation must be server-side.

## 56. SEO / Public Site

Public marketing pages should have: - titles - descriptions - semantic
headings - Open Graph metadata - canonical URLs where appropriate -
robots controls - sitemap where appropriate - strong performance.

Do not index authenticated pages.

## 57. Product Telemetry

If product analytics are implemented, useful events include: - signup -
login - automation viewed - execution viewed - New Post
started/submitted - support request created - important feature usage.

Never send secrets to analytics.

## 58. Implementation Guardrails

Do not: - hardcode passwords; - hardcode API keys; - expose service-role
keys; - disable RLS to make a feature work; - create customer workflow
builder; - add application-level admin; - add role switching; - fake
execution metrics; - fake AI output; - fake publishing success; - trust
client usage/roles; - allow cross-tenant queries; - expose secrets in
React; - show raw internal errors; - edit applied historical
migrations; - delete multi-tenant backend infrastructure; - remove the
public marketing site; - leave misleading placeholder products.

## 59. Recommended Implementation Order

1.  Repository audit and gap analysis
2.  Authentication/role cleanup
3.  Multi-tenancy/RLS verification
4.  Shared layouts and authorization
5.  Managed automation model
6.  Workflow/versioning
7.  Execution engine
8.  Usage/accounting
9.  Customer portal
10. Analytics
11. Notifications/support
12. New Post
13. Integrations
14. AI
15. Super Admin operations
16. Billing
17. Audit/observability
18. Security/performance/accessibility hardening
19. Full testing
20. Production build

## 60. Definition of Done

The implementation is complete only when: - authentication is secure; -
roles are correct; - `admin` application role is removed; - tenant
isolation is enforced; - customer and Super Admin surfaces are
permanently separated; - customers cannot create workflows; - automation
products/assignments exist; - executions are durable/auditable; - usage
is accurate; - analytics use real data; - New Post meets all
requirements; - integrations are secure; - AI is abstracted; - billing
is enforceable; - notifications/support exist; - audit/observability
exist; - security is tested; - responsive/accessibility requirements are
met; - migrations are safe; - tests pass; - `npm run build` passes; -
public marketing site still works; - no fake production functionality is
presented as real.

## 61. Final Architecture Principle

**OptiPhys is a managed automation platform, not a customer
workflow-builder SaaS.**

OptiPhys builds and operates automations.

Customers purchase/receive automations and monitor business outcomes.

Super Admin controls the platform.

Customers control only their own customer-facing data and permitted
operations.

All architecture, database design, authorization, UI, execution,
integrations, AI, billing, analytics, and operations must reinforce this
separation.

------------------------------------------------------------------------

# Antigravity Execution Request

Read this document before implementation.

First inspect the existing repository and actual database/migration
state. Produce a gap analysis internally, then implement the target
architecture without destroying working functionality.

For each requirement: - reuse existing working code where appropriate; -
implement missing functionality; - secure every backend path; - preserve
RLS and multi-tenancy; - add new migrations instead of editing applied
historical migrations; - do not invent credentials or provider
secrets; - do not create fake production data.

At completion, report: - completed requirements; - partial/deferred
requirements; - files changed; - migrations added; - routes changed; -
security changes; - tests run; - `npm run build` result; - remaining
risks.
