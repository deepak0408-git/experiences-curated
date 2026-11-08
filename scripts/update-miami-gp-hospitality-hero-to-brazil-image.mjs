// Miami GP 2027 Premium Hospitality Tier — reuse the Brazilian GP paddock
// experience's hero image (a generic hospitality-terrace photo, not
// venue-specific, so reusing it across events is not misrepresenting the
// Miami Autodrome as somewhere it isn't). Already reused for Italian GP and
// Qatar GP's luxury/hospitality experiences; per founder request 18 Oct 2026
// to match Miami's Premium Hospitality Tier to the same image.

import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { and, eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const MIAMI_EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const TITLE = "Miami's Premium Hospitality Tier";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const NEW_HERO = {
  heroImageUrl: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/brazilian-grand-prix-paddock-club.jpg",
  heroImageAlt: "Modern glass balcony overlooking a spacious interior, evoking a Paddock Club hospitality terrace",
  heroImageCredit: "Jason Puddephatt, CC BY 4.0",
};

const rows = await db.update(experiences)
  .set(NEW_HERO)
  .where(and(eq(experiences.title, TITLE), eq(experiences.sportingEventId, MIAMI_EVENT_ID)))
  .returning({ id: experiences.id, slug: experiences.slug });

if (rows.length === 0) {
  console.error(`No experience found with title "${TITLE}" for Miami GP event`);
} else {
  console.log("Updated hero image for", rows[0].slug, "->", NEW_HERO.heroImageUrl);
}

await client.end();
