import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const editorialNote = "Schedule (Wed-Thu 2pm-6pm, Fri-Sun noon-6pm), free-ticket mechanism (f1miamigp.com/fan-fest), and programming (Aston Martin show car, Red Bull simulators/pit stop challenge, live DJs, champagne garden, sand sculptures, slot car racing, driver appearances) sourced from miamiandbeaches.com's official event listing and resident.com, cross-checked 17 Oct 2026. Based on confirmed 2026 edition (29 Apr - 3 May 2026) — 2027 exact dates/programming not yet published, flagged as approximate. Added 29 Nov 2026, per founder: Lummus Park (the venue, not the festival itself) is a real, permanent public park with its own Google listing — rating is for the park as a place, not a review of Fan Fest's specific programming, which varies year to year and isn't independently rateable the way a fixed venue is. Lummus Park, place id ChIJ--RbNpK02YgRuBwrQraWUZQ, rating 4.7, 25,034 reviews, via Google Places API (New) searchText, 29 Nov 2026.";

const [row] = await db
  .select({ id: experiences.id, title: experiences.title })
  .from(experiences)
  .where(eq(experiences.slug, "miami-gp-fan-fest-mvcmat7h"));

if (!row) {
  console.log("Row not found by slug — aborting, no changes made.");
  process.exit(1);
}

console.log("Found:", row.title, "|", row.id);

await db
  .update(experiences)
  .set({
    editorialNote,
    googleMapsRating: "4.7",
    googleMapsReviewCount: 25034,
    googleMapsUrl: "https://maps.google.com/?cid=10687489100265233592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
    lastVerifiedDate: "2026-11-29",
  })
  .where(eq(experiences.id, row.id));

console.log("Updated: added googleMapsRating/ReviewCount/Url (Lummus Park), corrected editorialNote.");
await client.end();
process.exit(0);
