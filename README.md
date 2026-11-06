# ClearSource — early-access landing page (standalone)

This folder is a self-contained copy of the `/early-access` landing page from the main
ClearSource app, prepared for its own GitHub repository and Vercel project.

The page source files are byte-for-byte copies of the originals. The only differences from
the main app are:

| Change | Why |
| --- | --- |
| `package.json` lists only the packages this page uses (same versions as the main app) | So the copy installs and builds on its own |
| `package-lock.json` was pruned from the main app's lockfile by `npm install` | Same resolved versions, minus unused packages |
| `next.config.ts` has one added `rewrites()` rule: `/` → `/early-access` | So the site root shows the landing page (the address stays `/`) |
| `.env.example` and this README were added | Deployment setup |

## What's included

```
src/app/layout.tsx, globals.css, favicon.ico   root layout, global styles, Inter / Noto fonts
src/app/early-access/                          the page, its layout (Plus Jakarta Sans), privacy notice
src/components/early-access/                   landing, lead form, demos, interactive sections
src/lib/early-access/content.ts                all page copy, FAQ and consent text
src/server/early-access-actions.ts             sign-up server action (calls Supabase)
src/lib/supabase/, env.ts, auth/session.ts     Supabase clients and helpers used by the action
src/lib/i18n/                                  language cookie + strings used by the root layout
public/brand/                                  logo and app icon
```

Routes: `/` (landing page), `/early-access` (same page), `/early-access/privacy` (privacy notice).
Nothing else from the main app (dashboards, admin, API routes, sign-in) is included.

## Requirements

- Node.js 20.9 or newer, npm.
- The **same Supabase project** as the main ClearSource app, with the migration
  `20261110000100_early_access_leads.sql` applied (it lives in the main app's
  `supabase/migrations/` folder). The sign-up form calls the database function
  `submit_early_access` in that project.

## Environment variables

Copy `.env.example` to `.env.local` for local use, or add these in Vercel:

| Variable | Required | Used for |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Yes | Supabase publishable key (legacy name `NEXT_PUBLIC_SUPABASE_ANON_KEY` also works) |
| `SUPABASE_SECRET_KEY` | Yes (server only) | Saving leads; keyed hash of visitor IPs (legacy name `SUPABASE_SERVICE_ROLE_KEY` also works) |
| `EARLY_ACCESS_CONTACT_EMAIL` | Optional | Contact address in the footer and privacy notice |
| `EARLY_ACCESS_GRIEVANCE_OFFICER` | Optional | Grievance officer's name in the privacy notice |

Without the Supabase variables the page still renders, but the form cannot save sign-ups.

## Commands

```bash
npm ci            # install exactly what's in package-lock.json
npm run dev       # http://localhost:3000
npm run build     # production build
npm start         # serve the production build
npm run lint      # ESLint
npm run typecheck # TypeScript
```

## Deploy on Vercel

1. Push the contents of this folder as the root of a new (private) GitHub repository.
2. In Vercel: **Add New → Project → Import** that repository.
3. Framework preset: **Next.js** (detected automatically). Root directory: `./`.
   Build command `next build`, install command `npm install` (defaults; no `vercel.json` needed).
4. Add the environment variables above (Production, and Preview if you use previews).
5. **Deploy**, then open the URL: the landing page appears at `/`.

Leads are stored in the main app's Supabase project and appear in the main app's
`/admin/leads` page, as before.
