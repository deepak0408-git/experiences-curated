import { config } from "dotenv";
config({ path: ".env.local" });

import postgres from "postgres";

// Note: DIRECT_URL times out from this machine (see feedback_db_migration.md)
// — use DATABASE_URL (transaction pooler, port 6543) instead.
const sql = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });

// planner_ticket_tier_cost seed for Saudi Arabian GP 2027 (Jeddah Corniche
// Circuit, event id below). No tier rows existed for this event prior to
// this seed — Ticket Intelligence's circuit_seating_profile requires these
// rows to link each seat's ticketTierCostId.
//
// Sourcing, researched 9 Dec 2026:
// - tier1/tier2/tier3 (General Admission, Central Grandstand, Main
//   Grandstand A & B): real, live, founder-confirmed prices from the
//   official F1 ticketing checkout (ticketing.formula1.com, Fever-powered),
//   3-day passes, in SAR. Converted to USD at the Saudi riyal's long-
//   standing fixed peg of 3.75 SAR : 1 USD (not a floating-market estimate
//   — this peg has been stable for decades).
//     GA: SAR 545 → $145.33 → rounded $145
//     Central Grandstand: SAR 1,045 → $278.67 → rounded $279
//     Main Grandstand B: SAR 2,165 → $577.33 → rounded $577
//     Main Grandstand A: SAR 3,025 → $806.67 → rounded $807
// - tier3 deliberately spans BOTH Main Grandstand A and B as one tier
//   (range $577-807), per founder direction 9 Dec 2026 — not split into
//   separate tiers.
// - tier4 (Paddock Club, Premium Hospitality): tier4 widened 9 Dec 2026 to
//   span BOTH real hospitality products found across two distinct official
//   channels:
//     Premium Hospitality (tier4 low): founder-screenshotted directly from
//     tickets.saudiarabiangp.com (the local Saudi promoter's own official
//     site, distinct from ticketing.formula1.com/f1experiences.com — same
//     "second genuine official channel" situation as Mexico City GP's
//     mexicogp.mx, see ticket-intelligence-researcher skill §1) — real
//     "Premium Lounge" 3-day price SAR 11,780, converted to USD at the
//     pegged 3.75:1 rate → $3,141.
//     Paddock Club (tier4 high): real, live, founder-confirmed price
//     directly from f1experiences.com's own USD pricing toggle —
//     $10,579.00 per person (Paddock Club | F1 Experiences Suite, 3-day,
//     Fri-Sun).
//
// Per ticket-intelligence-researcher skill §6: Paddock Club always wins the
// tier4 tiebreaker by standing rule regardless of price — here it also
// happens to have the best-sourced, highest real price, so no conflict.

const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027
const EDITION_YEAR = 2027;

const TIERS = [
  { tier: "tier1", label: "General Admission", costLow: "145.00", costHigh: "145.00" },
  { tier: "tier2", label: "Central Grandstand", costLow: "279.00", costHigh: "279.00" },
  { tier: "tier3", label: "Main Grandstand A / B", costLow: "577.00", costHigh: "807.00" },
  { tier: "tier4", label: "Premium Hospitality / Paddock Club", costLow: "3141.00", costHigh: "10579.00" },
];

for (const t of TIERS) {
  const result = await sql`
    INSERT INTO planner_ticket_tier_cost
      (sporting_event_id, tier, event_tier_label, edition_year, cost_low, cost_high, currency)
    VALUES
      (${EVENT_ID}, ${t.tier}, ${t.label}, ${EDITION_YEAR}, ${t.costLow}, ${t.costHigh}, 'USD')
    ON CONFLICT (sporting_event_id, tier, edition_year) DO UPDATE SET
      event_tier_label = EXCLUDED.event_tier_label,
      cost_low = EXCLUDED.cost_low,
      cost_high = EXCLUDED.cost_high,
      last_updated = NOW()
    RETURNING tier, event_tier_label
  `;
  console.log(`✓ ${result[0].tier} (${result[0].event_tier_label}) seeded`);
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
