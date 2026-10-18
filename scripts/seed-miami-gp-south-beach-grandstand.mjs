import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-south-beach-grandstand-" + Date.now().toString(36);

const bodyContent = `Despite the name, this has nothing to do with Miami's actual beach — "Beach" here refers to the section of the circuit, a stretch running past Turns 11 and 12 where cars arrive hard on the brakes after a high-speed run and fight through a tight, technical sequence. South Beach Grandstand is one of two near-identical stands covering this exact zone (its twin, North Beach, sits right alongside it), and together they're consistently rated among the better value seats on the circuit for anyone who wants real racing rather than ceremony.

The appeal of this section is braking-zone drama at a fast-approach speed. Cars are still carrying real pace when they reach Turn 11, which means the margin for error is tighter than in the slower technical corners — overtaking attempts here are higher-risk, and lockups or defensive moves that go slightly wrong tend to happen right in front of you rather than somewhere else on the lap. It's a genuinely good vantage point if you want to watch wheel-to-wheel racing rather than just a procession of cars through a corner.

South Beach specifically carries a few more covered rows than its North Beach twin — roughly the top 15 rows sit under the roof here, compared to about 12 at North Beach — which makes it the marginally better pick if shade matters to you and the two stands are otherwise priced the same. Both are bleacher-style bench seating without individual cupholders or backrests except in the very top row, so pack accordingly if a multi-hour sit is a concern.

Presented under the Verizon name for 2027, this grandstand sits in the tier2 pricing band alongside its twin and the Marina Grandstand further round the lap — a genuinely strong-value entry point if your priority is close, technical racing over the ceremony of Start/Finish or the chaos of Turn 1.`;

const whyItsSpecial = `Turn 1 gets the first-lap headlines and Start/Finish gets the ceremony, but corner-for-corner, the Beach sequence at Turns 11-12 is where a lot of the race's real racecraft plays out — drivers managing tyre wear, defending a position under pressure, timing a move at a point in the lap where the margin for error is genuinely tight.

South Beach's extra covered rows make it the sharper pick of the twin stands here, a small, practical edge that matters across a long, hot Florida afternoon even though the view itself is functionally identical to North Beach. It's the kind of detail that doesn't show up on a seating chart until you're already sweating in an uncovered row two hours into the session.`;

const insiderTips = [
  "If you're choosing between South Beach and North Beach Grandstands and the price is the same, take South Beach — it has roughly 15 covered rows compared to North Beach's 12, a real difference across a multi-hour Florida afternoon.",
  "This section rewards patience more than Turn 1 does — the drama here tends to build across a stint as tyres wear down, rather than resolving itself in the first few seconds of the race, so don't expect instant action the moment you sit down.",
];

const whatToAvoid = `Don't confuse this grandstand's name with Miami's actual South Beach neighbourhood — it's purely a circuit section name, roughly 20+ miles from the real beachfront, and there's no coastal view or beach access from this seat. And don't assume bench seating here comes with any padding or backrest below the top row — these are genuine bleacher benches, so bring your own cushion if a multi-hour sit on hard aluminium isn't something you want to discover mid-race.`;

const practicalInfo = {
  hours: "Access on all three days of race weekend — Friday practice, Saturday qualifying, Sunday race (30 Apr – 2 May 2027)",
  costRange: "US$700 for the 3-day grandstand pass (tier2), per official Miami GP ticketing",
  bookingMethod: "Reserved seating, assigned automatically on purchase — buy directly through the official Miami Grand Prix ticketing site.",
  website: "https://f1miamigp.com/tickets",
};

const gettingThere = "West Campus / Beach zone entrance — see the Getting to Hard Rock Stadium experience elsewhere in this pack for the full route and gate guidance.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "South Beach Grandstand — Trackside on the Water",
      subtitle: "Close, technical racing at Turns 11-12 — the better-covered half of the circuit's best-value twin stands",
      slug,
      experienceType: "sports_venue",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Miami Gardens",
      address: "Hard Rock Stadium, 347 Don Shula Dr, Miami Gardens, FL 33056 (West Campus)",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Grounded in the already-seeded circuit_seating_profile rows for South Beach (id 99b75e9a-72c2-4d1a-85bd-b86156a8ea29) and North Beach (id 420aca05-ac1c-4ed9-81c2-09c85d295178) Grandstands and planner_ticket_tier_cost tier2 ($700, 28 Sep 2026 seeding), per skill §2d — Turns 11-12 view, ~15-vs-~12 covered-row comparison, bleacher-bench seating detail, and Verizon 2027 presenting sponsor sourced from f1miamigp.com/tickets/grandstands, f1miamiusa.com/en/ticket-info/grandstand-south-beach(+covered)/grandstand-north-beach, and oversteer48.com/beach-grandstand-miami-f1 in that seeding pass. North Beach deliberately folded in as sibling mention per founder decision 17 Oct 2026, not seeded as a separate experience.",
      sport: ["formula_one"],
      moodTags: ["high-energy"],
      interestCategories: ["sport"],
      pace: "moderate",
      physicalIntensity: 2,
      budgetTier: "moderate",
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
