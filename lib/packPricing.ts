import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { sportingEvents } from "@/schema/database";

// Single source of truth for every event pack's real Dodo/Paddle price IDs
// and early-bird cutoff, keyed by event slug. Previously duplicated across
// 3 files (this table, the hub-and-spoke pack's own copy, and app/page.tsx's
// HOMEPAGE_PRICE_BY_EVENT) — collapsed into one here 28 Aug 2026 as part of
// the curator-driven pack pricing design (see memory
// project_curator_driven_pack_pricing_design.md). The hub-and-spoke pack's
// packPricing.ts now delegates to getPackPricing() below instead of keeping
// its own copy of this table.
//
// Display prices (earlyBirdDisplay/standardDisplay) are NOT in this table —
// they live on sportingEvents.earlyBirdDisplay/standardDisplay, curator-
// editable via /curator/price, since a founder repricing in the Dodo
// dashboard was going stale here with no warning (incident 13 Jul 2026,
// Italian GP/BMW PGA). earlyBirdCutoff deliberately stays here (env-var-
// driven, not curator-editable) — it gates which real Dodo product ID gets
// charged at checkout, not just which string displays, so the founder chose
// to keep it change-controlled via Vercel env vars rather than a curator UI.
// currency is read from sportingEvents.packCurrency by callers — this table
// never holds currency, so there's exactly one place it can be wrong.
export const PACK_PRICING_CONFIG: Record<string, {
  earlyBirdPriceId: string;
  standardPriceId: string;
  earlyBirdCutoff: string;
}> = {
  "wimbledon": {
    earlyBirdPriceId:
      process.env.NEXT_PUBLIC_PAYMENT_PROVIDER === "dodo"
        ? process.env.NEXT_PUBLIC_DODO_PRICE_ID_WIMBLEDON_EARLY_BIRD ?? ""
        : process.env.NEXT_PUBLIC_PADDLE_PRICE_ID_EARLY_BIRD ?? "",
    standardPriceId:
      process.env.NEXT_PUBLIC_PAYMENT_PROVIDER === "dodo"
        ? process.env.NEXT_PUBLIC_DODO_PRICE_ID_WIMBLEDON_STANDARD ?? ""
        : process.env.NEXT_PUBLIC_PADDLE_PRICE_ID_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_WIMBLEDON_EARLY_BIRD_CUTOFF ?? "2027-06-27",
  },
  // Kept under both the dated slug and the evergreen "us-open" slug — DB
  // rename not done yet (Deploy A/B hard gate, see migrate-from-classic-to-
  // hub-spoke skill §1). Both keys must resolve correctly in the window
  // between this deploy landing and the DB rename running.
  "us-open-2026": {
    earlyBirdPriceId:
      process.env.NEXT_PUBLIC_PAYMENT_PROVIDER === "dodo"
        ? process.env.NEXT_PUBLIC_DODO_PRICE_ID_US_OPEN_EARLY_BIRD ?? ""
        : process.env.NEXT_PUBLIC_PADDLE_PRICE_ID_US_OPEN_EARLY_BIRD ?? "",
    standardPriceId:
      process.env.NEXT_PUBLIC_PAYMENT_PROVIDER === "dodo"
        ? process.env.NEXT_PUBLIC_DODO_PRICE_ID_US_OPEN_STANDARD ?? ""
        : process.env.NEXT_PUBLIC_PADDLE_PRICE_ID_US_OPEN_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_US_OPEN_EARLY_BIRD_CUTOFF ?? "2026-08-01",
  },
  "us-open": {
    earlyBirdPriceId:
      process.env.NEXT_PUBLIC_PAYMENT_PROVIDER === "dodo"
        ? process.env.NEXT_PUBLIC_DODO_PRICE_ID_US_OPEN_EARLY_BIRD ?? ""
        : process.env.NEXT_PUBLIC_PADDLE_PRICE_ID_US_OPEN_EARLY_BIRD ?? "",
    standardPriceId:
      process.env.NEXT_PUBLIC_PAYMENT_PROVIDER === "dodo"
        ? process.env.NEXT_PUBLIC_DODO_PRICE_ID_US_OPEN_STANDARD ?? ""
        : process.env.NEXT_PUBLIC_PADDLE_PRICE_ID_US_OPEN_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_US_OPEN_EARLY_BIRD_CUTOFF ?? "2026-08-01",
  },
  "india-in-england-cricket-2026": {
    earlyBirdPriceId:
      process.env.NEXT_PUBLIC_PAYMENT_PROVIDER === "dodo"
        ? process.env.NEXT_PUBLIC_DODO_PRICE_ID_CRICKET_EARLY_BIRD ?? ""
        : process.env.NEXT_PUBLIC_PADDLE_PRICE_ID_CRICKET_EARLY_BIRD ?? "",
    standardPriceId:
      process.env.NEXT_PUBLIC_PAYMENT_PROVIDER === "dodo"
        ? process.env.NEXT_PUBLIC_DODO_PRICE_ID_CRICKET_STANDARD ?? ""
        : process.env.NEXT_PUBLIC_PADDLE_PRICE_ID_CRICKET_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_CRICKET_EARLY_BIRD_CUTOFF ?? "2026-06-15",
  },
  "belgian-grand-prix": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_BELGIAN_GP_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_BELGIAN_GP_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_BELGIAN_GP_EARLY_BIRD_CUTOFF ?? "2026-07-10",
  },
  // Renamed from "hungarian-gp-2026" during the classic->hub-and-spoke
  // evergreen-slug migration (migrate-from-classic-to-hub-spoke skill) — env
  // var names kept as-is (internal constants, not the public slug).
  "hungarian-grand-prix": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_HUNGARIAN_GP_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_HUNGARIAN_GP_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_HUNGARIAN_GP_EARLY_BIRD_CUTOFF ?? "2026-07-17",
  },
  "open-championship-2026": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_OPEN_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_OPEN_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_OPEN_EARLY_BIRD_CUTOFF ?? "2026-07-06",
  },
  // Renamed from "italian-gp-2026" during the classic->hub-and-spoke evergreen-
  // slug migration (migrate-from-classic-to-hub-spoke skill) — env var names
  // kept as-is (internal constants, not the public slug).
  // Placeholder entry — no real Dodo product IDs exist yet for this event
  // as of 17 Oct 2026 (confirmed: no NEXT_PUBLIC_DODO_PRICE_ID_MIAMI_GP_*
  // vars in .env.local). Built during an unattended session per the skill's
  // own pre-flight-checklist fallback (option b): empty price IDs so the
  // CTA block still renders ("Checkout coming soon") rather than silently
  // disappearing, instead of blocking the whole pack build. Flag to the
  // founder: real Dodo IDs + display prices must be set (here AND on
  // /curator/price) before this event can actually accept payment.
  "miami-grand-prix": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_MIAMI_GP_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_MIAMI_GP_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_MIAMI_GP_EARLY_BIRD_CUTOFF ?? "2027-03-30",
  },
  "italian-grand-prix": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_ITALIAN_GP_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_ITALIAN_GP_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_ITALIAN_GP_EARLY_BIRD_CUTOFF ?? "2026-08-25",
  },
  "bmw-pga-championship-2026": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_BMW_PGA_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_BMW_PGA_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_BMW_PGA_EARLY_BIRD_CUTOFF ?? "2026-09-03",
  },
  "australia-in-south-africa-cricket-2026": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_AUS_SA_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_AUS_SA_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_AUS_SA_EARLY_BIRD_CUTOFF ?? "2026-08-09",
  },
  "bahrain-grand-prix": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_BAHRAIN_GP_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_BAHRAIN_GP_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_BAHRAIN_GP_EARLY_BIRD_CUTOFF ?? "2026-09-04",
  },
  // Merged in from the hub-and-spoke pack's own packPricing.ts, 28 Aug 2026
  // — these 5 events previously only existed in that duplicate table.
  "singapore-grand-prix": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_SINGAPORE_GP_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_SINGAPORE_GP_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_SINGAPORE_GP_EARLY_BIRD_CUTOFF ?? "2026-09-01",
  },
  "atp-finals": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_ATP_FINALS_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_ATP_FINALS_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_ATP_FINALS_EARLY_BIRD_CUTOFF ?? "2026-10-18",
  },
  "shanghai-masters": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_SHANGHAI_MASTERS_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_SHANGHAI_MASTERS_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_SHANGHAI_MASTERS_EARLY_BIRD_CUTOFF ?? "2026-09-21",
  },
  "new-zealand-in-australia-cricket-2026-27": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_NZ_AUSTRALIA_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_NZ_AUSTRALIA_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_NZ_AUSTRALIA_EARLY_BIRD_CUTOFF ?? "2026-11-09",
  },
  "australian-open": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_AUSTRALIAN_OPEN_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_AUSTRALIAN_OPEN_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_AUSTRALIAN_OPEN_EARLY_BIRD_CUTOFF ?? "2026-12-01",
  },
  // Placeholder entry, 29 Aug 2026 — Dodo checkout not yet set up for this
  // event (founder explicitly deferred, per hub-and-spoke skill's pre-flight
  // BLOCKER options). Both price IDs resolve to "" until the real env vars
  // are set, which correctly renders "Checkout coming soon" on every CTA
  // (see SpokeShell.tsx's dodoProductId ternary) rather than a broken button.
  "las-vegas-grand-prix": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_LAS_VEGAS_GP_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_LAS_VEGAS_GP_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_LAS_VEGAS_GP_EARLY_BIRD_CUTOFF ?? "2026-11-01",
  },
  // Real Dodo product IDs confirmed by the founder from the live Dodo
  // dashboard, 30 Aug 2026: Early Bird pdt_0NmVZghnvSIFABliiVle5 (US$10),
  // Standard pdt_0NmVZbH7WjaIcvs7FmlaM (US$15) — added to .env.local same
  // session. Display strings/cutoff still need a real /curator/price save
  // (falls back to FALLBACK_DISPLAY / this cutoff default until then).
  "abu-dhabi-grand-prix": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_ABU_DHABI_GP_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_ABU_DHABI_GP_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_ABU_DHABI_GP_EARLY_BIRD_CUTOFF ?? "2026-11-15",
  },
  // Real Dodo product IDs confirmed by the founder from the live Dodo
  // dashboard, 4 Sep 2026: Early Bird pdt_0NmqmvAYTaGqbmuN7SAc3 (US$10),
  // Standard pdt_0Nmqn3c3miUo1oLtPVGCP (US$15) — added to .env.local same
  // session. Cutoff will be set directly by the founder via /curator/price;
  // env-var default below is only the last-resort fallback until then.
  "french-open": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_FRENCH_OPEN_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_FRENCH_OPEN_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_FRENCH_OPEN_EARLY_BIRD_CUTOFF ?? "2027-04-23",
  },
  // Real Dodo product IDs confirmed by the founder from the live Dodo
  // dashboard, 5 Sep 2026: Early Bird pdt_0NmvWqFk01KNyxR9EA52q (US$10),
  // Standard pdt_0NmvWv1JR1eMllbu9AzTv (US$15) — added to .env.local same
  // session. Cutoff confirmed by founder: 2026-09-23 (1 month before the
  // 23-25 Oct 2026 race weekend). Display strings/cutoff still need a real
  // /curator/price save to become curator-editable; env-var default below is
  // the fallback until then.
  "united-states-grand-prix": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_US_GP_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_US_GP_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_US_GP_EARLY_BIRD_CUTOFF ?? "2026-09-23",
  },
  // Real Dodo product IDs confirmed by the founder from the live Dodo
  // dashboard, 6 Sep 2026: Early Bird pdt_0NmzX2QKsw5ODqZmWX4Lp (US$10),
  // Standard pdt_0NmzX6hwdagc0pyRiWfb3 (US$15) — added to .env.local same
  // session. Cutoff confirmed by founder: 2026-09-30. Display strings/cutoff
  // set directly on the sportingEvents row at event-creation time (this is
  // the fallback only).
  "mexico-city-grand-prix": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_MEXICO_CITY_GP_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_MEXICO_CITY_GP_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_MEXICO_CITY_GP_EARLY_BIRD_CUTOFF ?? "2026-09-30",
  },
  "brazilian-grand-prix": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_BRAZILIAN_GP_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_BRAZILIAN_GP_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_BRAZILIAN_GP_EARLY_BIRD_CUTOFF ?? "2026-09-30",
  },
  // Real Dodo product IDs confirmed by the founder from the live Dodo
  // dashboard, 13 Sep 2026: Early Bird pdt_0NnUVxpKwxueKwwzCIDYD (US$10),
  // Standard pdt_0NnUW2JSZzHleqnAHK8OM (US$15). Cutoff confirmed by founder:
  // 2026-10-31.
  "qatar-grand-prix": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_QATAR_GP_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_QATAR_GP_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_QATAR_GP_EARLY_BIRD_CUTOFF ?? "2026-10-31",
  },
  // Real Dodo product IDs confirmed by the founder from the live Dodo
  // dashboard, 20 Sep 2026: Early Bird pdt_0No0geiHrT2nQOb9VQnRt (US$10),
  // Standard pdt_0No0gj1OYhganz16dvZzB (US$15). Cutoff not yet
  // founder-confirmed on /curator/price; env-var default below is the
  // fallback until then.
  "australian-grand-prix": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_AUSTRALIAN_GP_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_AUSTRALIAN_GP_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_AUSTRALIAN_GP_EARLY_BIRD_CUTOFF ?? "2027-03-04",
  },
  // Real Dodo product IDs confirmed by the founder from the live Dodo
  // dashboard, 22 Sep 2026: Early Bird pdt_0No9vNRegxVLgTZsASHlM (US$10),
  // Standard pdt_0No9vS705JqYPL41QBi6Q (US$15) — already in .env.local, but
  // this entry itself was never added to PACK_PRICING_CONFIG during the
  // japanese-grand-prix-2027 -> japanese-grand-prix slug correction (22 Sep
  // 2026), which silently dropped the Dodo checkout from the live pack.
  // Found and fixed 29 Sep 2026. Display strings/cutoff still need a real
  // /curator/price save; env-var default below is the fallback until then.
  "japanese-grand-prix": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_JAPANESE_GP_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_JAPANESE_GP_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_JAPANESE_GP_EARLY_BIRD_CUTOFF ?? "2027-03-09",
  },
  // Real Dodo product IDs confirmed by the founder, 23 Sep 2026 (already in
  // .env.local: Early Bird pdt_0NoELoKBtPy6WDWOYJHSc, Standard
  // pdt_0NoELfPArnarQrSQ0Lq0U) — same bug class as Japanese GP above, this
  // entry was never added to PACK_PRICING_CONFIG, which silently hid the
  // event from /curator/price. Found and fixed 4 Oct 2026.
  "chinese-grand-prix": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_CHINESE_GP_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_CHINESE_GP_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_CHINESE_GP_EARLY_BIRD_CUTOFF ?? "2027-03-16",
  },
  // Real Dodo product IDs already in .env.local (Early Bird
  // pdt_0NoIqmZMfLxfMnwsndWeR, Standard pdt_0NoIqqjRZGzElAH8rGHpU) —
  // display strings/cutoff still need a real /curator/price save; env-var
  // default below is the fallback until then, same pattern as Japanese GP
  // and Chinese GP above.
  "border-gavaskar-trophy-2027": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_BORDER_GAVASKAR_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_BORDER_GAVASKAR_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_BORDER_GAVASKAR_EARLY_BIRD_CUTOFF ?? "2027-01-01",
  },
  // Real Dodo product IDs confirmed by the founder from the live Dodo
  // dashboard, 13 Dec 2026: Early Bird pdt_0Nu0XcNuGsGcNqCGD8MQY (US$10),
  // Standard pdt_0Nu0XgUKU4sUBLqpABdex (US$15) — added to .env.local same
  // session. Cutoff not yet founder-confirmed on /curator/price; env-var
  // default below is the fallback until then.
  "saudi-arabian-grand-prix": {
    earlyBirdPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_SAUDI_GP_EARLY_BIRD ?? "",
    standardPriceId: process.env.NEXT_PUBLIC_DODO_PRICE_ID_SAUDI_GP_STANDARD ?? "",
    earlyBirdCutoff: process.env.NEXT_PUBLIC_SAUDI_GP_EARLY_BIRD_CUTOFF ?? "2027-02-19",
  },
};

