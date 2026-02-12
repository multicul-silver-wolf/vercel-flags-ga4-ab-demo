# Vercel Flags + GA4 Minimal AB Demo

A tiny Next.js (App Router) project that demonstrates:

- **Sticky bucketing** via cookies (`anon_id`, `exp_ab_demo_v1`)
- **Vercel Flags** as an operational *enable/disable* switch (`ab-demo-enabled`)
- **GA4** event tracking with `experiment_id` + `variant` parameters

## Quick start

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000

## Environment variables

Create `.env.local`:

```bash
# GA4 Measurement ID (looks like G-XXXXXXXXXX)
NEXT_PUBLIC_GA4_ID=

# Optional, only needed if you use flags precompute/serialize features
# FLAGS_SECRET=
```

## What to look at

- Cookie assignment happens in `src/middleware.ts`.
- Vercel Flags switch lives in `src/flags.ts`.
- GA4 init is in `src/components/ga4.tsx`.
- Events:
  - `ab_demo_view`
  - `ab_demo_primary_click`

Each event includes params:
- `experiment_id` ("ab_demo_v1")
- `variant` ("A" | "B")
- `experiment_enabled` (boolean)

## Notes

- This demo deliberately avoids a DB. It is **cookie-sticky**, not cross-device sticky.
- For “serious” experiments (cross-device consistency, auditability), add an `experiment_assignments` table later.
