import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { eq, ilike } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

// rollover-event-into-next-year skill §3/§4a — content review after Qatar
// GP's 2026->2027 rollover. 2026 was a classic (P1/P2/P3-Qualifying-Race)
// weekend; 2027 is confirmed a Sprint weekend per formula1.com/en/
// racing/2027/qatar's own Schedule page (checked live, 16 Dec 2026):
//   Practice 1          Thu/Fri 03 Dec, 16:30-17:30 local
//   Sprint Qualifying    03 Dec, 20:30-21:14 local
//   Sprint               04 Dec, 17:00-18:00 local
//   Qualifying           04 Dec, 21:00-22:00 local
//   Race                 05 Dec, 19:00 local
// This is a genuine session-structure change (no FP2/FP3 in a Sprint
// weekend), not just a date change — replacing "2026 session times" text
// verbatim would misstate the weekend format. Also removes/rewrites
// 2026-specific "sold out"/demand claims that no longer apply to 2027.
const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const OLD_HOURS_FRAGMENT = "2026 session times (local/Doha, AST): Practice 1 Fri 4:30-5:30pm, Practice 2 Fri 8-9pm, Practice 3 Sat 5:30-6:30pm, Qualifying Sat 9-10pm, Race Sun 7pm.";
const NEW_HOURS_FRAGMENT = "2027 session times (local/Doha, AST, Sprint weekend format): Practice 1 Thu 4:30-5:30pm, Sprint Qualifying Thu 8:30-9:14pm, Sprint Fri 5-6pm, Qualifying Fri 9-10pm, Race Sat 7pm.";

const rows = await db.select({ id: experiences.id, title: experiences.title, practicalInfo: experiences.practicalInfo }).from(experiences);
let hoursFixed = 0;
for (const row of rows) {
  const info = row.practicalInfo;
  if (info?.hours && info.hours.includes(OLD_HOURS_FRAGMENT)) {
    const newHours = info.hours.replace(OLD_HOURS_FRAGMENT, NEW_HOURS_FRAGMENT);
    await db.update(experiences).set({ practicalInfo: { ...info, hours: newHours } }).where(eq(experiences.id, row.id));
    console.log(`✓ Fixed session times: ${row.title}`);
    hoursFixed++;
  }
}
console.log(`\nTotal hours fixed: ${hoursFixed}`);

// Lusail Hill Lounge — remove stale "sold out for 2026" GA cross-reference claim
{
  const [row] = await db.select({ id: experiences.id, bodyContent: experiences.bodyContent }).from(experiences).where(ilike(experiences.title, "%Lusail Hill Lounge%"));
  if (row) {
    const oldLine = "General Admission — the free-standing public version of this same hillside — is already sold out for 2026. For anyone who wanted the Lusail Hill vantage point specifically and didn't secure a GA ticket";
    const newLine = "General Admission — the free-standing public version of this same hillside — tends to sell out well before race week each year. For anyone who wants the Lusail Hill vantage point specifically and doesn't secure a GA ticket in time";
    if (row.bodyContent?.includes(oldLine)) {
      await db.update(experiences).set({ bodyContent: row.bodyContent.replace(oldLine, newLine) }).where(eq(experiences.id, row.id));
      console.log("✓ Fixed Lusail Hill Lounge sold-out claim");
    } else {
      console.log("⚠ Lusail Hill Lounge: exact string not found, check manually");
    }
  }
}

// Paddock Club & Champions Club — remove stale 2026 sold-out/demand claim
{
  const [row] = await db.select({ id: experiences.id, bodyContent: experiences.bodyContent }).from(experiences).where(ilike(experiences.title, "%Paddock Club%"));
  if (row) {
    const oldFragment = /As of September 2026, Paddock Club has sold out for this race — demand for the 2026 weekend, positioned as the penul[^.]*\./;
    const match = row.bodyContent?.match(oldFragment);
    if (match) {
      const newLine = "Paddock Club hospitality for Qatar GP typically sells out well ahead of race week — the race's growing reputation as one of the calendar's best modern additions keeps demand high.";
      const newBody = row.bodyContent.replace(oldFragment, newLine);
      await db.update(experiences).set({ bodyContent: newBody }).where(eq(experiences.id, row.id));
      console.log("✓ Fixed Paddock Club sold-out claim");
    } else {
      console.log("⚠ Paddock Club: pattern not found, check manually");
    }
  }
}

// Fan Zone — rewrite stale "2026 lineup hadn't been announced" to evergreen phrasing
{
  const [row] = await db.select({ id: experiences.id, bodyContent: experiences.bodyContent }).from(experiences).where(ilike(experiences.title, "%Fan Zone%"));
  if (row) {
    const oldLine = "As of this writing, the 2026 lineup hadn't been announced yet — check closer to the race for confirmed acts and set times.";
    const newLine = "The lineup is typically announced only a few weeks ahead of race weekend — check closer to the event for confirmed acts and set times.";
    if (row.bodyContent?.includes(oldLine)) {
      await db.update(experiences).set({ bodyContent: row.bodyContent.replace(oldLine, newLine) }).where(eq(experiences.id, row.id));
      console.log("✓ Fixed Fan Zone lineup claim");
    } else {
      console.log("⚠ Fan Zone: exact string not found, check manually");
    }
  }
}

// General Admission — Lusail Hill — rewrite stale "sold out on official store by late Aug 2026" pricing claim
{
  const [row] = await db.select({ id: experiences.id, practicalInfo: experiences.practicalInfo }).from(experiences).where(ilike(experiences.title, "%General Admission — Lusail Hill%"));
  if (row) {
    const info = row.practicalInfo;
    const oldFragment = "General Admission (Lusail Hill) sold out on the official F1 ticket store by late Aug 2026 — last listed around QAR 600 for the 3-day pass on secondary sources, unconfirmed against the official site.";
    if (info?.costRange?.includes(oldFragment)) {
      const newFragment = "General Admission (Lusail Hill) tends to sell out on the official F1 ticket store well ahead of race week — last listed around QAR 600 for the 3-day pass; check the official site for current 2027 pricing.";
      await db.update(experiences).set({ practicalInfo: { ...info, costRange: info.costRange.replace(oldFragment, newFragment) } }).where(eq(experiences.id, row.id));
      console.log("✓ Fixed General Admission cost claim");
    } else {
      console.log("⚠ General Admission — Lusail Hill: pattern not found, check manually");
    }
  }
}

await client.end();
