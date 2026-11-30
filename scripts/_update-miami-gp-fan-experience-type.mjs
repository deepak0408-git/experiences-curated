import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences } from "../schema/database.ts";
import { eq, inArray } from "drizzle-orm";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const TITLES = [
  "Miami's Premium Hospitality Tier",
  "Campus Pass — Miami's General Admission",
  "The Grandstand Pass — One Ticket, Three Views",
  "South Beach Grandstand — Trackside on the Water",
  "Turn 18 Grandstand — The Last Big Pass",
  "Turn 1 North Grandstand — First-Corner Chaos",
  "Start/Finish Grandstand — Lights Out at Miami",
];

const rows = await db
  .select({ id: experiences.id, title: experiences.title, experienceType: experiences.experienceType })
  .from(experiences)
  .where(inArray(experiences.title, TITLES));

console.log("Found:", rows.length, "of", TITLES.length);
for (const r of rows) console.log(" -", r.title, "|", r.experienceType, "|", r.id);

const missing = TITLES.filter((t) => !rows.some((r) => r.title === t));
if (missing.length) {
  console.log("MISSING titles (not updating anything until resolved):", missing);
  process.exit(1);
}

for (const r of rows) {
  await db.update(experiences).set({ experienceType: "fan_experience" }).where(eq(experiences.id, r.id));
  console.log("Updated:", r.title);
}

console.log("Done.");
await client.end();
process.exit(0);
