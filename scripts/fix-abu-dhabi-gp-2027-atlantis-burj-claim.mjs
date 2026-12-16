import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

// rollover-event-into-next-year skill §3 — Atlantis The Royal experience
// asserted Burj Al Arab as "closed for a full renovation until late 2027,
// so it's not a real option for a December 2026 trip." Checked live this
// session (16 Dec 2026): Burj Al Arab closed April 2026 for an 18-month
// restoration; Visit Dubai and most recent reporting put the reopening at
// October 2027 (~2 months before Abu Dhabi GP 2027's 10-12 Dec race week),
// but Jumeirah's own stance is "will open when it's ready" with no firm
// date confirmed. This genuinely could go either way for Dec 2027 — stated
// honestly rather than asserting either "still closed" or "reopened" as
// fact.
const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const id = "1831c2d5-25e2-46d1-a4f7-0a649336aa89";
const [row] = await db.select({ bodyContent: experiences.bodyContent, title: experiences.title }).from(experiences).where(eq(experiences.id, id));

const oldLine = "It's worth naming directly: the Burj Al Arab, Dubai's other obvious luxury landmark, is closed for a full renovation until late 2027, so it's not a real option for a December 2026 trip. Atlantis The Royal is.";
const newLine = "It's worth naming directly: the Burj Al Arab, Dubai's other obvious luxury landmark, closed in April 2026 for an 18-month restoration — current estimates point to an October 2027 reopening, but the hotel's operator has been clear it will open \"when it's ready,\" with no firm date confirmed. That means it may or may not be back by a December 2027 trip; check current status before ruling it out. Atlantis The Royal, unaffected by any of this, is a reliable pick either way.";

if (row.bodyContent?.includes(oldLine)) {
  const body = row.bodyContent.replace(oldLine, newLine);
  await db.update(experiences).set({ bodyContent: body }).where(eq(experiences.id, id));
  console.log(`✓ Fixed: ${row.title}`);
} else {
  console.log("⚠ Atlantis The Royal: exact string not found, check manually");
}

await client.end();
