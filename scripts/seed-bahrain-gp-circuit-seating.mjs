import { config } from "dotenv";
config({ path: ".env.local" });

import postgres from "postgres";

// Note: DIRECT_URL times out from this machine (see feedback_db_migration.md)
// — use DATABASE_URL (transaction pooler, port 6543) instead.
const sql = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });

// circuit_seating_profile seed for Bahrain International Circuit, Sakhir
// (Bahrain GP 2027) — built for the Ticket Intelligence app ($10 standalone,
// "which seat fits your preferences" decision tool). Researched 1 Dec 2026,
// via ticket-intelligence-researcher skill.
//
// This event was rolled over the same session from its 2026 Malaysia-
// relocated edition back to its original Bahrain/Sakhir venue
// (rollover-event-into-next-year skill) — no prior circuit_seating_profile
// data existed for either edition, so this is a clean, fresh build, not a
// migration of old seats.
//
// Full inventory: 5 grandstands, 2 hospitality products. NO festival_lawn/
// General Admission seat — explicitly confirmed NOT available at this
// circuit for 2027 ("General Admission (GA) tickets are not available at
// the circuit" — bahraingp.com's own grandstand map page). This is a real
// negative finding, not a sourcing gap.
//
// SOURCING — primary official channel is bahraingp.com (the real BIC
// promoter site; note the unofficial look-alike domain "bahrain.gp", used
// here ONLY as a secondary cross-check on price/corner descriptions, never
// as the primary source of record for either). F1's own official ticketing
// store (ticketing.formula1.com/tickets/en/bahrain/general-admission-f1-
// sakhir) independently corroborated the exact Main Grandstand price
// (BHD165.750), which is strong confirmation bahraingp.com's figures are
// real and currently on sale (not stale/placeholder). Hospitality sourced
// from live, real checkout pages on f1experiences.com (founder-confirmed
// via screenshot, 1 Dec 2026: Champions Club | Beyon $3,519.00, Paddock
// Club $7,920.00).
//
// All 5 grandstands are HIGH confidence — every one is explicitly, directly
// stated as "covered" and "reserved seat (covered)" on bahraingp.com's own
// per-stand pages, corroborated by independent third-party grandstand
// guides (grandprixgrandtours.com, ticket-compare.com, Hertz racing-gold)
// for corner/view detail.
//
// FOLDING DECISION (founder-equivalent standard practice, consistent with
// every prior event built through this skill): "Paddock Club™ | Club
// Suite", "Paddock Club™ | Audi Revolut F1® Team Club Suite", and
// "Paddock Club™ | TGR Haas F1® Team Club Suite" are the same physical
// Paddock Club product with team-branded add-ons — folded into one
// "Paddock Club" seat, anchored on the plain Club Suite's real confirmed
// price ($7,920.00).
//
// EXCLUDED, explicit founder instruction 1 Dec 2026: "Legend | Club Suite"
// ($11,770.00 for a structurally different "One-Day Assigned Paddock Pass
// | Sunday" product) — not folded into Paddock Club, not seeded as its own
// row. "Starter | Victory" and "Hero" (F1 Experiences grandstand+extras
// packages bundling Victory/Main/Turn 1 grandstand tickets with pit lane
// walks etc.) are not separate seats — they ride on the same physical
// grandstand seats already seeded below.
//
// §6 prestige-tiebreaker check: Paddock Club and Champions Club both sit
// in tier4 with similar hospitality actionTags — per the skill's standing
// rule (17 Oct 2026, Spanish GP build), Paddock Club ALWAYS wins the tier4
// tiebreaker on every circuit, no exceptions, regardless of relative
// sourcing confidence. Checked PRESTIGE_SEAT_NAMES/STAR_OVERRIDE_BY_SEAT_NAME
// for a "Paddock Club" name collision before this seed — one already exists
// (added for an earlier event), so no further edit needed there; this
// event's own Paddock Club correctly inherits that existing global
// 5-star/tiebreaker entry since it shares the same seat name.
//
// linkedExperienceId: all null. Zero Bahrain-specific experiences exist yet
// — the event's prior 16 experiences were wholesale Malaysia/Sepang content,
// unlinked this same session (rollover skill §3). A real Bahrain experience
// list is a separate, later task via experience-researcher.

const EVENT_ID = "07e23597-720b-41e1-b8ff-419e004307ee"; // Bahrain GP 2027

const tierRows = await sql`
  SELECT id, tier FROM planner_ticket_tier_cost WHERE sporting_event_id = ${EVENT_ID} AND edition_year = 2027
`;
const tierIdByKey = Object.fromEntries(tierRows.map((r) => [r.tier, r.id]));
for (const t of ["tier1", "tier2", "tier3", "tier4"]) {
  if (!tierIdByKey[t]) throw new Error(`Missing expected ${t} row for event ${EVENT_ID} (edition_year 2027) — aborting.`);
}

