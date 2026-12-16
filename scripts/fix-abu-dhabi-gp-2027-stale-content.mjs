import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

// rollover-event-into-next-year skill §3 — content review after Abu Dhabi
// GP's 2026->2027 rollover.
const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

let fixedCount = 0;
function markFixed(title) { console.log(`✓ Fixed: ${title}`); fixedCount++; }

// Getting Around Yas Island on Race Day — pure date label
{
  const id = "c1e7590f-a704-45ad-b1ea-8a118223bd3e";
  const [row] = await db.select({ bodyContent: experiences.bodyContent, title: experiences.title }).from(experiences).where(eq(experiences.id, id));
  const old = "exact 2026 race-week times are confirmed closer to the event";
  if (row.bodyContent?.includes(old)) {
    const body = row.bodyContent.replace(old, "exact 2027 race-week times are confirmed closer to the event");
    await db.update(experiences).set({ bodyContent: body }).where(eq(experiences.id, id));
    markFixed(row.title);
  } else console.log("⚠ Getting Around Yas Island: pattern not found");
}

// Yasalam After-Parties — lineup-not-yet-announced, evergreen rewrite
{
  const id = "7ac7b4ac-ca0c-4bcd-8ee3-e77b8f2c43f8";
  const [row] = await db.select({ bodyContent: experiences.bodyContent, title: experiences.title }).from(experiences).where(eq(experiences.id, id));
  const old = "the specific 2026 lineup for this space wasn't confirmed as of this research";
  if (row.bodyContent?.includes(old)) {
    const body = row.bodyContent.replace(old, "the specific lineup for this space is typically confirmed only closer to race week");
    await db.update(experiences).set({ bodyContent: body }).where(eq(experiences.id, id));
    markFixed(row.title);
  } else console.log("⚠ Yasalam After-Parties: pattern not found");
}

// Skybridge Terrace — website URLs + howToBook pricing claim
{
  const id = "4e327eeb-0b37-495f-be4f-7df3eb668edc";
  const [row] = await db.select({ practicalInfo: experiences.practicalInfo, title: experiences.title }).from(experiences).where(eq(experiences.id, id));
  const info = { ...row.practicalInfo };
  let changed = false;
  if (info.website) {
    const w = info.website
      .replaceAll("skybridge-terrace-abu-dhabi-race-weekend-2026", "skybridge-terrace-abu-dhabi-race-weekend-2027")
      .replaceAll("f1experiences.com/2026-abu-dhabi-grand-prix", "f1experiences.com/2027-abu-dhabi-grand-prix");
    if (w !== info.website) { info.website = w; changed = true; }
  }
  if (info.howToBook?.includes("2026 packages start from AED 45,577 per person for the 3-day")) {
    info.howToBook = info.howToBook.replace(
      "2026 packages start from AED 45,577 per person for the 3-day",
      "2026 packages started from AED 45,577 per person for the 3-day — treat as a reference point until 2027 pricing is published"
    );
    changed = true;
  }
  if (changed) { await db.update(experiences).set({ practicalInfo: info }).where(eq(experiences.id, id)); markFixed(row.title); }
  else console.log("⚠ Skybridge Terrace: no changes applied, check manually");
}

// F1 Paddock Club — Pit-Lane Hospitality — bodyContent concert-year claim, website URLs, howToBook claim
{
  const id = "0eae6b82-020a-4d14-862e-67baccc728ef";
  const [row] = await db.select({ bodyContent: experiences.bodyContent, practicalInfo: experiences.practicalInfo, title: experiences.title }).from(experiences).where(eq(experiences.id, id));
  let body = row.bodyContent;
  let changed = false;
  const oldConcertLine = "the same headline shows (Imagine Dragons, Zara Larsson, Lewis Capaldi and others across the 2026 weekend) that regular ticket holders queue for";
  if (body?.includes(oldConcertLine)) {
    body = body.replace(oldConcertLine, "the same headline Yasalam concert series that regular ticket holders queue for");
    changed = true;
  }
  const info = { ...row.practicalInfo };
  if (info.website) {
    const w = info.website.replaceAll("f1experiences.com/2026-abu-dhabi-grand-prix", "f1experiences.com/2027-abu-dhabi-grand-prix");
    if (w !== info.website) { info.website = w; changed = true; }
  }
  if (info.howToBook?.includes("F1 Experiences' own sales team typically opens 2026 season-finale allocations to repeat/priority clients be")) {
    info.howToBook = info.howToBook.replace(
      "F1 Experiences' own sales team typically opens 2026 season-finale allocations to repeat/priority clients be",
      "F1 Experiences' own sales team typically opens each season-finale's allocations to repeat/priority clients be"
    );
    changed = true;
  }
  if (changed) { await db.update(experiences).set({ bodyContent: body, practicalInfo: info }).where(eq(experiences.id, id)); markFixed(row.title); }
  else console.log("⚠ F1 Paddock Club — Pit-Lane Hospitality: no changes applied, check manually");
}

// W Abu Dhabi — costRange "December 2026" reference
{
  const id = "85ac213b-b6c4-48d3-a601-a6c979a09989";
  const [row] = await db.select({ practicalInfo: experiences.practicalInfo, title: experiences.title }).from(experiences).where(eq(experiences.id, id));
  const info = { ...row.practicalInfo };
  if (info.costRange?.includes("confirm current pricing directly given how far ahead of December 2026 this is")) {
    info.costRange = info.costRange.replace(
      "confirm current pricing directly given how far ahead of December 2026 this is",
      "confirm current pricing directly given how far ahead of December 2027 this is"
    );
    await db.update(experiences).set({ practicalInfo: info }).where(eq(experiences.id, id));
    markFixed(row.title);
  } else console.log("⚠ W Abu Dhabi: pattern not found");
}

console.log(`\nTotal fixed: ${fixedCount}`);
await client.end();
