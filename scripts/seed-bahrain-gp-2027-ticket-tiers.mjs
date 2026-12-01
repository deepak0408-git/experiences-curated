import { config } from "dotenv";
config({ path: ".env.local" });

import postgres from "postgres";

// Note: DIRECT_URL times out from this machine (see feedback_db_migration.md)
// — use DATABASE_URL (transaction pooler, port 6543) instead.
const sql = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });

// planner_ticket_tier_cost seed for Bahrain GP 2027 (Bahrain International
// Circuit, Sakhir). Real 3-day grandstand prices sourced directly from the
// official local promoter's live 2027 ticketing site
// (bahraingp.com/blog/events/f1-2027/ + F1's own official ticketing store,
// ticketing.formula1.com/tickets/en/bahrain/general-admission-f1-sakhir,
// which independently confirmed the exact same Main Grandstand figure:
// BHD165.750). Hospitality prices sourced from live f1experiences.com
// checkout pages (founder-confirmed via screenshot, 1 Dec 2026).
// Researched 1 Dec 2026, via ticket-intelligence-researcher skill.
//
// Currency conversion: grandstand prices were quoted in BHD (Bahraini
// Dinar) by the official promoter. Converted to USD at the pegged rate
// (~1 BHD = 2.65 USD) to match this project's USD-only pricing standard
// (CLAUDE.md). Cross-validated against an independent third-party site
// (bahrain.gp — unverified/unofficial domain, used only as a secondary
// check here, NOT as the pricing source of record) which listed near-
// identical USD figures independently (Main $440, Turn One $316,
// Beyon $293, University $169, Victory $158) — strong confirmation the
// conversion is correct.
//
// tier1: Victory Grandstand (BHD59.50), University Grandstand (BHD63.75)
//   — ≈$158-$169
// tier2: Beyon Grandstand (BHD110.50, formerly Batelco Grandstand),
//   Turn One Grandstand (BHD119.00) — ≈$293-$315
// tier3: Main Grandstand (BHD165.750) — ≈$439 (confirmed independently by
//   F1's own official ticketing store, exact BHD match)
// tier4: Champions Club | Beyon ($3,519.00 live checkout), Paddock Club
//   ($7,920.00 live checkout, folds 4 F1 Experiences team/suite variants —
//   F1 Experiences Club Suite, Audi Revolut Team Suite, TGR Haas Team
//   Suite — same physical product). "Legend | Club Suite" ($11,770 for a
//   different, higher one-day assigned-pass structure) deliberately
//   EXCLUDED from this inventory — founder instruction, 1 Dec 2026.
//
// General Admission does NOT exist at this circuit for 2027 — explicitly
// confirmed by the promoter's own grandstand map page ("General Admission
// (GA) tickets are not available at the circuit"). Not a sourcing gap.

const EVENT_ID = "07e23597-720b-41e1-b8ff-419e004307ee"; // Bahrain GP 2027
const EDITION_YEAR = 2027;

const TIERS = [
  {
    tier: "tier1",
    eventTierLabel: "Victory Grandstand, University Grandstand",
    costLow: "158.00",
    costHigh: "169.00",
  },
  {
    tier: "tier2",
    eventTierLabel: "Beyon Grandstand, Turn One Grandstand",
    costLow: "293.00",
    costHigh: "315.00",
  },
  {
    tier: "tier3",
    eventTierLabel: "Main Grandstand",
    costLow: "439.00",
    costHigh: "439.00",
  },
  {
    tier: "tier4",
    eventTierLabel: "Champions Club, Paddock Club",
    costLow: "3519.00",
    costHigh: "7920.00",
  },
];

for (const t of TIERS) {
  const result = await sql`
    INSERT INTO planner_ticket_tier_cost
      (sporting_event_id, tier, event_tier_label, edition_year, cost_low, cost_high, currency)
    VALUES
      (${EVENT_ID}, ${t.tier}, ${t.eventTierLabel}, ${EDITION_YEAR}, ${t.costLow}, ${t.costHigh}, 'USD')
    ON CONFLICT (sporting_event_id, tier, edition_year) DO UPDATE SET
      event_tier_label = EXCLUDED.event_tier_label,
      cost_low = EXCLUDED.cost_low,
      cost_high = EXCLUDED.cost_high,
      last_updated = NOW()
    RETURNING tier
  `;
  console.log(`✓ ${result[0].tier} seeded`);
}

const rows = await sql`
  SELECT tier, event_tier_label, cost_low, cost_high, currency
  FROM planner_ticket_tier_cost
  WHERE sporting_event_id = ${EVENT_ID} AND edition_year = ${EDITION_YEAR}
  ORDER BY tier
`;
console.log("\nConfirmed state:");
console.table(rows);

await sql.end();
