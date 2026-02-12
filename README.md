# Vercel Flags + GA4 AB Demo

A minimal Next.js (App Router) demo that shows:

- **Sticky bucketing** via cookies (`anon_id`, `exp_ab_demo_v1`)
- **Vercel Flags** as an operational enable/disable switch (`ab-demo-enabled`)
- **GA4** event tracking with `experiment_id` + `variant` parameters
- **Rollout control** (percentage-based)
- **Dev-only** buttons to force A/B + refresh as a new user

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

# Optional rollout percentage (0-100)
# NEXT_PUBLIC_AB_DEMO_ROLLOUT=10

# Optional: only needed if you want Vercel Flags server integration
# FLAGS=
```

## Where things live (ab-test module)

All AB-related logic is under `src/features/ab-test/` so you can copy it easily:

- `assignment.ts` → sticky bucketing + rollout helpers
- `flags.ts` → Vercel Flag switch
- `events.ts` → stateless GA4 payload builder
- `ga4-script.tsx` → GA4 loader
- `ab-demo-client.tsx` → event triggers + dev buttons
- `content.ts` → A/B landing copy

Proxy entry:
- `src/proxy.ts` → sets cookies for anon_id / variant / rollout

## GA4 events

Events fired:
- `ab_demo_view`
- `ab_demo_primary_click`

Each event includes params:
- `experiment_id` ("ab_demo_v1")
- `variant` ("A" | "B")
- `experiment_enabled` (boolean)
- `in_rollout` (boolean)
- `rollout_percent` (number)

In GA4:
1. Register `experiment_id` and `variant` as **custom dimensions**.
2. Use **Explore** or **Realtime/DebugView** to segment by variant.

## Dev helpers

In development, two buttons appear:
- **Switch to A/B** → forces a different variant
- **Refresh as new user** → resets anon_id + re-buckets

These buttons call:
- `/api/ab-demo/force?variant=A|B`
- `/api/ab-demo/new`

## Notes

- This demo deliberately avoids a DB. It is **cookie-sticky**, not cross-device sticky.
- For stricter audits / cross-device consistency, add an `experiment_assignments` table later.
