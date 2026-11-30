import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const bodyContent = `Brickell and Downtown trade South Beach's beachfront energy for something calmer: a genuine financial-district skyline, a shorter walk back to a quiet room after a long day in the heat, and — practically speaking — marginally easier logistics toward the circuit, since you're not funnelling through South Beach's own race-week traffic on top of the general congestion everyone's dealing with.

Brickell Arch, a Luxury Collection Hotel is the pick if you want five-star service and a real sense of occasion alongside the skyline base. It debuted under the Luxury Collection name in April 2026, and its 25th-floor rooftop — a pool by day, Sky Bar by evening — looks out over Biscayne Bay rather than the street grid below. Its restaurant, ADRIFT Mare, run by Michelin-starred chef David Myers, is strong enough to be a dining destination on its own, not just a hotel restaurant you default to out of convenience.

EAST, Miami is the better fit if you want to be inside the action rather than removed from it — it's built into Brickell City Centre, meaning retail, restaurants, and a movie theatre are literally downstairs, with four pools and a well-regarded rooftop bar, Sugar, that's a legitimate sunset destination even for people not staying at the hotel. It's a more energetic, social base than Brickell Arch's quieter luxury, at a generally more accessible price point. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=12809933495477950732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

Either way, Brickell's real appeal for race week is the contrast: you get Miami's downtown energy during the day, and you're not competing with South Beach's amplified nightlife crowds for a quiet dinner or an early night before a full day back at the circuit.`;

const practicalInfo = {
  hours: "Standard hotel check-in 3-4pm, check-out 11am-12pm — confirm with your specific property, as race-week policies occasionally shift",
  costRange: "US$350-700+/night during race week depending on property and room type",
  bookingMethod: "Book directly through each hotel's own site for the best cancellation flexibility during a high-demand week, or compare via Booking.com.",
  website: "https://www.marriott.com/en-us/hotels/miald-brickell-arch-a-luxury-collection-hotel-miami/overview, https://www.eastmiami.com",
};

const editorialNote = "Multi-venue experience — originally paired Mandarin Oriental, Miami with EAST, Miami; Mandarin Oriental closed permanently May 2025 and its Brickell Key building was demolished April 2026 (a new Mandarin Oriental on the same site broke ground Oct 2026, completion targeted 2030), confirmed via direct Google Maps listing check 27 Nov 2026, so swapped in Brickell Arch, a Luxury Collection Hotel (1395 Brickell Ave, debuted under the Luxury Collection name Apr 2026 in the former Hotel AKA Brickell building; 25th-floor rooftop pool/Sky Bar over Biscayne Bay; ADRIFT Mare restaurant by Michelin-starred chef David Myers) in its place, 28 Nov 2026. Sourced from Marriott's own property page, Forbes Travel Guide, and Miami New Times' ADRIFT Mare coverage, cross-checked 28 Nov 2026. EAST, Miami unchanged (4.5/4,003 reviews, place id ChIJMUSwboO22YgRDFlX6qQGxrE, via Google Places API (New) searchText, 17 Oct 2026). Google Places API was returning 403 PERMISSION_DENIED on every query (including known-good test venues) during this edit, so no fresh rating could be pulled for Brickell Arch — add its Google rating once the API key issue is resolved, per standing rule never to substitute a WebSearch score. MULTI_VENUE_RATINGS entry in app/experience/[slug]/page.tsx (venueCount: 2) stays valid as-is.";

const [row] = await db
  .select({ id: experiences.id, title: experiences.title })
  .from(experiences)
  .where(eq(experiences.slug, "miami-gp-brickell-stay-mvclzoss"));

if (!row) {
  console.log("Row not found by slug — aborting, no changes made.");
  process.exit(1);
}

console.log("Found:", row.title, "|", row.id);

await db
  .update(experiences)
  .set({ bodyContent, practicalInfo, editorialNote, lastVerifiedDate: "2026-11-28" })
  .where(eq(experiences.id, row.id));

console.log("Updated bodyContent, practicalInfo.website/hours/cost/booking, editorialNote, lastVerifiedDate.");
await client.end();
process.exit(0);
