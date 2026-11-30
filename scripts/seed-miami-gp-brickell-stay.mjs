import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-brickell-stay-" + Date.now().toString(36);

const bodyContent = `Brickell and Downtown trade South Beach's beachfront energy for something calmer: a genuine financial-district skyline, a shorter walk back to a quiet room after a long day in the heat, and — practically speaking — marginally easier logistics toward the circuit, since you're not funnelling through South Beach's own race-week traffic on top of the general congestion everyone's dealing with.

Brickell Arch, a Luxury Collection Hotel is the pick if you want five-star service and a real sense of occasion alongside the skyline base. It debuted under the Luxury Collection name in April 2026, and its 25th-floor rooftop — a pool by day, Sky Bar by evening — looks out over Biscayne Bay rather than the street grid below. Its restaurant, ADRIFT Mare, run by Michelin-starred chef David Myers, is strong enough to be a dining destination on its own, not just a hotel restaurant you default to out of convenience. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=14979633365157170012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

EAST, Miami is the better fit if you want to be inside the action rather than removed from it — it's built into Brickell City Centre, meaning retail, restaurants, and a movie theatre are literally downstairs, with four pools and a well-regarded rooftop bar, Sugar, that's a legitimate sunset destination even for people not staying at the hotel. It's a more energetic, social base than Brickell Arch's quieter luxury, at a generally more accessible price point. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=12809933495477950732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

Either way, Brickell's real appeal for race week is the contrast: you get Miami's downtown energy during the day, and you're not competing with South Beach's amplified nightlife crowds for a quiet dinner or an early night before a full day back at the circuit.`;

const whyItsSpecial = `South Beach gets the attention during Miami race week, almost by default, because that's where the parties are. What that framing misses is that a lot of race weekend is actually long, hot days at the circuit, and a genuinely restful base to come back to matters as much as proximity to the nightlife scene — maybe more, by Sunday.

Brickell and Downtown solve for that without sacrificing being in the city — you're still in genuine Miami, with a real skyline and strong restaurants, just removed from the specific intensity of South Beach's race-week crowd. It's less about choosing a "quieter" option by default and more about recognizing that not every trip benefits from maximum proximity to the loudest version of the weekend.`;

const insiderTips = [
  "If you're staying in Brickell specifically to avoid South Beach's race-week crowds, confirm your hotel isn't hosting its own large event-week programming — some Brickell properties run their own parties and watch events that can bring a similar crowd density right to your lobby.",
  "EAST Miami's Sugar rooftop bar welcomes non-guests, so even if you're not staying there, it's worth a visit — but expect it to be busy during race week precisely because it's well-known enough to draw outside visitors too.",
];

const whatToAvoid = `Don't assume Brickell's distance from South Beach automatically means a meaningfully shorter commute to the circuit — both neighbourhoods sit roughly similar driving distances from Hard Rock Stadium once you account for the full route, so choose Brickell for its own character, not as a shortcut to the track. And don't book a Brickell hotel expecting South Beach's beach access — this is a financial-district and marina setting, not a beachfront one, so factor that in if ocean access matters to your trip.`;

const practicalInfo = {
  hours: "Standard hotel check-in 3-4pm, check-out 11am-12pm — confirm with your specific property, as race-week policies occasionally shift",
  costRange: "US$350-700+/night during race week depending on property and room type",
  bookingMethod: "Book directly through each hotel's own site for the best cancellation flexibility during a high-demand week, or compare via Booking.com.",
  website: "https://www.marriott.com/en-us/hotels/miald-brickell-arch-a-luxury-collection-hotel-miami/overview, https://www.eastmiami.com",
};

const gettingThere = "Similar overall driving distance to the circuit as South Beach, roughly 30-40 minutes depending on traffic and exact route — see the Getting to Hard Rock Stadium experience elsewhere in this pack for shuttle-and-rail connections.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Brickell & Downtown — The Quieter Base",
      subtitle: "Miami's real skyline, a calmer night, and roughly the same drive to the circuit as South Beach",
      slug,
      experienceType: "accommodation",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Brickell",
      address: "Brickell Arch: 1395 Brickell Ave, Miami, FL 33131. EAST, Miami: 788 Brickell Plaza, Miami, FL 33131.",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Multi-venue experience — originally paired Mandarin Oriental, Miami with EAST, Miami; Mandarin Oriental closed permanently May 2025 and its Brickell Key building was demolished April 2026 (a new Mandarin Oriental on the same site broke ground Oct 2026, completion targeted 2030), confirmed via direct Google Maps listing check 27 Nov 2026, so swapped in Brickell Arch, a Luxury Collection Hotel (1395 Brickell Ave, debuted under the Luxury Collection name Apr 2026 in the former Hotel AKA Brickell building; 25th-floor rooftop pool/Sky Bar over Biscayne Bay; ADRIFT Mare restaurant by Michelin-starred chef David Myers) in its place, 28 Nov 2026. Sourced from Marriott's own property page, Forbes Travel Guide, and Miami New Times' ADRIFT Mare coverage, cross-checked 28 Nov 2026. Brickell Arch rating (4.3/2,530 reviews, place id ChIJ9WF3GoG22YgRXEvIGy5Z4s8) pulled via Google Places API (New) searchText once the project's billing-account link was fixed, 28 Nov 2026 — the API had been returning 403 PERMISSION_DENIED project-wide (billing wasn't linked to the project at all), not a Places-API-specific issue. EAST, Miami unchanged (4.5/4,003 reviews, place id ChIJMUSwboO22YgRDFlX6qQGxrE, via Google Places API (New) searchText, 17 Oct 2026). MULTI_VENUE_RATINGS entry in app/experience/[slug]/page.tsx (venueCount: 2) stays valid as-is.",
      sport: ["formula_one"],
      moodTags: ["luxury"],
      interestCategories: ["sport"],
      pace: "slow",
      physicalIntensity: 1,
      budgetTier: "splurge",
      budgetCurrency: "USD",
      bestSeasons: ["apr", "may"],
      advanceBookingRequired: true,
      availability: "event_adjacent",
      curationTier: "editorial",
      lastVerifiedDate: "2026-11-28",
    })
    .returning({ id: experiences.id, slug: experiences.slug, title: experiences.title, status: experiences.status });

  await db.insert(sportingEventExperiences)
    .values({ experienceId: result.id, sportingEventId: EVENT_ID })
    .onConflictDoNothing();

  console.log("Experience seeded:", result.title, "|", result.id, "|", result.slug);
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
