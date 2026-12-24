# Assured Properties — Estate Agency Website (v1 / MVP)

A Next.js (App Router, TypeScript, Tailwind CSS) implementation of the
**Estate Agency Website — Version 1 / MVP Developer Brief**, rebranded and
re-copied per the **Assured Properties Website Content & Brand Guide**:
"Your Next Move, Assured." — A modern property brand. Proudly Namibian.
Serious about service.

## Brand (per Brand Guide)

- **Logo:** supplied red/navy artwork in `/public/logo.png`, proportions
  preserved; navy logo always on white (footer uses a white panel — no
  reversed version approved). Existing slogan "Quality Assured" retained.
- **Palette:** signature navy `#0E1E46`, signature red `#F60000`, soft grey
  `#F4F6F9` — balanced ~70% white / 20% navy / 10% red. White button text
  uses accessible darker red `#C90000`. In Tailwind the tokens are `navy`,
  `gold` (= accessible red, legacy name) and `sand` (= soft grey).
- **Type:** Montserrat headings, Inter body (Google Fonts via `next/font`).
- **Copy:** homepage hero, About, five-point Why Choose Us, four services,
  team biographies (Gavin Kandombo — Founder; Mandy Stephanus; Jessica
  Gertze), vision/mission/values are taken from Guide pages 2–4. Publish
  subject to owner confirmation of services, titles, bios and compliance.
- **Team photos:** none supplied yet — monogram avatars are shown instead
  of stock faces. Business number `+264 81 300 7555` (Guide p.6 board
  artwork) is used site-wide until direct numbers are confirmed.
- Functional additions from Guide p.5: listing references (`AP-…`),
  newest/price sorting, `/management` page + lead type, sitemap/robots,
  JSON-LD on property pages, "Sold/Let" public status labels.

## Launch Brief (Developer Launch Brief) — implemented

Per `Assured_Properties_Website_Developer_Launch_Brief.docx` (retain design,
improve journey — no redesign):

- **Homepage:** larger logo, shorter hero, brief's supporting line, Find/List
  buttons + full-width search, then Featured → **Assured Property Match**
  (anonymous demand; real published figures only, otherwise a neutral
  invitation — never demo numbers) → prominent **owner section** → Buy/Rent →
  services → why-us → about → team → contact CTA.
- **Listings:** demo stock is now **unpublished drafts** in admin (publish
  verified stock via Admin → Properties → Edit → Publish). Cards show title
  and are fully clickable; separate Sale/Rental featured links + `/properties`
  all-listings page; no-results screens offer Clear Filters + **Tell Us What
  You Need** (`/requirements`) + registration links. Commercial types
  (Office/Retail/Warehouse/Industrial) supported with bedroom filters hidden
  for non-residential searches. Detail pages: fullscreen gallery, walkthrough
  video, WhatsApp share + copy link, verified detail lines (deposit, lease,
  zoning… only when supplied), commercial rent/m².
- **Email-only registrations** (`/buyer-registration`, `/renter-registration`):
  validated server-side (dates, amounts, 2 MB PDF/JPG/PNG magic-byte check),
  sent by SMTP to the fixed office mailbox and **never stored** in the website
  DB/admin/files. Success shows only after the mail service accepts. Until
  `SMTP_*` env vars are configured (see `.env.example`) they fail honestly
  with a call-us message. Ordinary enquiries/viewings/owner forms are stored
  in admin as before, with best-effort email notification to the agent/office.
- **Demand publishing:** Admin → Demand Figures (managers): snapshot date,
  editable brackets, derived totals, small-count suppression (<5 withheld),
  30-day staleness hiding, draft/preview/publish/unpublish, audit trail.
  Public `/demand` shows bars on a shared scale, or a neutral invitation.
- **Trust/contact:** real supplied team photos (`public/team/`), shareable
  agent profiles (`/agents/[id]`), office-number labelling, social icons
  hidden until verified URLs exist, updated Privacy Policy disclosures,
  canonical/OG metadata per listing, optional GA4 (`NEXT_PUBLIC_GA_ID`,
  lead events only — no contact details).

## Run locally

```bash
npm install
cp .env.example .env.local   # then set real values (see below)
npm run dev                  # http://localhost:3000
```

