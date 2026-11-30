import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences } from "../schema/database.ts";
import { eq, inArray, like } from "drizzle-orm";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const TITLES = [
  "Campus Pass — Miami's General Admission",
  "Turn 1 North Grandstand — First-Corner Chaos",
  "Turn 18 Grandstand — The Last Big Pass",
  "Start/Finish Grandstand — Lights Out at Miami",
];

const rows = await db
  .select({ id: experiences.id, title: experiences.title, practicalInfo: experiences.practicalInfo })
  .from(experiences)
  .where(inArray(experiences.title, TITLES));

console.log("Found:", rows.length, "of", TITLES.length);

for (const r of rows) {
  const costRange = r.practicalInfo?.costRange ?? "";
  const newCostRange = costRange.replace(/\s*\(tier\d\)/, "");
  if (newCostRange === costRange) {
    console.log("No tierN pattern found for:", r.title, "| costRange:", costRange);
    continue;
  }
  const newPracticalInfo = { ...r.practicalInfo, costRange: newCostRange };
  await db.update(experiences).set({ practicalInfo: newPracticalInfo }).where(eq(experiences.id, r.id));
  console.log("Updated:", r.title, "->", newCostRange);
}

await client.end();
process.exit(0);