// Mini-packs pilot (Bahrain GP / Singapore GP / Shanghai Masters, Sep 2026)
// — Tickets/Hotels/Itinerary sold individually alongside the full pack.
// Deliberately NOT merged into PACK_PRICING_CONFIG above: mini-packs have a
// single fixed price each (no early-bird/standard split, no curator-editable
// display string — see project_curator_driven_pack_pricing_design.md
// decision to keep these hardcoded for the pilot), so reusing that table's
// shape would carry fields that don't apply. Real Dodo product IDs are not
// yet created — every entry resolves to "" until the founder provides them
// and the env vars below are set, same fallback behavior SpokeShell.tsx
// already gives an empty dodoProductId ("Checkout coming soon").
type MiniPackSpokeId = "tickets" | "hotels" | "itinerary";
type MiniPackPricingEntry = { dodoProductId: string; priceDisplay: string; label: string };

// Fixed default Dodo product IDs, shared across every mini-packs event —
// originally created for Bahrain GP, now repurposed as the standing default
// for every event's Tickets/Hotels/Itinerary mini-packs (per
// add-mini-guides-to-existing-event-pack skill §0, 4 Oct 2026). The Dodo
// product itself never determines which event/product a purchase is
// recorded against — the checkout route's metadata does (see that skill's
// §5) — so reusing one fixed set of IDs across every event is safe and
// intentional, not a shortcut. Do not create new per-event Dodo products or
// ask the founder for IDs; use these three verbatim for every new event.
const DEFAULT_MINI_PACK_DODO_IDS: Record<MiniPackSpokeId, string> = {
  tickets: "pdt_0NneYR41yC3mDwB6eyVXd",
  hotels: "pdt_0NneYezQP6reWC5hqzWRm",
  itinerary: "pdt_0NneYlbIvjxPEwPIzikjx",
};

