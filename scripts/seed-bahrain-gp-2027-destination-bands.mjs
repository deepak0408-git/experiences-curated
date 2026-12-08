import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { plannerDestinationBands } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "5574e929-89a3-49b1-a18e-0c2bd4b1c9c4"; // Sakhir, Bahrain

// Researched 4 Dec 2026 via budgetyourtrip.com/bahrain/manama (real
// "All travelers" blended figures, per the skill's §4 methodology — no
// budget/mid/luxury split available for these two categories). Real
// transit system (BPTC, GO Card) and a real named cheap-eats institution
// (Haji's Cafe, near Bab Al Bahrain — same gate already featured in this
// pack's Manama Souq day-trip experience) sourced via WebSearch.
const [row] = await db
  .insert(plannerDestinationBands)
  .values({
    destinationId: DESTINATION_ID,
    localTravelLow: "30.00",
    localTravelHigh: "30.00",
    foodPerDayLow: "97.00",
    foodPerDayHigh: "97.00",
    currency: "USD",
    localTravelNote:
      "This range covers Bahrain's BPTC public bus network, run on the GO Card smart-ticketing system — no car needed to get around Manama itself, though the circuit shuttle (see Getting There) is the real way to reach Sakhir. A GO Card day pass runs roughly 700 fils (under US$2), genuinely cheaper than paying per-ride in cash.",
    foodNote:
      "This range covers everything from street-stall shawarma to a proper sit-down dinner, not one fixed style of eating. For a real budget meal, Haji's Cafe near Bab Al Bahrain is a genuine local institution, not a tourist setup, serving classic Bahraini dishes a short walk from the souq.",
  })
  .onConflictDoNothing()
  .returning({ localTravelLow: plannerDestinationBands.localTravelLow, foodPerDayLow: plannerDestinationBands.foodPerDayLow });

console.log("✓ Destination bands seeded:", row);
await client.end();
