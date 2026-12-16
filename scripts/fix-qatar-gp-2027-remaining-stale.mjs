import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { eq, and, asc } from "drizzle-orm";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);
const QATAR_GP_ID = "8ab4460a-122e-4c1b-bcfe-81f93359c899";

const exps = await db
  .select({ id: experiences.id, title: experiences.title, bodyContent: experiences.bodyContent, practicalInfo: experiences.practicalInfo })
  .from(experiences)
  .innerJoin(sportingEventExperiences, and(eq(sportingEventExperiences.experienceId, experiences.id), eq(sportingEventExperiences.sportingEventId, QATAR_GP_ID)))
  .orderBy(asc(sportingEventExperiences.packRank));

let fixed = 0;
for (const e of exps) {
  let newBody = e.bodyContent;
  let newInfo = e.practicalInfo ? { ...e.practicalInfo } : null;
  let changed = false;

  // Website URLs with /2026/ or 2026- paths -> 2027
  if (newInfo?.website) {
    const w = newInfo.website
      .replaceAll("formula1.com/en/racing/2026/qatar", "formula1.com/en/racing/2027/qatar")
      .replaceAll("f1experiences.com/2026-qatar-grand-prix", "f1experiences.com/2027-qatar-grand-prix");
    if (w !== newInfo.website) { newInfo.website = w; changed = true; }
  }

  // Lusail Hill Lounge body sold-out claim
  if (newBody?.includes("is already sold out for 2026. For anyone who wanted the Lusail Hill vantage point specifically and didn't secure a GA ticket")) {
    newBody = newBody.replace(
      "is already sold out for 2026. For anyone who wanted the Lusail Hill vantage point specifically and didn't secure a GA ticket",
      "tends to sell out well ahead of race week each year. For anyone who wants the Lusail Hill vantage point specifically and doesn't secure a GA ticket"
    );
    changed = true;
  }

  // General Admission second sold-out sentence
  if (newBody?.includes("It sold out on the official platform by late August 2026 for the 2026 race; check the official site directly for any releases or resale before assuming")) {
    newBody = newBody.replace(
      "It sold out on the official platform by late August 2026 for the 2026 race; check the official site directly for any releases or resale before assuming",
      "It has sold out on the official platform well ahead of race week in past editions; check the official site directly for any releases or resale before assuming"
    );
    changed = true;
  }

  if (changed) {
    await db.update(experiences).set({ bodyContent: newBody, practicalInfo: newInfo }).where(eq(experiences.id, e.id));
    console.log(`✓ Fixed: ${e.title}`);
    fixed++;
  }
}
console.log(`\nTotal fixed this pass: ${fixed}`);
await client.end();