function defaultMiniPackEntries(): Record<MiniPackSpokeId, MiniPackPricingEntry> {
  return {
    tickets: { dodoProductId: DEFAULT_MINI_PACK_DODO_IDS.tickets, priceDisplay: "US$7", label: "Ticket Guide" },
    hotels: { dodoProductId: DEFAULT_MINI_PACK_DODO_IDS.hotels, priceDisplay: "US$5", label: "Where to Stay Guide" },
    itinerary: { dodoProductId: DEFAULT_MINI_PACK_DODO_IDS.itinerary, priceDisplay: "US$5", label: "Itinerary Guide" },
  };
}

export const MINI_PACK_PRICING: Record<string, Record<MiniPackSpokeId, MiniPackPricingEntry>> = {
  "bahrain-grand-prix": defaultMiniPackEntries(),
  "belgian-grand-prix": defaultMiniPackEntries(),
  "chinese-grand-prix": defaultMiniPackEntries(),
  "hungarian-grand-prix": defaultMiniPackEntries(),
  "italian-grand-prix": defaultMiniPackEntries(),
  "japanese-grand-prix": defaultMiniPackEntries(),
  "miami-grand-prix": defaultMiniPackEntries(),
  "singapore-grand-prix": defaultMiniPackEntries(),
  "shanghai-masters": defaultMiniPackEntries(),
  "united-states-grand-prix": defaultMiniPackEntries(),
  "mexico-city-grand-prix": defaultMiniPackEntries(),
  "brazilian-grand-prix": defaultMiniPackEntries(),
  "las-vegas-grand-prix": defaultMiniPackEntries(),
  "qatar-grand-prix": defaultMiniPackEntries(),
  "abu-dhabi-grand-prix": defaultMiniPackEntries(),
  "australian-grand-prix": defaultMiniPackEntries(),
  "saudi-arabian-grand-prix": defaultMiniPackEntries(),
};

