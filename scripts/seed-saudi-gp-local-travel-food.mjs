import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { plannerDestinationBands } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

// planner-data-researcher skill, Local Travel & Food section. Jeddah has no
// Budget Your Trip city-level coverage (confirmed: Jeddah, Riyadh, Mecca,
// Medina all genuine 404s) — the only BYT data is a Saudi Arabia country-
// level aggregate, which does not hold up against real Jeddah prices
// (a single Uber/Careem ride or mid-range dinner alone approaches the BYT
// country-blended daily figure). Re-sourced from Numbeo's real Jeddah
// (Jiddah) city page instead (snapshot 14 Dec 2026, 910 entries/53
// contributors) — taxi start SAR 11 + SAR 6.50/km, mid-range 3-course meal
// for 2 SAR 263. Founder-approved figures, rounded: local travel $20/day,
// food $40/day, 15 Dec 2026.
const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah

const [result] = await db
  .insert(plannerDestinationBands)
  .values({
    destinationId: DESTINATION_ID,
    localTravelLow: "18.00",
    localTravelHigh: "22.00",
    foodPerDayLow: "36.00",
    foodPerDayHigh: "44.00",
    currency: "USD",
    localTravelNote:
      "Jeddah has no metro and limited bus coverage, so Uber and Careem are how most visitors get around — budget roughly US$20/day for 1-2 taxi trips between your hotel and the circuit or city sights. Fix your pickup point in the app before ordering, since many Corniche hotels sit on a service road separate from the main entrance and this trips up first-time riders.",
    foodNote:
      "Expect one casual meal (shawarma, grill, or a Corniche café) and one proper sit-down dinner most days, running about US$40/day combined — Jeddah's dining scene leans toward seafood and Red Sea grill rather than the fine-dining circuit found in Riyadh. Alcohol isn't served anywhere in the country, so this budget is food-only with no bar tab to add.",
  })
  .returning();

console.log("✓ Seeded Jeddah local travel & food:", result);

await client.end();
