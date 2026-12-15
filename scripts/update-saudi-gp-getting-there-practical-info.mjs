import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const SLUG = "saudi-gp-getting-there-mxli0tuh";

// Founder audit, 13 Dec 2026: adding website (official race transport page)
// and hours (airport operating reality — JED runs 24/7, so this is a real,
// useful fact rather than a placeholder).

const practicalInfo = {
  address: "King Abdulaziz International Airport (JED) to Jeddah Corniche Circuit, Al Hamra District",
  website: "https://www.formula1.com/en/racing/2027/saudi-arabia",
  hours: "King Abdulaziz International Airport operates 24/7; race-day shuttle and parking access times follow the circuit's own gate hours (see this pack's Circuit Overview experience).",
  costRange: "Taxi ~SAR 120-150 (~US$32-40) airport to Corniche; hotel transfers ~SAR 150-300",
  gettingThere: "~15km / under 30 minutes by car outside race-weekend traffic; ride-hail apps (Uber and local equivalents) operate throughout the city",
};

const editorialNote =
  "Official F1 Saudi Arabia race page (formula1.com) added as website per founder audit, 13 Dec 2026 — the most stable official channel for race-weekend transport guidance, since no single official 'getting to the circuit' page exists independent of the race's own site. Airport 24/7 operation is a standard, verifiable fact (not sourced per-edition). Taxi fare range (120-150 SAR) and SAPTCO bus detail retained from original research — see editorialNote history. Verified 13 Dec 2026.";

try {
  const [result] = await db
    .update(experiences)
    .set({ practicalInfo, editorialNote, lastVerifiedDate: "2026-12-13" })
    .where(eq(experiences.slug, SLUG))
    .returning({ id: experiences.id, slug: experiences.slug, title: experiences.title, status: experiences.status });

  if (!result) {
    console.error("No experience found with slug:", SLUG);
  } else {
    console.log("\n✓ Updated:", result.title, "|", result.slug, "| status:", result.status);
  }
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
