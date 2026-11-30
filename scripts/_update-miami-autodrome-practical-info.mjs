import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences } from "../schema/database.ts";
import { eq } from "drizzle-orm";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const practicalInfo = {
  hours: "Circuit active on all three days of race weekend — Friday practice, Saturday qualifying, Sunday race (30 Apr – 2 May 2027)",
  website: "https://www.formula1.com/en/racing/2027/miami",
};

const gettingThere = "Tickets grant one entry with no pass-outs, so each gate feeds specific grandstands (Gate 3 to Turn 1, Gate 5 to the Marina Grandstands), and a seat on the far side of the stadium from your gate can mean a 15-minute walk. Free shuttles mostly serve gates on the stadium side, not behind the Start/Finish Grandstand, so confirm which gate your shuttle or rideshare lot feeds before committing to a route. For transport from your hotel into the grounds, see the Getting to Hard Rock Stadium experience elsewhere in this pack.";

const editorialNote = "Circuit design (Apex Circuit Design, 36 simulated layouts, 19 turns, 5.41km/3.363mi), stadium-section elevation change (Turns 13-16), 3 DRS zones, and 2023 race lap record (Verstappen, 1:29.708) sourced from Wikipedia's Miami International Autodrome page and formula1.com's official circuit page, cross-checked 17 Oct 2026. No rating applied — this is a circuit/track overview, not a single rateable venue; Hard Rock Stadium's own Google rating (4.6/20,284) belongs to the stadium as an NFL venue, not this circuit experience, per skill §2c's transit/overview exception. Getting-there content (single-entry/no-pass-outs rule, gate-to-grandstand assignments, shuttle-side-of-stadium limitation) sourced from Oversteer48's F1 Miami entrance gates guide and fan-reported race-weekend accounts, cross-checked 27 Nov 2026 — deliberately scoped to in-venue circuit navigation, not hotel-to-venue transport, which the separate Getting to Hard Rock Stadium experience in this pack already covers. Practical info's costRange/bookingMethod fields removed 27 Nov 2026 (founder direction) — this is a circuit overview with no separate entry cost or standalone booking, so those fields added nothing.";

const [row] = await db
  .select({ id: experiences.id, title: experiences.title })
  .from(experiences)
  .where(eq(experiences.slug, "miami-gp-autodrome-circuit-mvclkexg"));

if (!row) {
  console.log("Row not found by slug — aborting, no changes made.");
  process.exit(1);
}

console.log("Found:", row.title, "|", row.id);

await db
  .update(experiences)
  .set({ practicalInfo, gettingThere, editorialNote, lastVerifiedDate: "2026-11-27" })
  .where(eq(experiences.id, row.id));

console.log("Updated practicalInfo, gettingThere, editorialNote.");
await client.end();
process.exit(0);
