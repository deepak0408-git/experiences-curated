import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-everglades-" + Date.now().toString(36);

const bodyContent = `An hour from Miami, the entire landscape changes completely — concrete and traffic give way to sawgrass prairie stretching to the horizon, and the Everglades remind you that South Florida was wilderness before it was a race calendar stop. If race weekend leaves you a genuinely free day, this is the one trip that shows you a version of Florida with absolutely nothing to do with the circuit, the beach, or the nightlife.

The Anhinga Trail is the single best starting point for a first visit: a short, roughly 0.8-mile boardwalk loop near the Royal Palm Visitor Center, just past the main Homestead entrance, running along part of Taylor Slough. Alligators here are genuinely accustomed to foot traffic and often rest close to the boardwalk itself, alongside turtles and the trail's namesake anhinga birds — it's a remarkably easy, low-effort way to see real Everglades wildlife up close without a boat or a guide.

For an airboat ride specifically, the detail worth knowing is that this isn't as simple as "book any airboat tour near the Everglades." Some airboat operators run inside the actual national park boundary under official park authorization, with the fee included in standard park admission; others operate exclusively on private land adjacent to the park, outside its jurisdiction entirely. If riding an airboat matters to your visit, confirm directly with whichever operator you're considering whether their route actually enters the park or stays on private land nearby — the wildlife and scenery differ, and so does the pricing structure.

As of January 2026, a new rule affects international visitors specifically: every non-US resident aged 16 or older pays an additional $100 nonresident fee on top of the standard park pass (US$35 for a 7-day private vehicle pass), unless you hold an Annual or America the Beautiful Pass. This is new enough that a lot of people planning a 2027 visit won't have heard about it, so budget for it if you're flying in internationally for the race. No cash is accepted anywhere in the park — passes are bought online via Recreation.gov or at the gate by card.`;

const whyItsSpecial = `A Grand Prix weekend is, by design, an intensely manufactured experience — temporary grandstands, closed car parks turned into a racetrack, a schedule built entirely around three specific days. The Everglades is the exact opposite of that: a genuinely ancient, functioning ecosystem that's been here for millennia and will remain exactly as it is long after this race weekend is forgotten.

That contrast is worth experiencing deliberately, not just as a generic "nature day trip" tacked onto a race itinerary. An hour outside the noise and structure of race week, watching an alligator that couldn't care less about Formula 1 rest a few feet from a boardwalk, is a genuinely different register of Florida than anything else on this list — and that's precisely the point of including it.`;

const insiderTips = [
  "Visit on a cool, sunny day if seeing alligators is your priority — they bask more visibly on the boardwalk and nearby pavement in cooler weather, and are harder to spot when it's hot and they're submerged for relief.",
  "If you're flying in internationally, budget for the new $100 nonresident fee that took effect 1 January 2026 (on top of the standard $35 vehicle pass) — it's recent enough that a lot of visitors planning ahead for 2027 won't have factored it in yet.",
];

const whatToAvoid = `Don't assume every airboat tour advertised near "the Everglades" actually operates inside the national park — some run exclusively on private land outside the park boundary, which is a genuinely different experience and regulatory situation, so confirm the operator's actual route before booking if that distinction matters to you. And don't bring cash expecting to pay at the gate — the park accepts no cash at all, so buy your pass online via Recreation.gov in advance or have a card ready.`;

const practicalInfo = {
  hours: "Homestead entrance/Ernest F. Coe Visitor Center area open 24/7; visitor center hours roughly 9am-5pm (wet season, Apr-Oct) or 8am-5pm (dry season, Nov-Mar), seasonal/staffing dependent",
  costRange: "US$35 for a 7-day private vehicle pass (2026 rate); additional $100 nonresident fee for non-US residents aged 16+ as of 1 Jan 2026, unless holding an Annual/America the Beautiful Pass",
  bookingMethod: "Buy park passes online via Recreation.gov or by card at the entrance gate — no cash accepted anywhere in the park.",
  website: "https://www.nps.gov/ever, https://www.recreation.gov/gateways/2677",
};

const gettingThere = "Roughly 1 hour drive from Miami to the main Homestead entrance; no direct public transit, a rental car or organized tour with transport is the practical option for a day trip during race week.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Everglades National Park — One Hour Out",
      subtitle: "Alligators on the boardwalk, sawgrass to the horizon, and a new fee rule worth knowing about",
      slug,
      experienceType: "day_trip",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Everglades",
      address: "40001 State Rd 9336, Homestead, FL 33034",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Corrected 29 Nov 2026 — this script originally claimed 'Google Places rating not applicable' for national park destinations, but the founder found a real, live Everglades National Park listing on Google Maps (4.6/13,538 reviews) that the original seeding pass never actually checked via the Places API before writing that assumption into the editorial note. Verified directly 29 Nov 2026: Everglades National Park, place id ChIJ2wVsejCo0IgRlzEvdlY-4A8, rating 4.6, 13,538 reviews, businessStatus OPERATIONAL, via Google Places API (New) searchText — matches the founder's screenshot exactly. Anhinga Trail detail, airboat inside-park-vs-private-land distinction, and entrance fees (incl. new 2026 $100 nonresident fee) sourced from fodors.com, nps.gov's official fees and hours pages, and sharkvalleytramtours.com, cross-checked 17 Oct 2026. Airboat location nuance flagged honestly in body copy given explicit source disagreement, per skill §1's conflict-flagging rule.",
      sport: ["formula_one"],
      moodTags: ["adventure", "nature"],
      interestCategories: ["nature", "adventure"],
      pace: "moderate",
      physicalIntensity: 3,
      budgetTier: "moderate",
      budgetCurrency: "USD",
      bestSeasons: ["apr", "may"],
      advanceBookingRequired: false,
      availability: "perennial",
      curationTier: "editorial",
      lastVerifiedDate: "2026-11-29",
      googleMapsRating: "4.6",
      googleMapsReviewCount: 13538,
      googleMapsUrl: "https://maps.google.com/?cid=1143982846423019927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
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
