import { config } from "dotenv";
config({ path: ".env.local" });

import postgres from "postgres";

const sql = postgres(process.env.DIRECT_URL);

// Local Travel + Food daily USD cost data for Miami, researched 30 Nov
// 2026 per the planner-data-researcher skill's Local Travel & Food
// methodology (§4).
//
// SOURCE: Budget Your Trip (budgetyourtrip.com/united-states-of-america/miami),
// fetched live via Playwright, data "last updated November 29, 2026".
// Food: real reported range was $32-$129/day, but founder confirmed
// 30 Nov 2026 -- never seed food as a wide range, use the single "All
// travelers" blended average instead: $71/day, so low = high = 71.
// Local Transportation: single published blended figure, $37/day -- no
// further reported range given on this page (same shape as Doha's
// local-transportation figure, 13 Sep 2026), so low = high = 37.
//
// No nearestMajorCity substitute needed -- Miami is itself a
// well-covered major US city with 70+ real traveler expense contributors.
// No sanity-check flag -- $71/day food and $37/day local transport are
// both plausible for a major US beach/resort city, consistent with
// Miami's real $305/night average hotel figure from the same page.
//
// localTravelNote: real, confirmed, event-specific perk -- the Miami GP
// pack's own GettingThereSpoke.tsx already documents Brightline to
// Aventura station plus a FREE race-weekend shuttle to Hard Rock
// Stadium, the circuit's own recommended route. Strongest possible note
// per the skill (genuine event perk beats a generic tip).
//
// foodNote: a real, named local budget practice consistent with the
// pack's own WhereToEatSpoke.tsx (which already names Little Havana's
// Calle Ocho Cuban coffee scene) -- a ventanita walk-up window for cheap
// cafe con leche and a pastelito/Cuban sandwich.
const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6"; // Miami

const LOCAL_TRAVEL_NOTE = "This range covers Miami's Metrorail, Metromover, buses, and rideshare -- a car isn't required for race weekend specifically. The circuit's own recommended route is Brightline to Aventura station, which runs a free shuttle straight to Hard Rock Stadium -- book your Brightline train on their app ahead of race weekend to lock in a departure time.";

const FOOD_NOTE = "This figure covers a day of casual sit-down dining -- breakfast, lunch, and dinner at normal Miami restaurants, not fine dining. For a genuinely local budget move, grab cafe con leche and a pastelito or Cuban sandwich from a ventanita (walk-up window) along Calle Ocho in Little Havana -- a real meal typically runs $3-8.";

const result = await sql`
  INSERT INTO planner_destination_bands (destination_id, local_travel_low, local_travel_high, food_per_day_low, food_per_day_high, currency, local_travel_note, food_note)
  VALUES (${DESTINATION_ID}, '37.00', '37.00', '71.00', '71.00', 'USD', ${LOCAL_TRAVEL_NOTE}, ${FOOD_NOTE})
  ON CONFLICT (destination_id) DO UPDATE SET
    local_travel_low = EXCLUDED.local_travel_low,
    local_travel_high = EXCLUDED.local_travel_high,
    food_per_day_low = EXCLUDED.food_per_day_low,
    food_per_day_high = EXCLUDED.food_per_day_high,
    currency = EXCLUDED.currency,
    local_travel_note = EXCLUDED.local_travel_note,
    food_note = EXCLUDED.food_note,
    last_updated = NOW()
  RETURNING id
`;
console.log(`✓ Miami destination bands seeded, row id ${result[0].id}`);

const rows = await sql`
  SELECT local_travel_low, local_travel_high, food_per_day_low, food_per_day_high, currency
  FROM planner_destination_bands WHERE destination_id = ${DESTINATION_ID}
`;
console.log(rows);
await sql.end();