export function getMiniPackPricing(slug: string): Record<MiniPackSpokeId, MiniPackPricingEntry> | null {
  return MINI_PACK_PRICING[slug] ?? null;
}

// Last-resort fallback if a slug is in PACK_PRICING_CONFIG but its
// sporting_events row hasn't been backfilled with real display strings yet
// (should only happen for a brand-new event pack before its first
// /curator/price save). Never silently used for an existing, priced event.
const FALLBACK_DISPLAY = { earlyBird: "US$10", standard: "US$15" };

export async function getPackPricing(slug: string) {
  const config = PACK_PRICING_CONFIG[slug];
  if (!config) return null;

  const [event] = await db
    .select({
      earlyBirdDisplay: sportingEvents.earlyBirdDisplay,
      standardDisplay: sportingEvents.standardDisplay,
      earlyBirdCutoff: sportingEvents.earlyBirdCutoff,
    })
    .from(sportingEvents)
    .where(eq(sportingEvents.slug, slug))
    .limit(1);

  const earlyBirdDisplay = event?.earlyBirdDisplay ?? FALLBACK_DISPLAY.earlyBird;
  const standardDisplay = event?.standardDisplay ?? FALLBACK_DISPLAY.standard;
  // DB value (curator-set via /curator/price) wins if present; otherwise
  // falls back to PACK_PRICING_CONFIG's env-var-driven value — resolved live
  // from process.env every call, never a copied/hardcoded date (see memory
  // project_curator_driven_pack_pricing_design.md — no backfill was done on
  // purpose, this fallback chain is the only source until a curator saves).
  const earlyBirdCutoff = event?.earlyBirdCutoff ?? config.earlyBirdCutoff;
  const isEarlyBird = new Date() < new Date(earlyBirdCutoff);

  return {
    ...config,
    earlyBirdDisplay,
    standardDisplay,
    earlyBirdCutoff,
    isEarlyBird,
    priceDisplay: isEarlyBird ? earlyBirdDisplay : standardDisplay,
    dodoProductId: isEarlyBird ? config.earlyBirdPriceId : config.standardPriceId,
  };
}
