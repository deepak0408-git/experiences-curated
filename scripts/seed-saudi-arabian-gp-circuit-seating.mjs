import { config } from "dotenv";
config({ path: ".env.local" });

import postgres from "postgres";

// Note: DIRECT_URL times out from this machine (see feedback_db_migration.md)
// — use DATABASE_URL (transaction pooler, port 6543) instead.
const sql = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });

// circuit_seating_profile seed for Jeddah Corniche Circuit (Saudi Arabian GP
// 2027) — built for the Ticket Intelligence app. Researched 9 Dec 2026,
// resuming a build paused 2 Dec 2026 (see
// project_saudi_arabian_gp_2027_ticket_intelligence_paused memory) once the
// official F1 ticketing channel went genuinely on-sale (prior state was
// waitlist-only with no named stands or prices).
//
// Full inventory: 3 grandstands (General Admission treated as a
// festival_lawn seat type), 1 hospitality product (Paddock Club). This
// event has ZERO experiences seeded yet (confirmed via DB query) — every
// seat's linkedExperienceId is null, which is the honest/correct state
// here, not a gap (see skill §2.5 — null is correct when no dedicated
// write-up exists).
//
// This event also has no event pack content, no Tickets/Map spoke, and no
// Season Planner flight/hotel/destination-band data yet — per founder
// decision 9 Dec 2026, Ticket Intelligence is being built standalone ahead
// of the rest of the pack (same stage as Miami GP 2027's build). §5b's
// "Budget your trip" sidebar gate must stay OFF for this event until all 5
// planner cost categories exist — do not flip it on as part of this seed.
//
// SOURCING:
// - General Admission, Central Grandstand, Main Grandstand A, Main
//   Grandstand B: real prices confirmed live by founder screenshot of the
//   official F1 ticketing checkout (ticketing.formula1.com, Fever-powered),
//   3-day passes, in SAR (converted to USD in the tier cost seed — see
//   seed-saudi-arabian-gp-ticket-tiers.mjs header for the conversion).
// - Main Grandstand A: covered, direct view of start/finish + pit lane, per
//   grandprixgrandtours.com/?p=20196 (grandstand guide, generic/evergreen
//   content, not 2027-dated specifically but describing the same physical
//   stand across editions).
// - Main Grandstand B: on the main straight heading into Turn 1, view of
//   the opening corners and the podium, per the same source. Covered
//   status not stated by that source — left NULL rather than guessed.
// - Central Grandstand: per the same source, spans Turns 4-10 on the
//   circuit's waterfront side. This single purchasable ticket SKU actually
//   bundles 4 physically separate sub-stands (labeled A/B/C/D on the
//   founder-supplied official circuit map, Images/Saudi -
//   Corniche_Circuit_F1 Map.png) — originally flagged MEDIUM confidence
//   from a single secondary source (ticket-compare.com), upgraded to HIGH
//   once the circuit map itself confirmed the same 4-way split directly.
//   Covered status not stated by any source — left NULL.
// - General Admission: per the official checkout's own location map,
//   spread along the far/back side of the circuit, away from the main
//   straight. Standing/GA — unreserved, uncovered.
// - Premium Hospitality: real, live, founder-screenshotted price from
//   tickets.saudiarabiangp.com (the local Saudi promoter's own official
//   site — a second genuine official channel, distinct from
//   ticketing.formula1.com/f1experiences.com, same situation as Mexico City
//   GP's mexicogp.mx per skill §1). "Premium Lounge" 3-day price SAR
//   11,780, converted to $3,141 USD at the pegged 3.75:1 rate. Location per
//   the founder-supplied/corrected official circuit map: trackside near
//   Turns 21-22, a separate zone from Paddock Club (near Turn 25). This
//   zone was originally dismissed as not purchasable before the founder
//   found this separate promoter-site listing for it — see
//   project_saudi_arabian_gp_2027_ticket_intelligence_build memory for the
//   full back-and-forth.
// - Paddock Club: real, live, founder-confirmed price ($10,579 USD/person,
//   3-day, directly from f1experiences.com's own USD toggle — NOT an
//   ordinal-only placeholder). Physical location confirmed via the
//   founder-supplied official circuit map (updated 9 Dec 2026): its own
//   distinct zone trackside near Turn 25, past the finish straight — NOT
//   the same zone as "Premium Hospitality" near Turns 21-22 (the map's
//   first version only showed one generic "Hospitality" zone there; the
//   founder's update split it out and confirmed "Premium Hospitality" is
//   not a purchasable product, so it was deliberately not seeded). Two
//   team-branded variants (Paddock Club | Audi Revolut F1 Team Club Suite,
//   Paddock Club | TGR Haas F1 Team Club Suite) exist on the F1
//   Experiences page as the same underlying product sold under different
//   team branding — folded into this single "Paddock Club" row per founder
//   direction 9 Dec 2026 ("hospitality is Paddock Club like all other
//   races"), not seeded as separate rows. A second hospitality product,
//   "Legend | F1 Experiences Suite" (superior inclusions: Full-Day Paddock
//   Pass, Podium Celebration Access, gift), was explicitly excluded from
//   this seed per founder direction 9 Dec 2026 ("ignore legend").
//
// Known gaps, left honest rather than guessed:
// - Covered status: NULL for Main Grandstand B and Central Grandstand (no
//   source states it either way).
// - reservedSeating: NULL for all 3 grandstands and Paddock Club (no
//   source states numbered/assigned vs first-come-first-served).
// - minAge, singleDayAvailable: NULL across the board — not sourced. The
//   official checkout only offered a 3-day pass in the screenshots
//   reviewed; no single-day option was seen, but this wasn't exhaustively
//   checked across all 4 tiers, so left NULL rather than asserted false.

