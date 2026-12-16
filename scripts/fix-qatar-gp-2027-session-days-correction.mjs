import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

// Correction: Qatar GP 2027 runs 3-5 Dec 2027 = Friday-Saturday-Sunday
// (confirmed via date calc), not Thursday-Friday-Saturday as a prior script
// wrongly assumed. Real 2027 session times per formula1.com/en/
// racing/2027/qatar's own Schedule page (screenshot, this session,
// 16 Dec 2026): Practice 1 Fri 16:30-17:30, Sprint Qualifying Fri
// 20:30-21:14, Sprint Sat 17:00-18:00, Qualifying Sat 21:00-22:00, Race Sun
// 19:00 (all local/Doha AST).
const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const WRONG = "2027 session times (local/Doha, AST, Sprint weekend format): Practice 1 Thu 4:30-5:30pm, Sprint Qualifying Thu 8:30-9:14pm, Sprint Fri 5-6pm, Qualifying Fri 9-10pm, Race Sat 7pm.";
const CORRECT = "2027 session times (local/Doha, AST, Sprint weekend format): Practice 1 Fri 4:30-5:30pm, Sprint Qualifying Fri 8:30-9:14pm, Sprint Sat 5-6pm, Qualifying Sat 9-10pm, Race Sun 7pm.";

const rows = await db.select({ id: experiences.id, title: experiences.title, practicalInfo: experiences.practicalInfo }).from(experiences);
let fixed = 0;
for (const row of rows) {
  const info = row.practicalInfo;
  if (info?.hours?.includes(WRONG)) {
    const newHours = info.hours.replace(WRONG, CORRECT);
    await db.update(experiences).set({ practicalInfo: { ...info, hours: newHours } }).where(eq(experiences.id, row.id));
    console.log(`✓ Corrected: ${row.title}`);
    fixed++;
  }
}
console.log(`\nTotal corrected: ${fixed}`);
await client.end();