const SEATS = [
  // ─── tier1 ($158-169 seeded) ─────────────────────────────────────────
  {
    seatName: "Victory Grandstand",
    seatType: "grandstand",
    zoneLabel: "Final two turns before the finish line — view of the race winner crossing the line",
    actionTags: ["podium_atmosphere", "technical_corner"],
    covered: true,
    minAge: null,
    singleDayAvailable: false,
    reservedSeating: true,
    sourceNote:
      "HIGH confidence — matches existing tier1 seeded range directly (BHD59.50 ≈ $158 USD, converted at the pegged ~1 BHD = 2.65 USD rate). Explicitly covered and reserved per bahraingp.com's own per-stand page ('This grandstand is covered', 'RESERVED SEAT (COVERED)'). View: 'Watch as the cars race down the final straight, descending the hill toward the last corner... the prime spot to witness the winner navigate the final turn.' Confirmed 3-day-only (bahraingp.com FAQ: 'We currently only offer standard three-day adult tickets'). Sources: bahraingp.com/blog/events/f1-2027/ (primary, official), bahrain.gp map page (secondary cross-check, unofficial domain — view description only) (1 Dec 2026).",
    ticketTierId: tierIdByKey.tier1,
  },
  {
    seatName: "University Grandstand",
    seatType: "grandstand",
    zoneLabel: "Turns 2 and 3, and the straight heading into Turn 4 — second DRS zone",
    actionTags: ["technical_corner", "overtaking"],
    covered: true,
    minAge: null,
    singleDayAvailable: false,
    reservedSeating: true,
    sourceNote:
      "HIGH confidence — matches existing tier1 seeded range directly (BHD63.75 ≈ $169 USD). Explicitly covered and reserved per bahraingp.com. View: 'located in the second DRS zone and overlooks turn 4... race up the hill towards the upper section of the track.' Made up of three physical sub-stands (University 1/2/3) sold as one product — folded per standard practice, consistent with every other circuit built through this skill. Confirmed 3-day-only. Sources: bahraingp.com/blog/events/f1-2027/ (primary, official), independent grandstand guides corroborating the 3-sub-stand structure (1 Dec 2026).",
    ticketTierId: tierIdByKey.tier1,
  },
  // ─── tier2 ($293-315 seeded) ─────────────────────────────────────────
  {
    seatName: "Beyon Grandstand",
    seatType: "grandstand",
    zoneLabel: "Inner section between Turns 7 and 10, including the hairpin at Turn 10 before the back straight",
    actionTags: ["technical_corner", "overtaking"],
    covered: true,
    minAge: null,
    singleDayAvailable: false,
    reservedSeating: true,
    sourceNote:
      "HIGH confidence — matches existing tier2 seeded range directly (BHD110.50 ≈ $293 USD). Formerly named Batelco Grandstand (bahraingp.com itself notes '(before known as Batelco Grandstand)') — same physical stand, renamed, not a separate product. Explicitly covered and reserved. View: 'provides very good views of the section between Turn 7 and 10... the challenging hairpin at turn ten before accelerating up the back straight.' Confirmed 3-day-only. Sources: bahraingp.com/blog/events/f1-2027/ (primary, official) (1 Dec 2026).",
    ticketTierId: tierIdByKey.tier2,
  },
  {
    seatName: "Turn One Grandstand",
    seatType: "grandstand",
    zoneLabel: "Turn 1 (the 'Michael Schumacher' corner), with views up the main straight and the pit lane exit",
    actionTags: ["overtaking", "technical_corner", "high_speed"],
    covered: true,
    minAge: null,
    singleDayAvailable: false,
    reservedSeating: true,
    sourceNote:
      "HIGH confidence — matches existing tier2 seeded range directly (BHD119.00 ≈ $315 USD). F1's own official ticketing store independently lists this stand ('Turn 1' image caption) alongside the Main Grandstand listing, corroborating it as a real, currently-sold product. Explicitly covered and reserved. View: 'provides a sweeping view of some of the most thrilling moments on the track... ensures views of the main overtaking place.' Confirmed 3-day-only. Sources: bahraingp.com/blog/events/f1-2027/ (primary, official), ticketing.formula1.com/tickets/en/bahrain/general-admission-f1-sakhir (secondary, official) (1 Dec 2026).",
    ticketTierId: tierIdByKey.tier2,
  },
  // ─── tier3 ($439 seeded) ─────────────────────────────────────────────
  {
    seatName: "Main Grandstand",
    seatType: "grandstand",
    zoneLabel: "Main straight, directly opposite the pit lane and team garages — start, finish, and podium",
    actionTags: ["start_grid", "pit_lane", "podium_atmosphere"],
    covered: true,
    minAge: null,
    singleDayAvailable: false,
    reservedSeating: true,
    sourceNote:
      "HIGH confidence — the single most strongly corroborated seat in this inventory. BHD165.750 price confirmed identically on BOTH bahraingp.com (official promoter) and ticketing.formula1.com's own official ticket store (F1's global channel) — an exact cross-source price match, not just a directionally similar figure. Explicitly covered and reserved. View: 'situated along the inside of the main straight' / 'The Main Straight', opposite pit lane and garages. Confirmed 3-day-only. Sources: bahraingp.com/blog/events/f1-2027/ (primary, official), ticketing.formula1.com/tickets/en/bahrain/general-admission-f1-sakhir (primary, official — independent exact price match) (1 Dec 2026).",
    ticketTierId: tierIdByKey.tier3,
  },
  // ─── tier4 ($3,519-7,920 seeded) ─────────────────────────────────────
  {
    seatName: "Champions Club",
    seatType: "hospitality",
    zoneLabel: "Beyon Grandstand location (inner section, Turns 7-10), with dedicated Champions Club hospitality lounge access",
    actionTags: ["technical_corner", "overtaking", "podium_atmosphere"],
    covered: true,
    minAge: null,
    singleDayAvailable: false,
    reservedSeating: true,
    sourceNote:
      "HIGH confidence — real, live, on-sale checkout price confirmed directly by the founder via screenshot (f1experiences.com/2027-bahrain-grand-prix/champions-club-beyon, $3,519.00 subtotal, real ADD TO CART flow, not a waitlist/deposit page). Product name 'Champions Club | Beyon' — physically located at the Beyon Grandstand, with added hospitality (grid walk, trophy photo, F1 Insider appearances, guided Paddock tour) per f1experiences.com package inclusions list. 'Covered Seat' per the page's own 'What's Included?' list. Fri-Sun package (3-day equivalent). Source: f1experiences.com (founder screenshot, 1 Dec 2026).",
    ticketTierId: tierIdByKey.tier4,
  },
  {
    seatName: "Paddock Club",
    seatType: "hospitality",
    zoneLabel: "Paddock building, trackside — generic Paddock Club hospitality location, no specific corner view stated",
    actionTags: ["pit_lane", "podium_atmosphere"],
    covered: true,
    minAge: null,
    singleDayAvailable: false,
    reservedSeating: true,
    sourceNote:
      "HIGH confidence — real, live, on-sale checkout price confirmed directly by the founder via screenshot (f1experiences.com/2027-bahrain-grand-prix/paddock-club-3-days-club-suite, $7,920.00 subtotal, real ADD TO CART flow). Folds 3 f1experiences.com-listed team/suite variants selling the identical physical product with different branding: 'Paddock Club™ | F1 Experiences Club Suite' (anchor price, $7,920.00), 'Paddock Club™ | Audi Revolut F1® Team Club Suite', 'Paddock Club™ | TGR Haas F1® Team Club Suite' — same inclusions (hospitality, covered seat, TV screen, Aramco pit lane walk, guided Paddock tour), differing only in team-branded extras. 'Legend | Club Suite' ($11,770.00, a structurally different one-day assigned-pass product) deliberately excluded per explicit founder instruction, 1 Dec 2026 — not folded in here. Per skill §6, Paddock Club automatically wins the tier4 prestige tiebreaker over Champions Club on every circuit, independent of relative sourcing confidence. Source: f1experiences.com (founder screenshot, 1 Dec 2026).",
    ticketTierId: tierIdByKey.tier4,
  },
];

