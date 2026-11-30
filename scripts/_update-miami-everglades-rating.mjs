import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const editorialNote = "Corrected 29 Nov 2026 — this script originally claimed 'Google Places rating not applicable' for national park destinations, but the founder found a real, live Everglades National Park listing on Google Maps (4.6/13,538 reviews) that the original seeding pass never actually checked via the Places API before writing that assumption into the editorial note. Verified directly 29 Nov 2026: Everglades National Park, place id ChIJ2wVsejCo0IgRlzEvdlY-4A8, rating 4.6, 13,538 reviews, businessStatus OPERATIONAL, via Google Places API (New) searchText — matches the founder's screenshot exactly. Anhinga Trail detail, airboat inside-park-vs-private-land distinction, and entrance fees (incl. new 2026 $100 nonresident fee) sourced from fodors.com, nps.gov's official fees and hours pages, and sharkvalleytramtours.com, cross-checked 17 Oct 2026. Airboat location nuance flagged honestly in body copy given explicit source disagreement, per skill §1's conflict-flagging rule.";

const [row] = await db
  .select({ id: experiences.id, title: experiences.title })
  .from(experiences)
  .where(eq(experiences.slug, "miami-gp-everglades-mvcm9ru1"));

if (!row) {
  console.log("Row not found by slug — aborting, no changes made.");
  process.exit(1);
}

console.log("Found:", row.title, "|", row.id);

await db
  .update(experiences)
  .set({
    editorialNote,
    googleMapsRating: "4.6",
    googleMapsReviewCount: 13538,
    googleMapsUrl: "https://maps.google.com/?cid=1143982846423019927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
    lastVerifiedDate: "2026-11-29",
  })
  .where(eq(experiences.id, row.id));

console.log("Updated: added googleMapsRating/ReviewCount/Url, corrected editorialNote.");
await client.end();
process.exit(0);
