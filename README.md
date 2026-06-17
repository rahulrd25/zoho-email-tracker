# Zoho Mail Tracker

Landing page for a Zoho Mail tracking browser extension. Built with Next.js, styled with Tailwind, analytics via PostHog, signups stored in Supabase.

Right now it's just a waitlist page. The extension itself is the next step.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- PostHog (analytics, autocapture, session replay)
- Supabase (waitlist table)

## Project layout

```
app/                  routes
  page.tsx            landing page
  thank-you/          post-submit confirmation
  api/waitlist/       POST endpoint that writes to Supabase
components/           Hero, Features, FAQ, WaitlistForm, etc.
lib/
  posthog.ts          client-side posthog singleton
  supabase.ts         supabase client
instrumentation-client.ts   posthog init (Next.js convention)
```

## Running it

```bash
npm install
npm run dev
```

Dev server runs on http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Lint

```bash
npm run lint
```

## Environment variables

Copy `.env.local` from someone on the team and fill in your own, or set these in the Vercel dashboard for production:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_POSTHOG_KEY=
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
```

All four are `NEXT_PUBLIC_*` so they're inlined into the client bundle. Do not put any secrets in here. Supabase key must be the publishable one, not the service role.

The app refuses to start silently if the Supabase URL or key is missing (it logs a warning). PostHog init is wrapped in a `typeof window` check so SSR is fine.

## Supabase schema

Single table:

```sql
create table waitlist (
  id uuid primary key,
  name text not null,
  email text not null unique,
  company text not null,
  company_size text not null check (company_size in ('1-5', '6-20', '21-100', '100+')),
  created_at timestamptz not null
);
```

The unique constraint on `email` gives us the duplicate-detection path (Postgres error code 23505).

## API

`POST /api/waitlist`

Body:
```json
{
  "name": "Jane Doe",
  "email": "jane@acme.com",
  "company": "Acme",
  "company_size": "6-20"
}
```

Returns `201` on success, `409` if email is already on the list, `400` for bad input, `429` if you've submitted too many times in a minute, `500` for server errors.

The in-memory rate limit is per IP. It works for a single Node process. On Vercel serverless each cold start gets a fresh map, so for production-grade limiting swap in Upstash or similar.

## PostHog

Initialised in `instrumentation-client.ts` with the Next.js 15+ pattern (not a manual `<Script>` in `layout.tsx`). Configured with:

- `capture_pageview: false` — we fire our own `landing_page_viewed` event with extra props
- `person_profiles: 'identified_only'` — no anonymous profiles
- `defaults: '2026-01-30'` — current API version

Events fired from the app:

- `landing_page_viewed` (page.tsx)
- `waitlist_form_started` (first focus on any field)
- `waitlist_submitted` (post-success)
- everything from autocapture: clicks, web vitals, etc.

The list of custom events we expect to track is in `.posthog-events.json`. Update it when you add new ones.

## Adblockers

PostHog requests to `us.i.posthog.com` get blocked by adblockers. You'll see `(blocked.other)` in the browser network tab and missing events in the dashboard. Two options:

1. Tell users to allowlist the domain
2. Proxy PostHog through your own subdomain (e.g. `e.yourdomain.com` -> `us.i.posthog.com`) and set `api_host` to that

Option 2 is in the backlog.

## Deploying

Vercel is the obvious choice. Push to a branch, import the repo, set the env vars in Project Settings, deploy. No special config needed.

The current branch is the default.

## Known gotchas

- Tailwind config uses the v4 PostCSS plugin (`@tailwindcss/postcss`). Don't add a `tailwind.config.js` unless you want to fight the v4 way.
- React Compiler is enabled in `next.config.ts`. If you see weird memoisation behaviour, that's it.
- lucide-react icons are imported individually to keep the bundle small.
