# TikTok Intelligence

Creator-first TikTok research and analytics for an affordable weekly subscription (planned: KSh 100 / 7 days).

## Workspace
- `apps/web`: React + TypeScript dashboard
- `apps/extension`: Chrome Manifest V3 research companion
- `packages/shared`: shared domain types and metric helpers
- `supabase/migrations`: database schema and Row Level Security
- `docs`: product and architecture notes

## Development
Requires Node.js 20+ and pnpm 9+.

```bash
pnpm install
pnpm dev
```

The web app and extension are under active development. TikTok data collection is user-initiated and limited to information visible to the user; this project does not collect credentials, cookies, private data, or automate unauthorized reposting.

## Configuration
Copy `.env.example` to `.env.local` for local web development. Never put Supabase service-role keys or payment secrets in browser code.

## Status
Foundation commit: workspace structure, dashboard starter, extension starter, shared analytics, and initial Supabase schema.
