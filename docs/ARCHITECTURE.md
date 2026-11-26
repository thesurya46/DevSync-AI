# DevSync AI Architecture

## 1. System architecture

DevSync AI is delivered as verified vertical slices. The Figma Make runtime uses
Next.js App Router and Figma-managed Payload for durable records, uploads, API
access, and future domain authorization. This replaces the
originally proposed separate NestJS/Prisma/PostgreSQL deployment while preserving
the requested domain boundaries.

```mermaid
flowchart LR
  Browser[Next.js web client] --> RSC[Server Components and Actions]
  Browser <--> RT[Realtime gateway - Phase 4]
  RSC --> Payload[Payload domain layer]
  Payload --> DB[(Figma-managed database)]
  Payload --> Files[(Managed file storage)]
  RSC --> Jobs[Payload Jobs - Phase 4]
  RSC --> AI[LLM provider - Phase 5]
  RSC --> GitHub[GitHub App and webhooks - Phase 6]
  AI --> Vectors[Permission-scoped vector index - Phase 5]
```

Security boundaries:

- `admins` is reserved for Payload CMS control-plane access.
- The generated application is currently an open workspace with no public login
  or app-user collection.
- `admins` remains isolated to Payload CMS control-plane access and is not an
  application login.
- Every organization-owned domain collection will enforce membership at the
  Payload access layer and again at integration boundaries.
- AI retrieval will receive only records already authorized for the current user.

## 2. Repository structure

```text
src/
  access/                  reusable server-side access rules
  app/
    (frontend)/            public product and workspace routes
    (payload)/             platform-managed Payload admin/API routes
  collections/             durable application schemas
  components/
    brand/ dashboard/ marketing/ theme/
  lib/                     shared Payload and application helpers
docs/
  ARCHITECTURE.md
```

Future feature folders will be added by domain (`organizations`, `projects`,
`issues`, `tasks`, `notifications`, `ai`, `github`, `analytics`) rather than
placing business logic in route components.

## 3. Entity relationships

```mermaid
erDiagram
  ORGANIZATION ||--o{ ORGANIZATION_MEMBER : contains
  ORGANIZATION ||--o{ TEAM : owns
  TEAM ||--o{ TEAM_MEMBER : contains
  ORGANIZATION ||--o{ PROJECT : owns
  PROJECT ||--o{ PROJECT_MEMBER : grants
  PROJECT ||--o{ ISSUE : tracks
  PROJECT ||--o{ TASK : plans
  ISSUE ||--o{ COMMENT : discusses
  TASK ||--o{ SUBTASK : decomposes
  PROJECT ||--o{ SPRINT : schedules
  SPRINT ||--o{ SPRINT_TASK : includes
  TASK ||--o{ SPRINT_TASK : scheduled_as
  ORGANIZATION ||--o{ NOTIFICATION : scopes
  PROJECT ||--o{ GITHUB_REPOSITORY : connects
  GITHUB_REPOSITORY ||--o{ GITHUB_WEBHOOK_EVENT : emits
  ORGANIZATION ||--o{ AI_CONVERSATION : owns
  AI_CONVERSATION ||--o{ AI_MESSAGE : contains
  ORGANIZATION ||--o{ AI_USAGE : accounts
  ORGANIZATION ||--o{ AUDIT_LOG : records
```

All domain IDs preserve Payload's generated ID type. Organization membership is
the tenant boundary; project and team membership further narrow access. Audit and
webhook event records are append-oriented operational data, not editorial drafts.

## 4. Development milestones

1. **Foundation (current):** design system, static marketing routes, open
   workspace dashboard, and dark/light themes.
2. **Organizations:** organizations, teams, onboarding, and workspace settings.
3. **Delivery:** projects, issues, tasks, comments, labels, attachments, list and
   Kanban views, optimistic mutation rollback.
4. **Collaboration:** authenticated realtime rooms, activity, notifications, job
   delivery, reconnect and idempotency behavior.
5. **AI Copilot:** provider configuration, structured outputs, approvals,
   permission-aware retrieval, semantic search, usage and audit records.
6. **GitHub:** app/OAuth connection, minimal permissions, repository sync,
   signature-verified and idempotent webhooks.
7. **Analytics and hardening:** record-derived metrics, accessibility,
   authorization tests, rate limits, dependency and performance review.
8. **Delivery:** end-to-end tests, production verification, operations and
   deployment documentation.

Each phase must leave the application runnable and pass focused tests plus
production delivery verification before the next phase is declared complete.

## 5. Initial setup

The Make development server and managed Payload backend are already provisioned.

```bash
pnpm install
pnpm format
pnpm build
```

Do not start a second development server. Use the existing preview. Platform
database, storage, and Payload secrets are injected by Figma Make and must not be
added to local environment files. Third-party integration secrets will be
collected through Make's environment-variable workflow in their implementation
phases.

### Current routes

- Static: `/`, `/features`, `/pricing`, `/docs`, `/dashboard`, `/onboarding`,
  `/settings/profile`
- Compatibility redirects: `/login`, `/register`, and `/forgot-password` send
  old bookmarks directly to `/dashboard`; they contain no authentication UI.
- Payload control plane: `/admin`

### Phase 1 acceptance checks

- No generated application login, registration, session cookie, or app-user
  schema is present.
- Payload Admin authentication remains platform-managed and separate.
- Actual dashboard data uses empty states until durable records exist; marketing
  product previews are illustrative and never used as application analytics.
