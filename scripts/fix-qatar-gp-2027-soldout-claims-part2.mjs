import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

// Lusail Hill Lounge
{
  const id = "c84fa5f9-4e60-4eb4-ab42-b8f03ceddae5";
  const [row] = await db.select({ bodyContent: experiences.bodyContent }).from(experiences).where(eq(experiences.id, id));
  const oldLine = "General Admission — the free-standing public version of this same hillside — is already sold out for 2026.";
  if (row.bodyContent?.includes(oldLine)) {
    const newLine = "General Admission — the free-standing public version of this same hillside — tends to sell out well before race week each year.";
    await db.update(experiences).set({ bodyContent: row.bodyContent.replace(oldLine, newLine) }).where(eq(experiences.id, id));
    console.log("✓ Fixed Lusail Hill Lounge sold-out claim");
  } else {
    console.log("⚠ Lusail Hill Lounge: exact string still not found");
    console.log(row.bodyContent?.match(/sold out[^.]*\./g));
  }
}

// Paddock Club & Champions Club
{
  const id = "a825c4f5-87d4-4674-b683-f035fdc654fc";
  const [row] = await db.select({ bodyContent: experiences.bodyContent, practicalInfo: experiences.practicalInfo }).from(experiences).where(eq(experiences.id, id));
  const oldLine = "As of September 2026, Paddock Club has sold out for this race — demand for the 2026 weekend, positioned as the penultimate round of the season, ran ahead of supply.";
  let newBody = row.bodyContent;
  if (newBody?.includes(oldLine)) {
    const newLine = "Paddock Club for Qatar GP has sold out well ahead of race week in past editions — demand for this race, positioned as one of the season's closing rounds, tends to run ahead of supply.";
    newBody = newBody.replace(oldLine, newLine);
    console.log("✓ Fixed Paddock Club body sold-out claim");
  } else {
    console.log("⚠ Paddock Club body: exact string not found");
  }
  const info = row.practicalInfo;
  const oldCost = "Champions Club from approx. US$5,459 (3-day); Paddock Club from approx. US$7,599 (3-day, sold out for 2026)";
  let newInfo = info;
  if (info?.costRange?.includes(oldCost)) {
    const newCost = "Champions Club from approx. US$5,459 (3-day); Paddock Club from approx. US$7,599 (3-day) — 2026 allocations sold out well ahead of race week, so book early for 2027";
    newInfo = { ...info, costRange: info.costRange.replace(oldCost, newCost) };
    console.log("✓ Fixed Paddock Club costRange sold-out claim");
  } else {
    console.log("⚠ Paddock Club costRange: exact string not found");
  }
  await db.update(experiences).set({ bodyContent: newBody, practicalInfo: newInfo }).where(eq(experiences.id, id));
}

// Fan Zone — Simulators, Pit Stops, and Free Concerts
{
  const id = "3cf26bcb-75d6-45ea-9c79-d39d48c8c8af";
  const [row] = await db.select({ bodyContent: experiences.bodyContent }).from(experiences).where(eq(experiences.id, id));
  const oldLine = "As of this writing, the 2026 lineup hadn't been announced yet — check closer to the race for confirmed acts and set times.";
  if (row.bodyContent?.includes(oldLine)) {
    const newLine = "The lineup is typically announced only a few weeks ahead of race weekend — check closer to the event for confirmed acts and set times.";
    await db.update(experiences).set({ bodyContent: row.bodyContent.replace(oldLine, newLine) }).where(eq(experiences.id, id));
    console.log("✓ Fixed Fan Zone lineup claim");
  } else {
    console.log("⚠ Fan Zone: exact string not found");
  }
}

// General Admission — Lusail Hill
{
  const id = "d08d93fc-b017-42dc-8106-efca573f69c1";
  const [row] = await db.select({ practicalInfo: experiences.practicalInfo }).from(experiences).where(eq(experiences.id, id));
  const info = row.practicalInfo;
  const oldCost = "General Admission (Lusail Hill) sold out on the official F1 ticket store by late Aug 2026 — last listed around QAR 600 for the 3-day pass on secondary sources, unconfirmed against the official site directly.";
  if (info?.costRange?.includes(oldCost)) {
    const newCost = "General Admission (Lusail Hill) has tended to sell out on the official F1 ticket store well ahead of race week in past editions — last listed around QAR 600 for the 3-day pass; check the official site for current 2027 pricing.";
    await db.update(experiences).set({ practicalInfo: { ...info, costRange: info.costRange.replace(oldCost, newCost) } }).where(eq(experiences.id, id));
    console.log("✓ Fixed General Admission costRange claim");
  } else {
    console.log("⚠ General Admission: exact string not found");
    console.log(info?.costRange);
  }
}

await client.end();
