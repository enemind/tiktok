# TikTok Intelligence

Creator-first TikTok research and analytics for an affordable weekly subscription (planned: KSh 100 / 7 days).

## Workspace
- `apps/web`: React + TypeScript + Vite creator dashboard
- `apps/extension`: Chrome Manifest V3 research companion
- `packages/shared`: shared domain types and metric helpers
- `supabase/migrations`: initial database model and Row Level Security
- `docs`: product and architecture notes

## Run the web dashboard
Requires Node.js 20+ and pnpm 9+.

```bash
pnpm install
pnpm dev
```

## Load the Chrome extension
1. Open `chrome://extensions`.
2. Enable Developer mode.
3. Choose **Load unpacked**.
4. Select the repository's `apps/extension` folder.
5. Open a public TikTok video page and use the on-page **Save to TikTok Intelligence** button.
6. Open the extension popup to review saved videos or export JSON.

## Current build status
- Dashboard navigation and local video research library are implemented.
- The dashboard can save public TikTok video URLs, search saved records and export JSON.
- The extension popup lists locally saved videos and exports or clears the local collection.
- Dashboard and extension storage are separate at this stage; cloud account sync is not implemented yet.
- Supabase authentication, M-Pesa verification, subscription enforcement and AI insights are upcoming milestones.

TikTok data collection is user-initiated and limited to information visible to the user. This project does not collect credentials, cookies, private data or automate unauthorised reposting.

## Configuration
Copy `.env.example` to `.env.local` for local web development. Never put Supabase service-role keys or payment secrets in browser code.
