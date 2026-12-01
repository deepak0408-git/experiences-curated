import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { eq } from "drizzle-orm";
import { experiences, sportingEventExperiences, sportingEvents } from "../schema/database.ts";

// rollover-event-into-next-year skill §3 — experience staleness review,
// founder-approved outcome, 1 Dec 2026.
//
// Bahrain GP's 2026 edition (relocated to Sepang, Malaysia due to the Gulf
// conflict) has 16 published experiences, ALL of them wholesale Malaysia/
// Sepang/Kuala Lumpur content (grandstands at Sepang circuit, KL hotels,
// KLIA transit, Jalan Alor, Petronas Towers, Batu Caves, Genting Highlands,
// Putrajaya, a "what this race means to Malaysian fans" piece, and a
// "Sepang's history" piece about the relocation itself) — none of it
// transfers to the 2027 edition's return to Bahrain International Circuit,
// Sakhir. This is not a stale-dates fix, it's a wrong-country mismatch.
//
// Founder decision: unlink all 16 now (both the join-table row AND the
// direct sportingEventId FK, per the two-surface parity rule in CLAUDE.md /
// feedback_never_trade_process_for_token_conservation memory — a mismatch
// between these two is itself a known incident class, so this script
// deliberately clears both together). The experiences themselves are NOT
// deleted — they remain real, valid, published content, just unlinked from
// this event, in case Malaysia/Sepang hosts an F1 race again in the future.
//
// A real Bahrain/Sakhir experience list is a separate, later task via the
// experience-researcher skill — explicitly NOT done here, per CLAUDE.md's
// standing rule against proposing/adding experiences without a confirmed
// list first.
const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const BAHRAIN_GP_ID = "07e23597-720b-41e1-b8ff-419e004307ee";

const [event] = await db.select().from(sportingEvents).where(eq(sportingEvents.id, BAHRAIN_GP_ID));
if (!event) throw new Error("Bahrain GP event row not found");
if (event.editionYear !== 2027) {
  throw new Error(`Refusing to unlink — editionYear is ${event.editionYear}, expected 2027. Run this AFTER the rollover (scripts/rollover-bahrain-gp-2027.mjs), not before.`);
}

const linkedBefore = await db
  .select({ id: experiences.id, title: experiences.title })
  .from(experiences)
  .innerJoin(sportingEventExperiences, eq(sportingEventExperiences.experienceId, experiences.id))
  .where(eq(sportingEventExperiences.sportingEventId, BAHRAIN_GP_ID));

console.log(`Found ${linkedBefore.length} linked experiences to unlink:`);
linkedBefore.forEach((e) => console.log(` - ${e.title}`));

if (linkedBefore.length === 0) {
  console.log("Nothing to unlink.");
  await client.end();
  process.exit(0);
}

const deletedJoinRows = await db
  .delete(sportingEventExperiences)
  .where(eq(sportingEventExperiences.sportingEventId, BAHRAIN_GP_ID))
  .returning({ experienceId: sportingEventExperiences.experienceId });
console.log(`✓ Deleted ${deletedJoinRows.length} sporting_event_experiences join rows`);

let fkCleared = 0;
for (const exp of linkedBefore) {
  await db
    .update(experiences)
    .set({ sportingEventId: null })
    .where(eq(experiences.id, exp.id));
  fkCleared++;
}
console.log(`✓ Cleared direct sportingEventId FK on ${fkCleared} experiences`);

console.log("\nDone. These 16 experiences remain published but are now fully unlinked from Bahrain GP 2027. Real Bahrain/Sakhir experiences still need to be researched and seeded via experience-researcher before this pack has any content.");

await client.end();