for (const s of SEATS) {
  const result = await sql`
    INSERT INTO circuit_seating_profile
      (sporting_event_id, ticket_tier_cost_id, seat_name, seat_type, zone_label, action_tags, covered, min_age, single_day_available, reserved_seating, source_note)
    VALUES
      (${EVENT_ID}, ${s.ticketTierId}, ${s.seatName}, ${s.seatType}, ${s.zoneLabel}, ${s.actionTags}, ${s.covered}, ${s.minAge}, ${s.singleDayAvailable}, ${s.reservedSeating}, ${s.sourceNote})
    ON CONFLICT (sporting_event_id, seat_name) DO UPDATE SET
      ticket_tier_cost_id = EXCLUDED.ticket_tier_cost_id,
      seat_type = EXCLUDED.seat_type,
      zone_label = EXCLUDED.zone_label,
      action_tags = EXCLUDED.action_tags,
      covered = EXCLUDED.covered,
      min_age = EXCLUDED.min_age,
      single_day_available = EXCLUDED.single_day_available,
      reserved_seating = EXCLUDED.reserved_seating,
      source_note = EXCLUDED.source_note,
      last_verified_date = NOW()
    RETURNING seat_name
  `;
  console.log(`✓ ${result[0].seat_name} seeded`);
}

const rows = await sql`
  SELECT seat_name, seat_type, covered, reserved_seating, min_age, ticket_tier_cost_id
  FROM circuit_seating_profile
  WHERE sporting_event_id = ${EVENT_ID}
  ORDER BY seat_type, seat_name
`;
console.log("\nConfirmed state:");
console.table(rows);

await sql.end();
