import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const bodyContent = `Key Biscayne is the choice for anyone who wants genuine distance from race week's noise without sacrificing a proper beach stay. It's an island, connected to the mainland by a single causeway, which gives it a built-in separation from the crowd-driven energy of South Beach or the party scene wrapped around Fan Fest — a genuinely different register of trip than staying somewhere in the thick of it.

The Ritz-Carlton Key Biscayne is the anchor property here, a beachfront resort at 455 Grand Bay Drive with direct beach access, two outdoor pools, and the kind of full-service amenity list — an oceanfront restaurant (Lightkeepers), a Mexican spot (Cantina Beach), a Cuban-inspired lounge (Rumbar), a proper spa, and tennis courts — that makes it a legitimate destination even if you never set foot near a Formula 1 car all weekend. Race weeks here have historically come with their own hotel programming, so it's worth checking directly with the property for anything scheduled around your dates rather than assuming it's purely a quiet retreat. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=953137527109230603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

Silver Sands Beach Resort is the honest budget alternative if you want the same island separation without the Ritz-Carlton's price tag. It's a small, older beachfront motel at 301 Ocean Drive — basic rooms, an outdoor pool, no resort-level amenities or dining — but it puts you on Key Biscayne itself for a fraction of the cost, which matters if the island's quiet is what you're actually paying for rather than a specific level of luxury. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=12196023435958996948&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

The tradeoff is real either way: Key Biscayne sits further from the circuit than South Beach or Brickell, and the single-causeway access means your commute route is less flexible — there's effectively one way on and off the island, which can matter on the busiest traffic days. If your priority is genuinely stepping away from the race-week atmosphere between sessions, that tradeoff is worth making. If you want to be in the middle of things, this isn't the base for that.`;

const whyItsSpecial = `Most race-week accommodation advice assumes you want to be as close as possible to the action, at all times, for the whole trip. Key Biscayne is worth considering specifically because it rejects that assumption — it's a genuine retreat option, an island with its own slower rhythm, for travellers who want the race itself without the race week atmosphere following them back to their room every night.

That's a real, specific kind of trip, not a compromise. A beachfront Ritz-Carlton with its own restaurants, pools, and spa gives you somewhere worth staying on its own terms, independent of the Grand Prix happening across the bay — which is a different value proposition than South Beach or Brickell's proximity-driven logic entirely. And the island's appeal isn't locked to a luxury price point either: Silver Sands puts you on the same quiet stretch of sand for a fraction of the cost, if separation from the race-week noise is what you actually want rather than a specific tier of hotel.`;

const whatToAvoid = `Don't choose Key Biscayne assuming it's a quick hop from the circuit — it's genuinely one of the further-out bases among Miami's main race-week neighbourhoods, and the single causeway access means there's no alternate route if that road is congested. And don't book here expecting walkable access to Fan Fest or South Beach's race-week events — this is a deliberately separate, calmer part of Miami, and treating it as a base for nightly trips into the thick of race week defeats the purpose of choosing it. And don't book Silver Sands expecting Ritz-Carlton-adjacent amenities at a discount — it's a genuinely basic, older motel-style property, not a budget version of the resort experience, so set expectations accordingly.`;

const practicalInfo = {
  hours: "Standard hotel check-in 3-4pm, check-out 11am — confirm with your specific property, as race-week policies occasionally shift",
  costRange: "US$500-900+/night at the Ritz-Carlton during race week depending on room type; Silver Sands runs well below that, a genuine budget option on the same island.",
  bookingMethod: "Book directly through each hotel's own site for the best cancellation flexibility during a high-demand week.",
  website: "https://www.ritzcarlton.com/en/hotels/miakb-the-ritz-carlton-key-biscayne-miami, https://www.silversandsbeachresort.com",
};

const address = "The Ritz-Carlton Key Biscayne: 455 Grand Bay Dr, Key Biscayne, FL 33149. Silver Sands Beach Resort: 301 Ocean Dr, Key Biscayne, FL 33149.";

const editorialNote = "Multi-venue experience, converted from single-venue 28 Nov 2026 — added Silver Sands Beach Resort (301 Ocean Dr, 4.1/433 reviews, place id ChIJZzwlLG7K2YgR1M-snLL6QKk) as an honest budget-tier alternative alongside The Ritz-Carlton Key Biscayne, Miami (4.5/2,960 reviews, place id ChIJ4YDtI2zK2YgRC6Bw7Yc5Og0), both via Google Places API (New) searchText, 17 Oct 2026 (Ritz-Carlton) and 28 Nov 2026 (Silver Sands). Coral Reef at Key Biscayne (303 Galen Dr) was considered and ruled out — confirmed via web research 28 Nov 2026 to be a residential apartment/condo complex, not a hotel. Silver Sands is a genuinely basic, older beachfront motel (Time Out calls it 'a sleepy 1950s motel'), honestly flagged in whatToAvoid as not a discount version of the Ritz-Carlton experience. Ritz-Carlton amenities (beachfront, 2 pools, Lightkeepers/Cantina Beach/Rumbar dining, spa, tennis) sourced from hotels.com and travelocity.com listings, cross-checked 17 Oct 2026. Race-week hotel programming referenced generally per blacklane.com's Miami GP survival guide noting the property runs race-themed events in some years — not independently confirmed for 2027, flagged honestly in body copy as something to check directly. MULTI_VENUE_RATINGS entry required in app/experience/[slug]/page.tsx with venueCount: 2 — added 28 Nov 2026. googleMapsRating/googleMapsReviewCount/googleMapsUrl top-level fields nulled per skill §2c (multi-venue experiences never get a single top-line rating).";

const [row] = await db
  .select({ id: experiences.id, title: experiences.title })
  .from(experiences)
  .where(eq(experiences.slug, "miami-gp-key-biscayne-stay-mvcm12yj"));

if (!row) {
  console.log("Row not found by slug — aborting, no changes made.");
  process.exit(1);
}

console.log("Found:", row.title, "|", row.id);

await db
  .update(experiences)
  .set({
    bodyContent,
    whyItsSpecial,
    whatToAvoid,
    practicalInfo,
    address,
    editorialNote,
    googleMapsRating: null,
    googleMapsReviewCount: null,
    googleMapsUrl: null,
    lastVerifiedDate: "2026-11-28",
  })
  .where(eq(experiences.id, row.id));

console.log("Updated to multi-venue: added Silver Sands Beach Resort, nulled top-level googleMaps fields.");
await client.end();
process.exit(0);
