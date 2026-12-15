# CLAUDE.md

> **Never write a DB delete script — inserts only.** Claude is not authorized to delete anything from the database, including test/throwaway rows Claude itself just inserted. Write only `_test-insert-*.mjs`-style scripts; never a matching `_test-delete-*.mjs` or any other delete script, even offered proactively "for cleanup." If a test row genuinely needs removing, ask the founder to do it themselves or explicitly instruct otherwise in the moment — this rule doesn't bend for convenience. Founder correction, 27 Sep 2026.
> **Next.js 16:** `params` is a `Promise` — always `await params` before accessing properties.
> **Middleware:** Keep named `middleware.ts` — renaming breaks Turbopack cache. Wrap Supabase calls in try-catch.
> **Experience lists:** Every event pack has a confirmed experience list saved in memory (`project_belgian_gp_experiences.md` etc.). At the start of any content session, read the relevant memory file and work strictly from that list — never propose, add, or swap experiences without user confirmation. If no memory file exists for an event, ask the user to confirm the full list before writing anything, then save it immediately.
> **Day-trip rule:** Any sporting event within ~30-45 min of a major city MUST include one experience covering that city as a day trip / sightseeing anchor (e.g. London for Wimbledon, Liverpool for the Open, Spa town for Belgian GP, Budapest for Hungarian GP). Check for this explicitly when drafting a new event's experience list.
> **Content writing:** Use the `experience-researcher` skill to research, write, humanize, and present experience copy; use `experience-seeder` to seed to DB. Always output each field as a clearly labelled, copyable block in this order: Title, Subtitle, Body, Why it's special, Practical info (address, website, how to get there), How to Book / Access (public, short), How to Book Pro (Pro-gated, tactical detail — lead times, contacts), Worth knowing tip 1, Worth knowing tip 2, Avoid 1, Avoid 2, Hero image (3 options — user chooses before seeding).
> **No direct/inline DB writes for experiences — always a persisted seed script, no exceptions:** Every experience insert goes through `experience-seeder`, which writes a real, saved `scripts/seed-<name>.mjs` file (never an inline one-off `db.insert`/raw-SQL call run once and discarded) — this is what guarantees the `sportingEventExperiences` join-table row (`packRank: null`, set later by the curator) gets written alongside the experience row every time, per the skill's own documented insert (`db.insert(sportingEventExperiences).values({ experienceId, sportingEventId }).onConflictDoNothing()`). **Incident, 4 Sep 2026:** Abu Dhabi GP 2026's 26 experiences were seeded via inline DB calls in an earlier session, skipping `experience-seeder` and the join-table insert entirely — no `seed-abu-dhabi-*` experience scripts exist on disk to show what ran. The join table stayed empty, which meant `getSpokeData()`'s `linkedExperiences` (every spoke's data source — hero images, `SpokeExperienceCard`s, everything) returned nothing for the entire pack, even though all 26 experiences existed and were published. Discovered only when every spoke hero image on the live pack turned up blank. Fixed with a one-off backfill, but the real fix is process: **treat "run a persisted seed script" as a hard gate, not a convenience** — a working script left in `scripts/` is also the audit trail that lets a bug like this be traced back to its actual cause instead of guessed at. **Mandatory field, added 15 Sep 2026: every experience seed script's `experiences.insert().values({...})` call must also set `sportingEventId: <EVENT_ID>` directly on the row itself, in addition to (never instead of) the separate `sportingEventExperiences` join-table insert.** `experiences.sportingEventId` is a legacy column, described elsewhere in this file as "kept for compatibility" — that description is about the column's origin, not its importance: it is a live, required dependency, not decorative. `scripts/sync-algolia.mjs` reads this exact column, not the join table, to resolve `eventIsHidden`/`eventName` for the Algolia index. **Incident, 12-15 Sep 2026:** Qatar GP 2026's 22 seed scripts (written to conserve tokens, per the scripts' own header comments) correctly wrote the join-table row but omitted this direct FK, reasoning it looked redundant with the "real" join-table link — Algolia's index consequently showed all 22 experiences as `eventIsHidden: false` while the event itself was still `isHidden: true`, a live public-search leak caught only during a manual pre-deployment audit. **Token/speed conservation instructions never justify dropping a field a documented insert pattern specifies — this applies without exception, including when the founder explicitly asks for a leaner/faster pass.** If a leaner pass seems to require cutting something that might be process-mandated, say so and ask first rather than silently omitting it. See `feedback_never_trade_process_for_token_conservation.md` memory.
> **Video content:** Use the `video-script-creator` skill for any Instagram/YouTube/TikTok video script — founder appears in no video (no face, no voice). Produces narration script + honesty-gated visual asset list (real hero images > verified generic B-roll > text/stat card — never AI-generated footage of a real venue). Stops at script; narration via ElevenLabs, assembly via Canva/InVideo.
> **Custom Itinerary Planning (`/custom-itinerary`):** Use the `build-custom-itinerary` skill for any real customer order or fictitious sales-sample itinerary for this US$49 product. Deliverable is always a real rendered PDF (Playwright → Chromium, never an Artifact page with a `window.print()` button — Artifacts block that entirely), built from real event-pack/planner DB data, never invented venues/prices. Sample collateral lives in `samples/custom-itinerary/`, not scratchpad.
> **Brand name:** "Experiences | Curated" — never "ExperiencesCurated". Title template: `"%s — Experiences | Curated"`.
> **Nav auth state:** HomepageNav is a server component — pass `email` as prop from the page. Never use `useEffect` to read auth in navs (bfcache freezes client components on back-navigation).
> **Magic links:** always redirect to `/auth/confirm?next=<path>` — never `/auth/callback`.
> **Internal links:** always use Next.js `<Link>` — never plain `<a href>` for internal paths. Plain anchors cause full page loads, making pages bfcache-eligible and breaking back-navigation.
> **Design system:** Dark canvas + fluorescent green. Merged to `main` 21 Jun 2026 (commit 135bec7 = validated baseline). Rollback: `git reset --hard 135bec7`. Full token set in memory `project_design_system.md`. Full-site overhaul not yet started — Tier 3 (experience detail, event-pack, curator) pending.
> **Third-party platform setup:** Before proposing any hands-on setup on a third-party platform (analytics, verification, embeds, integrations) — search for that platform's documented plan/tier limitations first, before touching anything. Stop and re-search after one failed attempt, not three. See memory `feedback_third_party_platform_limits.md` for the incident this came from.
> **Currency — USD only, site-wide:** Site-wide currency migration completed 1 Aug 2026. Every event pack price and Pro subscription price is USD, displayed as `US$` (never a bare `$`, which is ambiguous against AUD/CAD/SGD readers). This applies to *our own* pricing only — real local-price facts in editorial copy (e.g. "£2.50 for strawberries at Wimbledon") and third-party pricing we don't control (e.g. F1 Experiences' own EUR hospitality tiers) stay in their real, original currency; never convert those. Paddle's pricing block on `/pro` intentionally stays GBP (dormant, blocked on bank/KYB) — not part of this migration. See `project_usd_only_currency_migration` memory for the full before/after and the sourcing rule.
> **DB is the master source, always — never `docs\Content Calendar.txt` for live/current state:** For any question about how many events are live, which packs are activated, blog article counts/status, experience counts, or any other "what's the current real state" question — query the DB directly (`sportingEvents`, `experiences`, `blogArticles`, etc.), never the Content Calendar file or a memory file. The Calendar and memory files can go stale the moment DB state changes after they were written; the DB cannot. This applies even when a memory file *looks* authoritative or was recently updated — verify against the DB before asserting live counts as fact. This includes validating any event before starting work on it (does it exist, what's its `pack_status`/`is_hidden`, does it already have experiences) — query `sportingEvents`/`experiences` directly, never infer event status from the Content Calendar.
> **Research — never delegate to a subagent:** Do all web research (event experience lists, venue/hotel/restaurant verification, pricing, ticket resellers, etc.) directly, not via the Agent tool. Keeps sourcing and judgment calls in-line and reviewable turn-by-turn rather than black-boxed in a subagent report.
> **New sporting events — `event-builder` skill ONLY, never a script or manual/inline DB write:** Creating a new `sporting_events` row (and its `destinations` row, if new) must always go through the `hub-and-spoke-event-pack` skill's event-creation flow (or whichever skill currently owns new-event creation — hub-and-spoke is the mandatory default as of 1 Aug 2026) — never a standalone `scripts/seed-*.mjs` written ad hoc, and never a raw SQL/`db.insert` run once and discarded. **Incident, 12 Sep 2026:** Qatar GP 2026 was created via a hand-written one-off script that copied São Paulo GP's column list instead of going through the skill, and silently dropped the `recurrence` column (São Paulo and Mexico City GP have the same gap, from the same shortcut) — copying a sibling event's row as "the pattern" just carries forward whatever that row was already missing, instead of checking against the full schema the way the skill's own flow does. The skill exists precisely to force that full-schema, full-checklist path every time; treat "run it through the skill" as a hard gate with no exceptions, the same way `experience-seeder` is a hard gate for experience inserts.
> **Skill maintenance — fortnightly full read-through:** Reinforce skills with new gates proactively as real incidents happen, without waiting for the founder to confirm each addition. Roughly every 2 weeks (or whenever a skill file is next touched, if that's sooner), read the whole skill top to bottom in one pass — not just the section being edited — looking for: redundant/overlapping rules that could be merged, incidents that are now stale/superseded, and any rule that could be tightened into a clearer gate instead of prose. The goal is a skill file that gets stronger and more concise over time, not one that only grows. Never let the "add a new incident note" habit alone bloat a file — every addition is also a prompt to check whether something nearby can be tightened or removed.
> **Google ratings — always the Google Places API, never WebSearch:** Any time a real Google Maps rating/review count is needed for an experience (single top-line `googleMapsRating` or a multi-venue inline `[See live rating...]` link), look it up via the Places API using `scripts/_places-lookup.mjs` (`GOOGLE_PLACES_API_KEY` already set in `.env.local`) — `node --experimental-strip-types scripts/_places-lookup.mjs "<venue name>, <city>, <country>"` returns the real `rating`, `userRatingCount`, and `googleMapsUri` directly from Google. Never substitute a WebSearch result (Kayak/Expedia/Hotels.com/Tripadvisor scores are a different scale from a different source, not a Google rating) and never fabricate or estimate a number.
> **`/formula-1` and `/tennis` cockpit pages are LIVE in production, not behind an off-by-default feature flag.** `SHOW_F1_COCKPIT` and `SHOW_TENNIS_COCKPIT` are both set `true` in Vercel — confirmed 26 Nov 2026 via direct HTTP check (200) and sitemap inclusion for both routes. The code comments calling these "default OFF, not enabled publicly until explicit approval" are stale — do not repeat that framing or re-flag it as a concern; founder correction, 26 Nov 2026, after this was raised unprompted more than once in the same session.

---

## Design System — Dark Canvas + Fluorescent Green

Established Jun 2026 on `redesign/homepage`. Applied to homepage; full-site overhaul pending.

### Colour tokens
| Token | Hex | Usage |
|---|---|---|
| Background | `#0A0A0A` | Page base, receding sections |
| Surface | `#141414` | Cards, raised sections |
| Surface-2 | `#1A1A1A` | Nested panels, inputs |
| Border | `#2A2A2A` | All borders and dividers |
| Muted | `#A3A3A3` | Body copy, secondary text |
| Foreground | `#FFFFFF` | Headings, primary text |
| Accent | `#AAFF00` | CTAs, labels, bullets, hover — NEVER large bg fill |
| Accent hover | `#BBFF33` | Hover on filled accent buttons |
| Dim text | `#6A6A6A` | Nav/footer links (non-overlay) |

### Rules
- `rounded-sm` everywhere — no pill shapes
- Zone separation via background shade only — never `border-t`/`border-b` between zones (causes visible lines)
- `font-black` for all headings; `font-mono font-black` for category tags and pack headers
- Tailwind dynamic classes in ternaries get purged by Turbopack — always use static JSX branches

### Nav dual-context pattern
HomepageNav and SignInLink accept `overlay` prop:
- `overlay=true` (over hero): `text-white/80 hover:text-[#AAFF00]`, `bg-black/40 backdrop-blur-sm`
- `overlay=false` (solid bg): `text-[#6A6A6A] hover:text-[#AAFF00]`, `bg-[#0A0A0A] border-b border-[#2A2A2A]`

---

## Commands

```bash
npm run dev / build / lint
npm run db:generate / db:push / db:migrate / db:studio
node --experimental-strip-types scripts/sync-algolia.mjs   # re-index all published
node --experimental-strip-types scripts/seed-<name>.mjs
```
**After any direct DB update to a searchable field on a published experience, run `sync-algolia.mjs`.**

---

## Key IDs
```
London destination:          75758888-28b9-4e09-82ba-f05681ecc904
New York destination:        fb782de2-bbe6-410f-b466-2a4e628cda10
Belgian Ardennes destination: 101b815a-ba64-4484-aad6-63721a44ed85
Liverpool destination:       2bd85c65-fbf9-4888-a081-a6be0b48a225
Liverpool, England dest:     263faaad-ceed-4355-acb7-9f2073cb1028
Open Championship 2026 event: ccb585a6-3cdb-40ce-999e-a1d455854301
India in England 2026 event: 2bab697d-9d2b-45ff-9b46-9fbfc3a0a40b
Wimbledon 2026 event:        8bb7090e-1ec7-4c3f-b4e2-7fd6bf9942cf
US Open 2027 event:          91f298a3-ca22-49c3-9c8e-5a200f0026c9 (slug still "us-open-2026" — rolled to 2027 dates/name 5 Oct 2026, evergreen-slug migration not yet done, see project_us_open_2027_edition_rollover memory)
Belgian GP 2026 event:       b1816396-6d71-4693-a53f-05bccb2d8a8e
Milan destination:           0b0d8f9a-911d-4cc7-8049-50e4685958ca
Italian GP 2026 event:       b93770c0-3d96-4e81-b3d0-c1e3a788fd8e
Surrey/Virginia Water dest:  0b015fab-26a0-48b4-a8ff-ef7c7ed977a7
BMW PGA Championship 2026:   ea035967-b5d7-47e6-ad44-7cf4db07e70b
Budapest destination:        0d01105a-1e01-40a7-91af-89299939389b
Hungarian GP 2026 event:      a767ae5f-de6c-48a1-b6fb-fec941f3ad86
Shanghai destination:         998a8774-05ac-4482-ba7a-4ca2a556b963
Shanghai Masters 2026 event:  09254d18-a22f-4032-ac05-b7c26a9c3057
Mexico City destination:      883ac422-5318-460f-819a-6ae784ac4b8c
Mexico City GP 2026 event:    538fdb6f-0e39-49a6-ba77-32dec65d640a
São Paulo destination:         9c01f960-ff51-45eb-8fd1-d55f05b7f8cb
Brazilian GP 2026 event:      37e82616-34fd-4acb-a4b4-6575b0d674f4
Doha destination:              4e53af71-7526-4d55-bf81-5d57d6f22136
Qatar GP 2026 event:           8ab4460a-122e-4c1b-bcfe-81f93359c899
Miami destination:              d4ec0c4f-4c48-445c-be38-909a87b845e6
Miami GP 2027 event:            048d7693-b616-4747-ab3c-49b3de61a025 (evergreen slug: miami-grand-prix, seasonYear: 2027)
Montreal destination:           4d171bf6-5a01-4c5e-b05f-3b2dc74b8fad
Canadian GP 2027 event:          f054e849-849e-44a2-85c2-d150d973e1bf (slug: canadian-grand-prix, packStatus: planned, isHidden: true)
Spielberg destination:           368e9c89-80bb-4442-b3c0-e85fd1e26914
Austrian GP 2027 event:          5ef66790-1609-4969-8c20-46f3d9d796a6 (slug: austrian-grand-prix, packStatus: planned, isHidden: true — Trip Intelligence placeholder, no pack content)
Jeddah destination:              6d2eef97-536a-4b7d-8c6e-5f3ef4147297
Saudi Arabian GP 2027 event:     9f93333e-d8fc-4e8d-8985-cdcbb4b17c40 (slug: saudi-arabian-grand-prix, packStatus: planned, isHidden: true — Trip Intelligence placeholder, no pack content)
Madrid destination:              aaa0f0cd-b535-4f19-8154-a103e1a4c721
Spanish GP 2027 event:           0738c013-2644-4784-825f-d112ec603825 (slug: spanish-grand-prix, packStatus: planned, isHidden: true — Trip Intelligence placeholder, no pack content)
Baku destination:                44d51205-85c0-4a9e-b776-bf72f882496f
Azerbaijan GP 2027 event:        86a0634f-847e-4b66-94e0-e6904afe17c0 (slug: azerbaijan-grand-prix, packStatus: planned, isHidden: true — Trip Intelligence placeholder, no pack content)
Istanbul destination:            72e0d54d-60d0-47a1-b435-8ba97107a97a
Turkish GP 2027 event:           e4bb0e08-634a-4ab6-8e28-0bf9230f337d (slug: turkish-grand-prix, packStatus: planned, isHidden: true — Trip Intelligence placeholder, no pack content)
Sakhir, Bahrain destination:     5574e929-89a3-49b1-a18e-0c2bd4b1c9c4 (created 1 Dec 2026 for Bahrain GP 2027 rollover — nearestAirportIata: BAH)
```

**Live event dates — always match `sporting_events.start_date/end_date` in the DB, and the Content Calendar (`C:\Users\HP\.claude\docs\Content Calendar.txt`) is the single source of truth. If any date below ever conflicts with the Calendar or the DB, trust the DB, fix the Calendar, then fix this list — never the reverse.**
```
Wimbledon 2026:            29 Jun – 12 Jul 2026
India in England 2026:     1 – 19 Jul 2026
Open Championship 2026:    16 – 19 Jul 2026
Belgian GP 2026:           17 – 19 Jul 2026
US Open 2027:              29 Aug – 12 Sep 2027 (Fan Week free-admission period 22-28 Aug precedes main draw) — rolled from 2026 edition 5 Oct 2026
Italian GP 2026:           4 – 6 Sep 2026
BMW PGA Championship 2026: 17 – 20 Sep 2026
Shanghai Masters 2026:     5 – 18 Oct 2026
Brazilian GP 2026:         6 – 8 Nov 2026
Qatar GP 2026:             27 – 29 Nov 2026
Miami GP 2027:              30 Apr – 2 May 2027
Canadian GP 2027:            21 – 23 May 2027
```

---

## Project Structure

```
app/
  page.tsx                    # Homepage — hero, teasers, Trip Board CTA, sign-up form
  experience/[slug]/          # Detail — free-view gate, "You've been here" badge, avg rating
  search/page.tsx             # Algolia InstantSearch — passes archetype + userEmail to SearchUI
  event-pack/[slug]/          # Dual-state: public landing | authenticated pack view
  trip-board/                 # Multi-board planner — create, rename, delete, move, schedule
  pro/                        # Pro subscription + onboarding quiz + archetype reveal
  profile/                    # Archetype, travel stats, linked packs, Pro status, Paddle portal
  my-travels/                 # Travel log — visits, 1-5 ratings, mood tags
  sign-in/                    # Magic link sign-in — reads ?next= param, redirects to /auth/confirm?next=
  privacy/ terms/ help/       # Static legal + FAQ pages
  curator/review/             # Review queue — publish / return / archive
  curator/submit/             # New + edit experience form
  auth/callback / confirm     # PKCE + implicit auth flows
  api/webhooks/paddle         # Purchase webhook → purchases row + Supabase user
  api/webhooks/dodo           # Dodo webhook → purchases / pro_subscriptions + Supabase user
  api/checkout/dodo           # Server-side Dodo checkout session creation (event packs)
  api/checkout/dodo-pro       # Server-side Dodo checkout session creation (Pro subscription)
  api/pack-feedback           # GET: saves pack star rating, redirects to /pack-feedback/thanks
  api/pack-feedback/comment   # POST: saves comment + consent, sends single curator notification
  api/cron/post-trip-feedback # Daily 04:30 UTC — fires 2 days after event endDate; magic link + pack rating email
  pack-feedback/thanks        # Thank-you page — comment box + consent toggle for 4-5 star ratings

app/_components/
  HomepageNav.tsx   # Server component — email passed as prop; SignOutButton + SignInLink are client
  SignOutButton.tsx  # "use client" — only interactive piece of the nav
  SignInLink.tsx     # "use client" — reads pathname to build /sign-in?next=<path>
  SearchForm.tsx     # "use client" — uses router.push() not form submit (avoids bfcache)
  HeroCarousel.tsx  # "use client" — 2-slide rotating carousel; pill top-8, title top-[15%], CTA/dots/hint bottom; pointer-events guard for mobile pause
  SiteFooter.tsx     # Global footer — Privacy, Terms, Contact, affiliate disclosure; max-w-5xl
  CookieBanner.tsx   # Cookie consent

lib/db.ts          # Drizzle singleton — always import from here
lib/pro.ts         # hasProSubscription(email)
lib/trip-boards.ts # getOrCreateDefaultBoard, getUserBoards, getBoardCount, createBoard
lib/quiz.ts        # QUIZ_QUESTIONS, ARCHETYPE_DETAILS, scoreQuiz
schema/database.ts # All tables and relations
```

---

## Database
`DATABASE_URL` (transaction pooler :6543) for app runtime. `DIRECT_URL` (session :5432) for drizzle-kit only. Never instantiate postgres directly — always `import { db } from "@/lib/db"`.

---

## Key Enums
```
status:         draft | in_review | published | archived | flagged
experienceType: activity | dining | accommodation | transit | cultural_site |
                natural_wonder | event | neighborhood | day_trip | multi_day |
                sports_venue | fan_experience
budgetTier:     free | budget | moderate | splurge | luxury
curationTier:   editorial | local_expert | community
sport:          tennis | cricket | football | rugby | golf | formula_one | cycling | athletics | other
```

---

## Experience Lifecycle
`draft` → `in_review` → `published` | `archived` | `flagged`
- `publishExperience` → calls `indexExperience()` · `unpublishExperience` / `archiveExperience` → calls `removeFromIndex()`
- Edit page only loads `draft` or `in_review` — returns `notFound()` otherwise.
- Seed scripts: always use status `in_review`, set `lastVerifiedDate` + `editorialNote` + `curationTier`. Subtitle hard limit: 120 chars.

**Algolia ranking:** `eventBoost` → `curationTierRank` → `hasHeroImage` → `lastVerifiedTimestamp` → `saveCount` → `publishedAt`

---

## Event Pack
`/event-pack/[slug]` — dual-state. Public landing for non-purchasers; pack view (`PackView.tsx`) for authenticated purchasers.

- **Pre-trip brief** — DB-driven (not hardcoded). Content in `sporting_events.pre_trip_brief_lines` (text[]); goes live when `pre_trip_brief_live_at` is stamped. Daily cron (`/api/cron/pre-trip-brief-reminder`) fires ≤10 days before event → approval email → one-click activate (`/api/pre-trip-brief/activate`) → buyers notified. No redeploy needed. Grey placeholder shows until activated. Use `pre-trip-brief` skill to write content (3 lines: Weather → Transport → One innovation).
- `ARCHETYPE_SECTION_ORDER` — reorders the 5 pack sections per archetype (Connoisseur: stays+dining first; Immersionist: neighbourhood+dining first).
- Tailwind dynamic classes in ternaries get purged by Turbopack — always use static JSX branches.
- Magic links must redirect to `/auth/confirm?next=<path>` not `/auth/callback` (implicit hash-fragment flow).
- `purchases` table: `userId` nullable, `email + sportingEventId` unique, webhook idempotent via `onConflictDoNothing`.
- **Paddle checkout pre-fills user email** via `customer: { email: userEmail }` in `Paddle.Checkout.open()` — prevents wrong email on purchase. `userEmail` passed as prop to `PaddleCheckout` from the server page.
- `PACK_PRICING`, `PACK_SECTIONS_BY_EVENT`, `INSIDER_TIPS`, `PACK_EDITORIAL`, `TOURNAMENT_RHYTHM` — all keyed by event slug. Add new event entries to all five when adding a pack. **Pricing is USD-only** — every `earlyBirdDisplay`/`standardDisplay` string across all pricing tables (`lib/packPricing.ts`, the hub-and-spoke `_lib/packPricing.ts`, `app/page.tsx`'s `HOMEPAGE_PRICE_BY_EVENT`) must use the `US$` prefix, matching the real Dodo product price. These three tables are known duplicates (Operations Checklist P3 T3 #2 tracks deduping them into one shared source) — until that's done, a new event's price must be added to all three or they'll silently disagree.
- **PackView large object edits:** always Read 10–15 lines around the insertion point to confirm brace depth before editing `INSIDER_TIPS` or `PACK_EDITORIAL`. Misplaced entries break the function definitions that follow.
- `LocalCurrencyHint` — client component at `event-pack/[slug]/_components/LocalCurrencyHint.tsx`. Detects locale via `navigator.languages`, fetches rate via `/api/fx?currency=XXX` (proxied to frankfurter.app to avoid CORS in dev). `baseCurrency` defaults to `"USD"` (not GBP) since the migration — pass the real event/product currency explicitly wherever it's known.
- `sportingEvents.packCurrency` is the DB-level source of truth for what currency an event's pack actually charges — set to `USD` on every event as of 1 Aug 2026. `grantFreeAccess` and gift-code redemption both read this field (falling back to `"USD"`, not `"GBP"`) rather than hardcoding a currency — never reintroduce a hardcoded currency literal in either path.
- Hero image upload: `node --experimental-strip-types scripts/seed-<name>.mjs` or direct R2 upload + DB update. R2 key: `sporting-events/hero/<slug>.jpg`.
- **Hub-and-spoke is the mandatory default `packFormat` for every new event, as of 1 Aug 2026 — never leave a new event on `classic`.** `sportingEvents.packFormat` defaults to `"classic"` at the column level, so a new event row silently stays classic unless explicitly flipped to `"hub_and_spoke"` — this is not automatic and must be done as part of building the pack, not assumed. Never ask whether to use classic or hub-and-spoke for a new event; classic is retained only on events that already shipped with it before 1 Aug 2026 and haven't since been migrated — migrating a `classic` event to hub-and-spoke requires explicit instruction. As of 6 Oct 2026 (verified against `sportingEvents.packFormat` directly, not assumed): still `classic` — Belgian GP, Hungarian GP, BMW PGA. Already migrated to `hub_and_spoke` — Wimbledon, US Open, Italian GP. This list drifts as migrations happen — query `sportingEvents.packFormat` directly rather than trusting this list, per the DB-is-master-source rule above. **Concretely: the moment hub-and-spoke content (spokes, `SPOKES_BY_EVENT` entry, etc.) is built for a new event, flip `packFormat` to `"hub_and_spoke"` in the same session** — don't build a full hub-and-spoke pack against an event still sitting on the `classic` default and leave the flip for later; `app/event-pack/[slug]/page.tsx` branches purely on `packFormat` to decide whether to render `HubPage.tsx` at all, so a pack with real hub-and-spoke content but `packFormat: "classic"` renders nothing (404s) even once fully built. Caught live 4 Sep 2026: Abu Dhabi GP 2026 had all 26 experiences, 12 spokes, and pricing fully built and published, but `packFormat` was still `"classic"` from the original event-creation, causing `/event-pack/abu-dhabi-grand-prix` to 404.

**Purchase flow (Paddle):** Paddle → `transaction.completed` webhook → purchases row + Supabase user → `/welcome` magic link → `/auth/confirm` → pack view.

**Purchase flow (Dodo):** Dodo checkout session created server-side → overlay opens client-side → `payment.succeeded` webhook → purchases row + Supabase user → redirect to `return_url` (pack view).

**Payment provider switch:** `NEXT_PUBLIC_PAYMENT_PROVIDER=dodo|paddle` — single env var controls which checkout renders on event pack pages and Pro page. Both integrations coexist in codebase. Dodo is current default; flip to paddle if Paddle KYB clears.

**Dodo checkout:** `app/api/checkout/dodo/route.ts` creates session server-side. Pass `customer: { email }` (no `name` — Dodo rejects empty string as fraud signal). Client opens overlay via `DodoPayments.Checkout.open({ checkoutUrl })`. SDK: `dodopayments@2.36.0` (server) + `dodopayments-checkout@1.9.4` (client).

**Dodo environments:** `NEXT_PUBLIC_DODO_MODE=test_mode|live_mode`. Test mode product IDs are separate from live — both sets in `.env.local` (live commented out). Webhook secret differs between test and live.

---

## Pro Subscription
`pro_subscriptions` table. Check via `hasProSubscription(email)` (boolean) or `getProDetails(email)` (returns `{ isPro, isAnnual, currentPeriodEnd }`) in `lib/pro.ts`. Use `getProDetails` on event pack pages — it returns billing cycle in one query. Gates: experience reads (3 free / unlimited Pro), PackView HowToBook, Trip Board (1 board free / unlimited Pro + Move to).

**Pricing (1 Aug 2026):** Dodo (current default provider) is `US$6/mo`, `US$59/yr` (`app/pro/page.tsx`'s `DodoProCheckout` block) — these are the real, confirmed Dodo product prices, not display-only figures. Paddle's block stays `£9.99/mo`, `£83.88/yr` — GBP, deliberately untouched, since Paddle is dormant (blocked on bank/KYB). `pro_subscriptions` has no `currency` column — Pro's billing currency exists only as these hardcoded display strings plus whichever currency the Dodo/Paddle price IDs are actually configured in on each provider's dashboard.

**Annual vs Monthly (27 Jun 2026):**
- Annual Pro: free access to all event packs while `currentPeriodEnd > now` — no purchase needed. Pack page gate: `hasPurchased OR freeEvent OR isAnnualProActive`.
- Monthly Pro: unlimited reads, trip boards, PDF downloads, ask curator, concierge picks — but must buy each event pack individually.
- Gift codes: annual-only (`billingCycle = "annual"` check in `/api/gift-codes/generate/route.ts`).
- New pack notifications (fire from `curator/events/actions.ts` when event is reactivated): annual gets "in your library" email; monthly gets "buy it or upgrade" dual-CTA email.
- **Newsletter announcement — 2 days after activation:** `/api/cron/newsletter-new-pack-announcement` (daily cron) emails every row in `newsletter_subscribers` once `activatedAt` is ≥2 days old and `newsletterAnnouncedAt` is still null. Subject: `New Event Pack: [name] — the full guide is live`. Active Pro subscribers are excluded from this send (case-insensitive email match against `pro_subscriptions` where `currentPeriodEnd > now`) so a subscriber who is both Pro and newsletter-subscribed doesn't get the pack announced twice. Fixed 12 Jul 2026 after this exact duplicate was caught live on Hungarian GP's activation.

**Upgrade nudges live across the site:**
- Homepage Annual Pro strip (above footer)
- Event pack landing one-liner below checkout — "Or get this + every future pack with Annual Pro"
- PackView monthly→annual upgrade banner (`isPro && !isAnnual`)
- Profile: "Included with Annual Pro" section shows all live packs (excludes already-purchased ones)
- New pack notification emails: subject `New Event Pack: [name] — it's in your library` (annual) / `— buy it or upgrade` (monthly)

**Archetype quiz:** 12 questions → pilgrim | first_pilgrim | connoisseur | immersionist. Stored in `user_profiles.archetype`. Quiz at `/pro/onboarding?retake=true`.

**Paddle customer portal:** `app/profile/actions.ts` → `openPaddlePortal(paddleCustomerId)` — POST to portal-sessions API, redirect to hosted URL. Tokens expire; generate fresh each time.

---

## Trip Board
`trip_boards` + `saved_items.tripBoardId`. Default board auto-created + orphans backfilled via `getOrCreateDefaultBoard(userId)`. Active board via `?board=<id>`. Share URL includes `?board=<id>`. Clear board scoped to active board only. Card uses `overflow-visible` so Move-to dropdown isn't clipped; notes section uses `overflow-hidden rounded-b-xl`.

**Empty board state:** queries `sporting_events` for upcoming events (`endDate >= today`) and renders them dynamically — no hardcoded event slugs. Add new events to the DB and they appear automatically.

**Share board:** `ShareButton.tsx` uses the native Web Share API (`navigator.share`) where available — opens the real OS share sheet (WhatsApp/Instagram/Messages/etc.) with a title/text + the share URL. Falls back to clipboard-copy on desktop browsers without Web Share support, then a `window.prompt` last resort if `navigator.clipboard` is also unavailable (e.g. a non-secure-context origin). `navigator.share`/`navigator.clipboard` both require a secure context (HTTPS or `localhost`) — testing on a real device over a plain `http://<lan-ip>` URL will never show the share sheet; use an HTTPS tunnel (ngrok etc.) or a Vercel preview deploy instead.

---

## Season Planner
`/planner` → `/planner/results` (Screen 2, shortlist) → `/planner/results/compare` (Screen 3). Real cost data from `planner_flight_cost` / `planner_hotel_tier_cost` / `planner_ticket_tier_cost` / `planner_destination_bands`, assembled by `getPlannerEvents()` (`app/planner/_lib/getPlannerEvents.ts`) — filters events to `packStatus IN (planned, building, built_hidden, live)`. Sort in `rankEvents()` (`app/planner/_lib/mockEvents.ts`): events that fit the stated budget rank before ones that don't; within each group, cheapest (`totalMid`) first — "Best fit" badge = cheapest event that still fits.

**Homepage teaser (`app/_components/PlannerTeaser.tsx`):** gated behind `SHOW_PLANNER_TEASER` env var (must be set in both `.env.local` and Vercel to show; `/planner` itself is always live regardless of this flag). Shows two fixed example events (Italian GP fits a $3,500 F1 budget from Paris, Singapore GP doesn't) — this is a deliberate, permanent hardcoded demo, not a "pick any current event" widget, and must keep showing these two specific events regardless of any future `packStatus`/`isHidden` change to either. For this reason it does **not** use `getPlannerEvents()` — it has its own dedicated `getTeaserEvents()` (`app/planner/_lib/getTeaserEvents.ts`) that looks up events directly by slug with zero status filtering. If the teaser goes blank, check the hardcoded slugs in `PlannerTeaser.tsx` against the real `sporting_events.slug` values first (wrong slug — not a missing-data issue — silently broke this on 4 Aug 2026: `singapore-gp-2026` doesn't exist, the real slug is `singapore-grand-prix`).

**Rate Guide + Favourites (event packs, hub-and-spoke format only):** `RateGuideButton.tsx` (1-5 stars, writes to `event_pack_feedback` via `rateEventPack`/`getMyEventPackRating` in `event-pack/[slug]/actions.ts` — same table the post-trip email flow uses, upsert on `email`+`sportingEventId`, never fires the curator notification email that the post-trip comment route sends) and `FavouriteToggle.tsx` (whole-pack save, `saved_event_packs` table, `saveEventPack`/`unsaveEventPack`/`isEventPackSaved`) both sit next to `ShareGuideButton.tsx` on `HubPage.tsx`, gated to signed-in users only. Profile page's "Favourites" section (`RemoveFavouriteButton.tsx`) uses a click-again-to-confirm delete (3s window), same pattern as Trip Board's `ClearBoardButton.tsx`.

---

## Post-trip Feedback
`event_pack_feedback` table — `(email, sportingEventId)` unique. `rating` (1–5), `comment`, `displayConsent`. Populated via in-email star link → `/api/pack-feedback` → `/pack-feedback/thanks`. Single curator notification email fires from `/api/pack-feedback/comment` (always — sub-4 ratings auto-fire silently from thanks page). Future: display consented testimonials on pack landing pages (Operations #18).

`sporting_event_experiences` join table — links experiences to events with `packRank` (integer, nullable). Top-10 ranked experiences shown in My Travels post-event prompt (`/my-travels?event=<id>`). Ranks set via SQL; curator UI deferred (Operations #20). Backfilled from `experiences.sportingEventId` — that FK kept for compatibility.

**Travel log limitation:** `travel_logs` unique on `(userId, experienceId)` — returning pilgrims can't re-rate same experience for a new event edition. Fix before Wimbledon 2027: add `sportingEventId` to unique constraint (Operations #19).

## My Travels Log
`travel_logs` table — `(userId, experienceId)` unique. `visitedAt` (date), `rating` (1–5), `moodTags` (text[], max 3). `logVisit` returns saved entry for optimistic UI. Public avg rating shown on experience pages when `ratingCount >= 3`. "You've been here" badge takes priority over archetype badge.

---

## Email — magic links via Resend API
Sign-in page POSTs to `/api/auth/magic-link` → generates link via Supabase admin → sends via Resend API.
**Do not use `supabase.auth.signInWithOtp()` on the client** — Supabase free tier SMTP is rate-limited and unreliable.
`RESEND_API_KEY` must be set in env. Sends from `hello@experiences-curated.com`.

For scripts/admin use (generating links without triggering email):
```js
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
supabase.auth.admin.generateLink({
  type: 'magiclink', email: 'user@example.com',
  options: { redirectTo: 'http://localhost:3000/auth/confirm?next=/' }
}).then(({ data }) => console.log(data.properties.action_link));
```

**All outreach/transactional email HTML must use the dark-canvas + fluorescent-green brand palette** (per Design System below), not plain white/dark-grey styling. Standard template, confirmed working in `app/api/cron/newsletter-new-pack-announcement/route.ts`:
```html
<div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:40px 24px;background:#0A0A0A">
  <p style="font-size:10px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;color:#AAFF00;margin-bottom:28px">Experiences | Curated</p>
  <p style="font-size:14px;color:#A3A3A3;line-height:1.6">Body copy here.</p>
  <a href="..." style="display:inline-block;padding:10px 20px;background:#AAFF00;color:#000;font-size:13px;font-weight:900;text-decoration:none;border-radius:2px">CTA text →</a>
  <p style="font-size:14px;color:#ffffff;font-weight:900">Sign-off / heading text</p>
  <p style="font-size:11px;color:#6A6A6A">Fine print / footer.</p>
</div>
```
**Standing rule (17 Jul 2026):** never send a new outreach email without first sending a test copy to the founder's own inbox for a visual check, and never send to any real recipient list without the founder's explicit approval of that exact draft + that exact recipient list — approval never carries over from a previously-approved, different send.

---

## Security
- `/curator/*` protected in `middleware.ts` — unauthenticated users redirected to `/sign-in?next=...`
- `/api/upload/presign` requires authenticated Supabase session — returns 401 otherwise
- HTTP security headers set in `next.config.ts` — X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy
- GDPR account deletion: `deleteAccount()` server action in `app/profile/actions.ts` — deletes all user artefacts in FK-safe order (saved_items → trip_boards → travel_logs → community_flags → taste_profiles → user_profiles → pro_subscriptions → public.users → auth.deleteUser), then anonymises purchases by email (`[deleted]` + NULL customer ID). Purchases matched by email not userId — covers users who bought without ever signing in.
- Dodo webhook creates `public.users` row on purchase — ensures all buyers are counted as users and included in GDPR deletion flow.
- `npm run build` must pass clean before every deploy — last confirmed 17 Jun 2026
- **Hero images — 3 options required:** Always present 3 CC-licensed image options before seeding. Never present fewer. Download to `Images/` folder with descriptive filename before running seed script. Always verify a hotel/venue's current trading name before writing — venues rebrand.
- **`PACK_PRICING` is the single, provider-aware source of truth** for both Dodo and Paddle pricing — never add a second per-event pricing table. When wiring a new event, grep for every `Record<string,` per-event object in both `PackView.tsx` and `page.tsx`, not just the 5 named above, since a silent duplicate will fall back to another event's product ID undetected. See `feedback_duplicate_config_tables.md` memory for the incident this rule came from.
- **Homepage carousel:** 2-slide rotating HeroCarousel (`app/_components/HeroCarousel.tsx`). Featured events controlled via `/curator/events` (radio Slot 1/2 + Deactivate checkbox). `homepage_slot` + `is_hidden` columns on `sporting_events`. Deactivated events hidden from carousel and calendar section.
- **Pre-trip brief cron window:** fires ≤10 days before event `startDate` (widened from 7, 29 Sep 2026 — buyer-facing 5-day reminder cron does an exact-day match with no retry, so late activation right at the 5-day mark silently dropped buyers on Bahrain GP; wider window gives more buffer to activate before that cutoff).
- **Free event access:** Controlled via `FREE_EVENT_SLUGS` env var (comma-separated slugs, `slug:YYYY-MM-DD` for a dated cutoff or bare slug for indefinite) in Vercel. Add a slug = free; empty = paid. No code change needed.
- **Ticket Intelligence seating primers:** plain-text (no card/border) closed-by-default `<details>` blocks below each quiz's submit button, built 18 Nov 2026 to give these pages crawlable SEO substance (the quiz itself has none) without exposing paid personalization. Placed below the button, not above the quiz, so the page's initial viewport is unchanged. F1: `app/ticket-intelligence/[slug]/_components/SeatingPrimer.tsx`, data-driven from `circuit_seating_profile` rows (seat-type mix + dominant action tags), never a specific seat name/rationale/price. Tennis: `app/ticket-intelligence/tennis/[slug]/_components/SeatingPrimer.tsx`, deliberately shallower (tournament-level court count + reserved/unreserved mention only, never a court name or category count/label) since `TeaserResult.tsx` blurs exactly that level of detail behind the $10 paywall — a court-by-court version would cannibalize the paid answer. No env-var kill switch on either — founder direction, 18 Nov 2026: both stay on permanently.
- **Trip Intelligence SEO primers:** same closed-accordion pattern below the quiz's submit button, built 18 Nov 2026 — `app/trip-intelligence/formula-1/_components/TripIntelligencePrimer.tsx` and the tennis equivalent at `app/trip-intelligence/tennis/_components/TripIntelligencePrimer.tsx`. Unlike Ticket Intelligence, Trip Intelligence is entirely free (no paywall), so these are genuinely substantial static copy, not a thin per-event template — nothing commercially sensitive to withhold. No env-var kill switch on either, same founder direction as the Ticket Intelligence primers. `/trip-intelligence/formula-1` and `/trip-intelligence/tennis` were also added to the sitemap (`app/sitemap.ts`) the same day — their `/results` sub-pages are deliberately excluded and set `robots: { index: false }` directly, since each is personalized per visitor's answers and not a stable page for any search query.
- **Algolia search:** `searchableAttributes` explicitly set in sync-algolia.mjs — includes `sport`, `neighborhood`. `sportingEventId` registered as facet — required for `freeEventIds` filter in SearchUI. After any neighborhood/sport DB update on a published experience, run sync-algolia.mjs.
- **Search respects event activation state via `eventIsHidden` facet.** Publishing an experience does not make it publicly searchable if its parent sporting event is still `isHidden: true` — sync-algolia.mjs sets `eventIsHidden` on each record, and SearchUI's `<Configure>` always applies `filters="eventIsHidden:false"`. This is a query-time filter, not an index-membership gate — hidden-event experiences stay indexed, just excluded from results until activated. `saveHomepageSlots` (`app/curator/events/actions.ts`) auto-syncs this facet when `isHidden` changes — no need to manually rerun sync-algolia.mjs after activating an event.
- **`eventName` is a searchable attribute** (the sporting event's full name) so typing an event's name reliably surfaces all of its experiences, rather than depending on `destinationName` happening to contain the same word.
- **Booking.com affiliate links:** `experiences.bookingLinks` is jsonb, `Array<{ platform, label, url }>` — always set a distinct `label` (hotel name) per entry, since `platform` alone collides when one experience lists multiple hotels on the same platform. Update via a throwaway script matching by title. **The public experience page caches for 1 hour with no revalidation tag** — a direct DB write won't show up until the cache expires or you re-click Publish on that row in `/curator/review` (calls `revalidatePath`). Full detail in memory `feedback_booking_com_affiliate_links.md`.

---

## Image Uploads
`ImageUploader`: JPEG/PNG/WebP/AVIF ≤15MB → GET `/api/upload/presign` (requires auth session) → PUT to R2.
R2 keys: `experiences/hero/<name>.jpg` · `sporting-events/hero/<name>.jpg`

---

## SPEC Quality
`spec_score_specificity` · `spec_score_provenance` · `spec_score_exceptionalism` · `spec_score_currency`
Body 500–1500 words · `why_its_special` 200–300 words.