const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027

const tierRows = await sql`
  SELECT id, tier FROM planner_ticket_tier_cost WHERE sporting_event_id = ${EVENT_ID} AND edition_year = 2027
`;
const tierIdByKey = Object.fromEntries(tierRows.map((r) => [r.tier, r.id]));
for (const t of ["tier1", "tier2", "tier3", "tier4"]) {
  if (!tierIdByKey[t]) throw new Error(`Missing expected ${t} row for event ${EVENT_ID} — aborting.`);
}

const SEATS = [
  {
    seatName: "General Admission",
    seatType: "festival_lawn",
    zoneLabel: "Standing areas along the far side of the circuit, away from the main straight",
    actionTags: [],
    covered: false,
    minAge: null,
    singleDayAvailable: null,
    reservedSeating: false,
    sourceNote:
      "HIGH confidence on price — real, live, founder-confirmed SAR 545 (3-day) from the official F1 ticketing checkout (ticketing.formula1.com, Fever-powered), 9 Dec 2026, converted to $145 USD at the SAR peg (3.75:1). Location per the checkout's own location-pin map, spread along the circuit's far/back side. Standing/GA — unreserved by definition. No specific sightline/action-tag source found — left actionTags empty rather than asserted.",
    ticketTierId: tierIdByKey.tier1,
  },
  {
    seatName: "Central Grandstand",
    seatType: "grandstand",
    zoneLabel: "Turns 5-10 and 16-20, circuit's waterfront side (spans 4 adjoining stands sold as one ticket)",
    actionTags: ["technical_corner", "high_speed"],
    covered: true,
    minAge: null,
    singleDayAvailable: null,
    reservedSeating: null,
    sourceNote:
      "HIGH confidence on price — real, live, founder-confirmed SAR 1,045 (3-day) from the official F1 ticketing checkout, 9 Dec 2026, converted to $279 USD. Location: Turns 5-10 and 16-20 per gpweekender.com/races/saudi-arabian-grand-prix/grandstands (2027-dated page, citing F1's own circuit description — 'overlooking Turns 5-10 and 16-20 before the fast final sector'), corrected from an earlier Turns 4-10 figure sourced from grandprixgrandtours.com/?p=20196 (a generic/evergreen, non-2027-dated guide). The '4 bundled sub-stands' detail (Central Grandstand A/B/C/D) is HIGH confidence — confirmed directly on the founder-supplied official circuit map (Images/Saudi - Corniche_Circuit_F1 Map.png, 9 Dec 2026), which labels all 4 sub-stands on the circuit itself. COVERED STATUS — genuinely conflicting sources, resolved 9 Dec 2026 per founder direction to go with majority/2nd-party sourcing: thef1spectator.com/saudi-arabia-grand-prix/grandstands/ (2027-dated page) tags all 4 Central sub-stands 'COVERED' (though this is a seller-style tag, not a described observation, and may be templated/copied rather than independently verified). Against this, a 2025 first-hand attendee account (gpdestinations.com/readers-experiences-in-jeddah-2025-saudi-arabian-gp/, Sharaf from Bahrain) states 'None of the stands are covered except for Main A grandstand' — directly implying Central is uncovered, corroborated by a second attendee (Clarisse) wishing for 'more shade' while seated in Central A. Set to TRUE per founder direction (9 Dec 2026) to follow the majority/2nd source rather than the single first-hand account — flagged here as a genuinely contested fact, not a confident claim.",
    ticketTierId: tierIdByKey.tier2,
  },
  {
    seatName: "Main Grandstand B",
    seatType: "grandstand",
    zoneLabel: "Main straight, facing the pit building, view of the opening corners",
    actionTags: ["start_grid", "pit_lane", "overtaking"],
    covered: true,
    minAge: null,
    singleDayAvailable: null,
    reservedSeating: null,
    sourceNote:
      "HIGH confidence on price — real, live, founder-confirmed SAR 2,165 (3-day) from the official F1 ticketing checkout, 9 Dec 2026, converted to $577 USD. Location/tags per gpweekender.com/races/saudi-arabian-grand-prix/grandstands (2027-dated page, citing the organiser's own venue map): 'Main straight facing the pit building', tagged Start + Pit lane — adds pit_lane here and drops the earlier podium_atmosphere tag (sourced only from grandprixgrandtours.com/?p=20196's generic description, not corroborated). COVERED STATUS — genuinely conflicting sources, resolved 9 Dec 2026 per founder direction to go with majority/2nd-party sourcing, same approach as Central Grandstand above: houseofsaud.com/travel/saudi-f1-guide/ states explicitly 'This grandstand is covered'; thef1spectator.com/saudi-arabia-grand-prix/grandstands/ (2027-dated) tags it 'COVERED' (seller-style tag, not an independently-verified observation). Against this, a 2025 first-hand attendee account (gpdestinations.com/readers-experiences-in-jeddah-2025-saudi-arabian-gp/, Sharaf from Bahrain) states 'None of the stands are covered except for Main A grandstand' — directly implying Main B is NOT covered. A separate 2027-dated source (gpweekender.com) marks cover as 'check map'/unconfirmed for this stand, neither confirming nor contradicting. Set to TRUE per founder direction (9 Dec 2026) to follow the 2-source majority over the single first-hand account — flagged here as a genuinely contested fact, not a confident claim.",
    ticketTierId: tierIdByKey.tier3,
  },
  {
    seatName: "Main Grandstand A",
    seatType: "grandstand",
    zoneLabel: "Main straight, facing the pit building, direct view of start/finish",
    actionTags: ["start_grid", "pit_lane", "technical_corner"],
    covered: true,
    minAge: null,
    singleDayAvailable: null,
    reservedSeating: null,
    sourceNote:
      "HIGH confidence on price — real, live, founder-confirmed SAR 3,025 (3-day) from the official F1 ticketing checkout, 9 Dec 2026, converted to $807 USD. Location/covered status per grandprixgrandtours.com/?p=20196: 'a covered Grandstand on the main straight' with a direct view of the start/finish line and pit lane, close to the F1 fanzone. gpweekender.com/races/saudi-arabian-grand-prix/grandstands (2027-dated, citing the organiser's venue map) confirms 'Main straight facing the pit building' and adds an 'Iconic corner' tag not seen elsewhere — mapped here to technical_corner as the closest fit in the action_tag enum (no corner is named explicitly, so this is a reasonable-fit mapping, not a 1:1 sourced claim — flagged as such). Reserved status not stated by any source — left NULL.",
    ticketTierId: tierIdByKey.tier3,
  },
  {
    seatName: "Premium Hospitality",
    seatType: "hospitality",
    zoneLabel: "Trackside near Turns 21-22, separate from Paddock Club",
    actionTags: ["technical_corner"],
    covered: true,
    minAge: null,
    singleDayAvailable: true,
    reservedSeating: true,
    sourceNote:
      "HIGH confidence — real, live, founder-screenshotted price from tickets.saudiarabiangp.com (local Saudi promoter's own official site — a second genuine official channel from ticketing.formula1.com/f1experiences.com, same situation as Mexico City GP's mexicogp.mx per skill §1), 9 Dec 2026: 'Premium Lounge' tier, SAR 11,780 (3-day) / SAR 6,819.5 (Day 3) / SAR 4,091.7 (Day 2) / SAR 2,727.8 (Day 1), converted to $3,141 USD (3-day) at the pegged 3.75:1 rate. Single-day tickets confirmed available (unlike the other 4 seats in this inventory, where this wasn't checked — left null there, confirmed true here since the screenshot shows explicit per-day pricing). Location per the founder-corrected official circuit map: trackside near Turns 21-22, a separate zone from Paddock Club (own zone near Turn 25). 'Premium Lounge' described as a 3-tier scale on the promoter site (tier 3 of some larger set shown in the screenshot) — only this one tier was screenshotted/confirmed; other possible sub-tiers at this venue not researched further per founder direction.",
    ticketTierId: tierIdByKey.tier4,
  },
  {
    seatName: "Paddock Club",
    seatType: "hospitality",
    zoneLabel: "Trackside near the finish straight, just past Turn 25, close to the F1 Team Garages",
    actionTags: ["pit_lane", "podium_atmosphere"],
    covered: true,
    minAge: null,
    singleDayAvailable: null,
    reservedSeating: true,
    sourceNote:
      "HIGH confidence — real, live, founder-confirmed price: $10,579.00 USD/person (3-day, Fri-Sun), read directly off f1experiences.com's own USD pricing toggle, 9 Dec 2026 ('Paddock Club | F1 Experiences Suite'). Physical location confirmed via the founder-supplied official circuit map (Images/Saudi - Corniche_Circuit_F1 Map.png, updated 9 Dec 2026), which marks Paddock Club as its own distinct zone trackside near Turn 25, past the finish straight — this resolves an earlier open question (the first version of the map only labeled a generic 'Hospitality' zone near Turns 21-22; the founder confirmed that separate zone, now labeled 'Premium Hospitality' on the updated map, is NOT a purchasable product and was deliberately not seeded). Includes private suite hospitality, all-inclusive local food, premium free-flowing refreshments, Aramco Pit Lane Walk, guided Paddock Tour, F1 insider appearance (per f1experiences.com). Covered (private suite) and reserved (assigned suite access) per the product description. Two team-branded variants on the same F1 Experiences page (Audi Revolut F1 Team Club Suite, TGR Haas F1 Team Club Suite) are the same underlying Paddock Club product sold under different team branding — folded into this single row per founder direction, 9 Dec 2026. A separate, superior-inclusions 'Legend' suite exists on the same channel but was explicitly excluded from this seed per founder direction, 9 Dec 2026. Per skill §6, Paddock Club always wins the tier4 tiebreaker by standing rule — here it also happens to have the single best-sourced, highest real price of any seat in this inventory, so no conflict.",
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
