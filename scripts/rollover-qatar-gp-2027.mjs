import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq, and, isNull } from "drizzle-orm";
import { sportingEvents, externalCalendarEvents } from "../schema/database.ts";

// rollover-event-into-next-year skill, §2. Rolls Qatar GP's evergreen
// sportingEvents row forward from the 2026 edition (27-29 Nov 2026,
// concluded, archived via archive-qatar-gp-2026.mjs) to the 2027 edition
// (3-5 Dec 2027). New dates confirmed two ways: (1) an unmatched
// externalCalendarEvents row sourced from the "Official FIA 2027 F1
// calendar (confirmed)", lastVerifiedAt 2026-09-16; (2) cross-checked live
// against formula1.com/en/racing/2027/qatar's own Schedule page (Practice 1
// 03 Dec, Race 05 Dec 2027) in this session, 16 Dec 2026.

const QATAR_GP_ID = "8ab4460a-122e-4c1b-bcfe-81f93359c899";
const NEW_EDITION_YEAR = 2027;
const NEW_START_DATE = "2027-12-03";
const NEW_END_DATE = "2027-12-05";
const NEW_NAME = "Qatar Grand Prix 2027";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const [event] = await db.select().from(sportingEvents).where(eq(sportingEvents.id, QATAR_GP_ID));
if (!event) throw new Error("Qatar GP event row not found");
if (event.editionYear === NEW_EDITION_YEAR) {
  throw new Error(`Refusing to roll over — editionYear is already ${NEW_EDITION_YEAR}. Row may have already been rolled forward.`);
}

console.log("Rolling forward from:", { name: event.name, editionYear: event.editionYear, startDate: event.startDate, endDate: event.endDate });

const [updated] = await db
  .update(sportingEvents)
  .set({
    editionYear: NEW_EDITION_YEAR,
    startDate: NEW_START_DATE,
    endDate: NEW_END_DATE,
    name: NEW_NAME,
    preTripBriefLines: [
      "Information around Weather, Transport and Innovations related to the 2027 event will be updated closer to the event start.",
    ],
    preTripBriefLiveAt: null,
    preTripBriefUpdatedAt: new Date(),
    updatedAt: new Date(),
  })
  .where(eq(sportingEvents.id, QATAR_GP_ID))
  .returning();

console.log("✓ Row rolled forward:", { name: updated.name, editionYear: updated.editionYear, startDate: updated.startDate, endDate: updated.endDate });

// Unmatch the outgoing (2026) calendar row first.
const unmatched = await db
  .update(externalCalendarEvents)
  .set({ matchedSportingEventId: null })
  .where(eq(externalCalendarEvents.matchedSportingEventId, QATAR_GP_ID))
  .returning();
console.log(`✓ Unmatched ${unmatched.length} outgoing calendar row(s)`);

// Match the new (2027) calendar row second.
const [newCalRow] = await db
  .select()
  .from(externalCalendarEvents)
  .where(and(eq(externalCalendarEvents.startDate, NEW_START_DATE), isNull(externalCalendarEvents.matchedSportingEventId)));

if (!newCalRow) {
  console.warn("⚠ No unmatched 2027 calendar row found at startDate", NEW_START_DATE, "— skipping match step, check manually.");
} else {
  const [matched] = await db
    .update(externalCalendarEvents)
    .set({ matchedSportingEventId: QATAR_GP_ID })
    .where(eq(externalCalendarEvents.id, newCalRow.id))
    .returning();
  console.log("✓ Matched new calendar row:", matched.id, matched.startDate, matched.endDate);
}

await client.end();
