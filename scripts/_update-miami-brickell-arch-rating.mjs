import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const bodyContent = `Brickell and Downtown trade South Beach's beachfront energy for something calmer: a genuine financial-district skyline, a shorter walk back to a quiet room after a long day in the heat, and — practically speaking — marginally easier logistics toward the circuit, since you're not funnelling through South Beach's own race-week traffic on top of the general congestion everyone's dealing with.

Brickell Arch, a Luxury Collection Hotel is the pick if you want five-star service and a real sense of occasion alongside the skyline base. It debuted under the Luxury Collection name in April 2026, and its 25th-floor rooftop — a pool by day, Sky Bar by evening — looks out over Biscayne Bay rather than the street grid below. Its restaurant, ADRIFT Mare, run by Michelin-starred chef David Myers, is strong enough to be a dining destination on its own, not just a hotel restaurant you default to out of convenience. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=14979633365157170012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

EAST, Miami is the better fit if you want to be inside the action rather than removed from it — it's built into Brickell City Centre, meaning retail, restaurants, and a movie theatre are literally downstairs, with four pools and a well-regarded rooftop bar, Sugar, that's a legitimate sunset destination even for people not staying at the hotel. It's a more energetic, social base than Brickell Arch's quieter luxury, at a generally more accessible price point. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=12809933495477950732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

Either way, Brickell's real appeal for race week is the contrast: you get Miami's downtown energy during the day, and you're not competing with South Beach's amplified nightlife crowds for a quiet dinner or an early night before a full day back at the circuit.`;

const editorialNote = "Multi-venue experience — originally paired Mandarin Oriental, Miami with EAST, Miami; Mandarin Oriental closed permanently May 2025 and its Brickell Key building was demolished April 2026 (a new Mandarin Oriental on the same site broke ground Oct 2026, completion targeted 2030), confirmed via direct Google Maps listing check 27 Nov 2026, so swapped in Brickell Arch, a Luxury Collection Hotel (1395 Brickell Ave, debuted under the Luxury Collection name Apr 2026 in the former Hotel AKA Brickell building; 25th-floor rooftop pool/Sky Bar over Biscayne Bay; ADRIFT Mare restaurant by Michelin-starred chef David Myers) in its place, 28 Nov 2026. Sourced from Marriott's own property page, Forbes Travel Guide, and Miami New Times' ADRIFT Mare coverage, cross-checked 28 Nov 2026. Brickell Arch rating (4.3/2,530 reviews, place id ChIJ9WF3GoG22YgRXEvIGy5Z4s8) pulled via Google Places API (New) searchText once the project's billing-account link was fixed, 28 Nov 2026 — the API had been returning 403 PERMISSION_DENIED project-wide (billing wasn't linked to the project at all), not a Places-API-specific issue. EAST, Miami unchanged (4.5/4,003 reviews, place id ChIJMUSwboO22YgRDFlX6qQGxrE, via Google Places API (New) searchText, 17 Oct 2026). MULTI_VENUE_RATINGS entry in app/experience/[slug]/page.tsx (venueCount: 2) stays valid as-is.";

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
  .set({ bodyContent, editorialNote })
  .where(eq(experiences.id, row.id));

console.log("Updated bodyContent (added Brickell Arch rating link) and editorialNote.");
await client.end();
process.exit(0);
