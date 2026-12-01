import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { eq } from "drizzle-orm";
import { sportingEvents, externalCalendarEvents } from "../schema/database.ts";

// Edition rollover, 2026 -> 2027 (rollover-event-into-next-year skill §2).
// Archive (scripts/archive-bahrain-gp-2026.mjs) ran and was confirmed BEFORE
// this script, per the archive-before-roll hard rule. Cron-impact check
// (skill §1a) done — no cron fires as a result of this mutation (all
// exact-day/window crons key off startDate/endDate moving ~15 months
// forward; activatedAt/isHidden/newsletterAnnouncedAt/homepageSlot
// untouched; homepageSlot already null).
//
// NOT a simple rollover — the 2026 edition was relocated to Sepang, Malaysia
// due to the Gulf conflict (destinationId pointed at Kuala Lumpur, venue
// Sepang International Circuit). The 2027 edition returns to the event's
// original home, Bahrain International Circuit, Sakhir, Bahrain. In
// addition to the usual date/name/editionYear fields, this script also
// corrects venueName, venueAddress, venueLat/Lng, destinationId, and
// editorialOverview back to Bahrain — none of these are touched by a
// standard same-venue rollover script.
//
// New destination "Sakhir, Bahrain" created this session via
// destination-creator skill (nearestAirportIata: BAH, Bahrain International
// Airport — sole major international gateway for the country, ~35km/35min
// drive from the circuit). ID saved to CLAUDE.md Key IDs.
//
// Dates confirmed against the real, unmatched externalCalendarEvents row
// (id 06510fd8-fd3a-4295-ae14-e212e3bd2fd5), source "Official FIA 2027 F1
// calendar (confirmed)", isProvisional: false — 12-14 Mar 2027. Matches the
// founder-provided 2027 F1 calendar graphic (Round 1, 14 Mar race day).
//
// Founder-approved row mutation, confirmed 1 Dec 2026.
const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const BAHRAIN_GP_ID = "07e23597-720b-41e1-b8ff-419e004307ee";
const NEW_CALENDAR_ROW_ID = "06510fd8-fd3a-4295-ae14-e212e3bd2fd5"; // real 2027 row, confirmed unmatched
const SAKHIR_BAHRAIN_DESTINATION_ID = "5574e929-89a3-49b1-a18e-0c2bd4b1c9c4";

const [before] = await db.select().from(sportingEvents).where(eq(sportingEvents.id, BAHRAIN_GP_ID));
if (!before) throw new Error("Bahrain GP event row not found");
if (before.editionYear === 2027) {
  throw new Error("editionYear is already 2027 — already rolled over?");
}

console.log("Before:", { name: before.name, editionYear: before.editionYear, startDate: before.startDate, endDate: before.endDate, venueName: before.venueName, destinationId: before.destinationId });

// Honest placeholder — real 2026 (Malaysia) pre-trip brief content described
// Sepang/Kuala Lumpur-specific weather/transport facts that have zero
// bearing on the 2027 Bahrain edition.
const PLACEHOLDER_BRIEF = [
  "Information around Weather, Transport and Innovations related to the 2027 event will be updated closer to the event start.",
];

const EDITORIAL_OVERVIEW =
  "The first Middle Eastern home of F1 returns to its own circuit under the lights after a one-year relocation to Malaysia. Sakhir's floating-sand backdrop and night-race glow are what fans come back for — Turn 10's daunting, late-braking final corner still decides more races than it should. The desert heat drops fast after sunset, so the covered Main Grandstand sells out first.";

const [after] = await db
  .update(sportingEvents)
  .set({
    name: "Bahrain Grand Prix 2027",
    editionYear: 2027,
    startDate: "2027-03-12",
    endDate: "2027-03-14",
    venueName: "Bahrain International Circuit",
    venueAddress: "Gulf of Bahrain Avenue, Umm Jidar, Sakhir, Bahrain",
    venueLat: "26.0325",
    venueLng: "50.5106",
    destinationId: SAKHIR_BAHRAIN_DESTINATION_ID,
    editorialOverview: EDITORIAL_OVERVIEW,
    ticketingUrl: "https://ticketing.formula1.com/bahrain/",
    preTripBriefLines: PLACEHOLDER_BRIEF,
    preTripBriefLiveAt: null, // dormant until re-activated closer to the real event
    preTripBriefUpdatedAt: new Date(),
    updatedAt: new Date(),
  })
  .where(eq(sportingEvents.id, BAHRAIN_GP_ID))
  .returning();

console.log("After:", { name: after.name, editionYear: after.editionYear, startDate: after.startDate, endDate: after.endDate, venueName: after.venueName, destinationId: after.destinationId });

// Unmatch the old 2026 calendar row(s) FIRST, then match the new 2027 row —
// order matters, since both queries key off matchedSportingEventId and
// doing it the other way round would unmatch the row we just matched.
const unmatched = await db
  .update(externalCalendarEvents)
  .set({ matchedSportingEventId: null })
  .where(eq(externalCalendarEvents.matchedSportingEventId, BAHRAIN_GP_ID))
  .returning({ id: externalCalendarEvents.id, name: externalCalendarEvents.name, startDate: externalCalendarEvents.startDate });
console.log("✓ Unmatched old calendar row(s):", unmatched);

const [matchedNew] = await db
  .update(externalCalendarEvents)
  .set({ matchedSportingEventId: BAHRAIN_GP_ID })
  .where(eq(externalCalendarEvents.id, NEW_CALENDAR_ROW_ID))
  .returning({ id: externalCalendarEvents.id, name: externalCalendarEvents.name, startDate: externalCalendarEvents.startDate });
console.log("✓ Matched new 2027 calendar row:", matchedNew);

await client.end();
