# DevSync AI

**Build together. Ship smarter.**

DevSync AI is a web workspace concept for software teams. Its long-term goal is to bring project planning, engineering collaboration, GitHub context, and AI assistance together in one place.

> **Project status:** DevSync AI is in active development. This repository currently contains the product website and an early workspace foundation. The planning, collaboration, GitHub, and AI workflows described as future capabilities below are not yet available as production features.

## What is available

- Product pages for the platform, features, pricing, and documentation.
- A workspace dashboard and onboarding interface with clear empty states.
- Profile settings UI and a Payload administration surface managed by the hosting platform.
- A responsive interface built with Next.js, React, and Tailwind CSS.

The dashboard does not currently contain live project activity or sample analytics. The `/login`, `/register`, `/signout`, and profile pages are UI previews only; they do not create accounts, authenticate users, manage sessions, or save profile changes. Payload administration is separate from application-user access.

## Product direction

The roadmap describes planned work, not functionality included in the current release:

- Organizations, teams, and workspace membership.
- Projects, issues, tasks, and delivery planning.
- Contextual collaboration, activity, and notifications.
- Permission-aware AI assistance.
- GitHub repository and pull request integration.
- Engineering analytics and production hardening.

## Application pages

| Route | Purpose |
| --- | --- |
| `/` | Product landing page |
| `/features` | Feature overview |
| `/pricing` | Pricing information |
| `/docs` | Product documentation |
| `/dashboard` | Workspace dashboard foundation |
| `/onboarding` | Workspace onboarding foundation |
| `/login` | Sign-in UI preview |
| `/register` | Account creation UI preview |
| `/signout` | Sign-out UI preview |
| `/settings/profile` | Profile settings UI preview |
| `/admin` | Platform-managed Payload administration |

## Technology

- **Web:** Next.js App Router, React, TypeScript
- **Styling:** Tailwind CSS
- **Content and data foundation:** Payload CMS on Figma-managed infrastructure
- **Package manager:** pnpm

## Getting started

### Requirements

- Node.js `24.22.1`
- pnpm `10.34.3`

### Run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000), or use the port configured by your environment.

### Useful commands

```bash
pnpm format  # Format the project
pnpm build   # Build the application
pnpm start   # Start the production server after building
```

Payload backend configuration and secrets are provisioned by Figma Make. Run platform-dependent build and deployment workflows in that environment; do not add platform secrets to the repository or commit local `.env` files.

## Repository structure

```text
src/
  app/
    (frontend)/       Public website and workspace routes
    (payload)/        Payload administration and API routes
  collections/        Payload collection definitions
  components/         Shared brand, dashboard, marketing, and theme UI
  lib/                Shared application and Payload helpers
  payload.config.ts   Payload configuration
docs/
  ARCHITECTURE.md     System design and development roadmap
```

## Development notes

- The Payload Admin panel is for platform-managed administration, not public app sign-in.
- Workspace pages should show empty states until real records and workflows are implemented.
- See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the architecture, security boundaries, and milestone plan.

## License

No license has been specified for this repository. Contact the project owner before reusing or distributing the code.
