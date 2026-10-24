import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-hospitality-tier-" + Date.now().toString(36);

const bodyContent = `Miami runs five distinct hospitality products in its top price tier, and the real decision isn't whether to go premium — it's which kind of premium actually fits what you want from the weekend, because these five venues are genuinely different experiences, not five price points on the same product.

The MSC Yacht Club is the most architecturally distinct of the five: a five-level, superyacht-inspired structure built in the Marina, with panoramic views across Turns 5-9, on-board dining, and all-inclusive beer, wine, and sparkling service. It's the pick if you want the sensation of premium hospitality to feel like an event in its own right, not just a very good seat.

The 72 Club sits inside the stadium itself, podium-adjacent, with views of Turns 3-4 and the podium celebrations directly below — the pick if watching the actual trophy ceremony matters to you as much as the race. Turn 18 Club offers private, climate-controlled sub-areas under the grandstand's canopy roof, each with its own seating and a TV, looking out over the Turns 17-19 overtaking zone — a genuinely good racing view wrapped in hospitality service, for fans who don't want to sacrifice sightline for comfort.

Hard Rock Beach Club Deck is the outlier: an open-air trackside day club with pools, a huge videoboard, individually reservable daybeds, and live music, overlooking Turns 11-14. It's priced lower than the other four for a reason — general venue access isn't assigned seating, so it trades some of the other venues' structure for a more social, beach-club atmosphere.

And then there's Paddock Club, Miami's flagship for 2027, expanded to over 9,000 guests across 305,000 square feet — four internal venues (Casa Tua Trackside Club, The Rooftop Club, MIA Club, and Private Suites) spanning climate-controlled indoor spaces and shared open-air balconies directly above the pits, from the starting grid through Turn 1. This is the tier most F1 fans picture when they hear "hospitality" — pit lane walks, track tours, and the widest range of food and beverage service of any product at the circuit.`;

const whyItsSpecial = `Most circuits sell "premium hospitality" as a single tier with one flavor: better food, a nicer seat, maybe an open bar. Miami genuinely diversified it — a yacht-club structure, a podium-side club, a canopy-covered racing box, a beach-club day pass, and a 9,000-guest flagship paddock experience are five fundamentally different ways to spend a race weekend, not five variations on the same idea.

That range matters because "premium" means different things to different people. Some want the social spectacle of the Yacht Club or Beach Club Deck. Some want the purest possible racing view with comfort layered on top, which Turn 18 Club delivers better than anywhere else in this tier. Understanding the real differences between these five products, rather than treating "hospitality" as one undifferentiated price bracket, is what actually determines whether the money was well spent.`;

const insiderTips = [
  "If podium celebrations matter to you as much as the race itself, 72 Club is the only one of the five hospitality products built specifically around that view — the other four prioritize different sections of track entirely.",
  "Hard Rock Beach Club Deck is priced meaningfully below the other four hospitality products for a specific reason: general access isn't assigned seating. Reserve a daybed individually in advance if a guaranteed spot matters to you, rather than assuming the ticket alone secures one.",
];

const whatToAvoid = `Don't assume all five products in this tier include the same level of service just because they're priced in the same band — Paddock Club's four internal venues range from $13,500 to $16,500 on their own, genuinely different from the Beach Club Deck's $1,500 day-club access, so read what's actually included rather than treating "hospitality" as one uniform purchase. And don't book Turn 18 Club or 72 Club expecting open-air beach-club energy — both are structured, climate-controlled environments built around a specific sightline, a different atmosphere entirely from the Yacht Club or Beach Club Deck.`;

const practicalInfo = {
  hours: "Access on all three days of race weekend — Friday practice, Saturday qualifying, Sunday race (30 Apr – 2 May 2027)",
  costRange: "US$1,500–16,500 across the 5 products in this tier (3-day access) — Hard Rock Beach Club Deck from $1,500; MSC Yacht Club, 72 Club, Turn 18 Club from $3,800-8,000; Paddock Club from $13,500-16,500 depending on internal venue",
  bookingMethod: "Reserved seating/access varies by product — buy directly through the official Miami Grand Prix hospitality ticketing site.",
  website: "https://f1miamigp.com/tickets, https://f1miamigp.com/general/2027-paddock",
};

const gettingThere = "North Campus (Paddock Club, 72 Club), Marina (MSC Yacht Club), West Campus (Turn 18 Club), and Beach zone (Hard Rock Beach Club Deck) — see the Getting to Hard Rock Stadium experience elsewhere in this pack for gate guidance by location.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Miami's Premium Hospitality Tier",
      subtitle: "Five genuinely different ways to go premium — from a stadium yacht club to the 9,000-guest Paddock Club",
      slug,
      experienceType: "sports_venue",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Miami Gardens",
      address: "Hard Rock Stadium, 347 Don Shula Dr, Miami Gardens, FL 33056",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Grounded in the 5 already-seeded circuit_seating_profile hospitality rows (MSC Yacht Club efac8ccb-b66b-4055-95ab-90134708ba63, 72 Club e7ced5a2-5bda-4e60-9909-fa37fc618e44, Turn 18 Club 8f141083-91ce-4d5e-a66c-2eabb48c986b, Hard Rock Beach Club Deck 55c6b940-31f2-42d6-b2bd-47c1d803b924, Paddock Club 0ae62955-1d38-427d-a466-0a5b3fa17483) and planner_ticket_tier_cost tier4 ($4,250-16,500, 28 Sep 2026 seeding), per skill §2d — all venue descriptions, coverage, and pricing sourced directly from f1miamigp.com/tickets/hospitality, f1miamigp.com/general/2027-paddock, oversteer48.com/miami-f1-hospitality-yacht-club-paddock-club, and motorsport.com's Paddock Club 2027 expansion coverage in that seeding pass. Combined into ONE experience covering all 5 hospitality products per founder decision 17 Oct 2026 — reads as one buying decision (which level) not which individual venue.",
      sport: ["formula_one"],
      moodTags: ["luxury"],
      interestCategories: ["sport"],
      pace: "slow",
      physicalIntensity: 1,
      budgetTier: "luxury",
      budgetCurrency: "USD",
      bestSeasons: ["apr", "may"],
      advanceBookingRequired: true,
      availability: "event_only",
      curationTier: "editorial",
      lastVerifiedDate: "2026-10-17",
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
