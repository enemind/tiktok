# Architecture

- Web: React + TypeScript + Vite.
- Extension: Chrome Manifest V3; user-triggered collection from the active public video page.
- Shared: metric parsing and domain types.
- Backend: Supabase Auth, Postgres, RLS and Edge Functions (to be connected after project provisioning).
- Payments: M-Pesa verification must happen on a trusted server endpoint; never accept a client claim as proof of payment.

The extension stores collected records locally in this first foundation. Secure account linking and server sync are subsequent milestones.
