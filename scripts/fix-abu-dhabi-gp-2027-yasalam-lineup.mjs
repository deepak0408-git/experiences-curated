import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

// rollover-event-into-next-year skill §3 — Yasalam After-Parties'
// bodyContent asserted the full named 2026 concert lineup (Zara Larsson,
// Lewis Capaldi, Imagine Dragons, The Chainsmokers, The Script) as fact.
// These artists won't perform at the 2027 edition — the real 2027 lineup
// isn't announced this far out. Genericized to the real, stable structural
// fact (a headline act every night, included with every ticket tier)
// without naming specific 2026 artists as current.
const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const id = "7ac7b4ac-ca0c-4bcd-8ee3-e77b8f2c43f8";
const [row] = await db.select({ bodyContent: experiences.bodyContent }).from(experiences).where(eq(experiences.id, id));

const oldLine = "Zara Larsson and Lewis Capaldi open the series on Thursday, Imagine Dragons headlines the Saturday night before the race, and The Chainsmokers and The Script close out the weekend on Sunday straight after the chequered flag.";
const newLine = "The lineup runs across all four nights — an opening act on Thursday, a headline act on Saturday before the race, and closing acts on Sunday straight after the chequered flag — with the specific artists announced closer to each race week.";

if (row.bodyContent?.includes(oldLine)) {
  const body = row.bodyContent.replace(oldLine, newLine);
  await db.update(experiences).set({ bodyContent: body }).where(eq(experiences.id, id));
  console.log("✓ Fixed Yasalam After-Parties bodyContent lineup claim");
} else {
  console.log("⚠ exact string not found, check manually");
}

await client.end();