Seed data (8 Windhoek listings, 2 agents) is created automatically on first
run in `data/store.json` (git-ignored). Delete that file to reseed.

> **Troubleshooting:** never run `npm run build` while `npm run dev` is
> running — both share the `.next` folder and corrupt each other's chunks
> (symptoms: HTTP 500s, `Cannot find module './vendor-chunks/...'`).
> Stop the dev server, delete `.next`, then rebuild.

## Admin access

Admin credentials are **server-only environment variables** — they are never
displayed in the UI (brief §2/§16):

```bash
ADMIN_EMAIL=you@example.com
ADMIN_PASSWORD=<long random password>
ADMIN_SESSION_SECRET=<32+ random characters>
```

Sign in at `/admin/login`. Sessions are `httpOnly`, HMAC-signed cookies
(8-hour expiry); every admin page and server action re-verifies the signature.

## What's implemented (brief acceptance criteria)

- **Navigation** — Home · Buy · Rent · Sell Your Property · About · Contact,
  phone/WhatsApp in the header, hamburger menu on mobile.
- **Homepage** — exactly the nine-section structure: hero + search, featured
  properties (max 6), Buy/Rent cards, Sell block, Why Choose Us (3 points),
  short About, contact strip, footer. No unverified statistics.
- **Search** — Buy/Rent → Location → Property Type → Price range → Bedrooms
  → Search, via URL params (`/buy`, `/rent`). No filter overload.
- **Property cards** — cover photo, status badge, price, suburb, type,
  beds/baths/m², single “View Property” action. No descriptions on cards.
- **Property detail** — swipeable/clickable gallery, prominent price +
  status, title/location, key facts (beds, baths, garages, floor/erf size,
  type), **Request Viewing (primary)** → WhatsApp / Call Agent (secondary)
  → Send Enquiry (tertiary), description, genuine features, agent block.
  Sticky mobile bar: Call | WhatsApp | Request Viewing.
- **Lead generation** — viewing requests (name, phone, optional email,
  date/time, message), property + general enquiries, and a dedicated
  **Sell Your Property** page (“Request Property Assessment”). No accounts.
- **Status behaviour** — publication state (`draft/published/archived`)
  controls visibility; market status (`available/under-offer/sold/rented`)
  is separate. Sold/Rented stay reachable by direct link but are excluded
  from default search; Archived/Draft are never public.
- **Admin** — dashboard counts (active, under offer, sold/rented, new
  enquiries, new viewings), properties table (Photo | Property | Location |
  Price | Status | Updated | Actions), add/edit with **photo upload,
  reorder, choose cover, delete** (uploads to `public/uploads/`, 8 MB
  JPG/PNG/WebP), price/status/publication changes, feature toggle,
  archive/delete, enquiry management (New/Contacted/Closed) incl. sell
  leads, and viewing management (New/Confirmed/Completed/Cancelled).
- **Mobile/performance** — one card per row on phones, lazy-loaded images
  via `next/image`, no pop-ups, no horizontal scroll.
- **SEO/meta** — per-page titles/descriptions, property Open-Graph-ready
  metadata, `robots: noindex` on admin pages, privacy page + consent note
  on the sell form.

## Project structure

```
src/app/            public pages + admin (protected route group) + api/upload
src/components/     Header, Footer, SearchBar, PropertyCard, Gallery,
                    LeadForms, PropertyForm, AdminNav/Actions, ListingsView
src/lib/            types, site config, seed, store (JSON data layer),
                    auth (HMAC sessions), actions (server actions), format
data/store.json     runtime data (auto-seeded; swap store.ts for Prisma/DB later)
public/uploads/     admin-uploaded photos
```

The data layer (`src/lib/store.ts`) is intentionally small: to move to
Postgres/Prisma for production, replace its read/write functions — pages and
server actions call it through typed helpers only.

## Production notes

- Set strong `ADMIN_PASSWORD` + `ADMIN_SESSION_SECRET`; serve over HTTPS so
  the `Secure` session cookie applies.
- `public/uploads/` needs persistent storage on your host (or switch
  `src/app/api/upload/route.ts` to S3/Cloudinary and store URLs).
- Update agency phone/WhatsApp/email in `src/lib/site.ts` / `.env.local`.
- `npm run build && npm start` for production; `npm run typecheck` to verify.
