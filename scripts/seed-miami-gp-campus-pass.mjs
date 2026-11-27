import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-campus-pass-" + Date.now().toString(36);

const bodyContent = `Campus Pass is Miami's General Admission ticket, and it's worth understanding what that actually means at this specific circuit before assuming it's the budget-compromise option. There's no assigned seat, and you're standing rather than sitting for most of the day, but the eight viewing zones built into the GA experience cover a genuinely wide spread of the lap — this isn't a single fenced patch of grass with a distant view of one corner.

The standout GA vantage point, by most independent accounts, sits along the straight between Turns 8 and 11, where you get a flat-out, high-speed view with real duration — you're not watching cars flash past for half a second, you're watching a sustained run. Individual spots at Turn 5 and Turns 11-12 add technical-corner viewing to the mix, and Hard Rock Stadium's own 300-level concourse gives GA ticket holders an elevated view across the Start/Finish straight and Turns 4-5 and 17-18 — a genuinely different vantage, from height rather than trackside, that most GA tickets at other circuits don't offer at all.

Beyond the viewing platforms, Campus Pass includes access to the Team Village (built into the actual football field), an expanded Fan Zone, and more than 100 food and beverage outlets spread across the grounds — meaning the day isn't purely about finding a spot and staying put. You can genuinely wander, which a fixed grandstand doesn't let you do.

The honest tradeoff is comfort and certainty. You're on your feet, uncovered, and competing with everyone else on an 8-zone general admission ticket for the better sightlines at the busier viewing points — arriving early on the days that matter to you is not optional if a specific zone's good spots are the goal.`;

const whyItsSpecial = `General admission tickets at most sports venues are a compromise — you get in the door, and that's the whole promise. Miami's Campus Pass is built with more intention than that: eight distinct zones, a genuinely strong flat-out straight (Turns 8-11), an elevated stadium-concourse option, and a Team Village built right into the football field itself.

It rewards fans who want to move through a race weekend rather than plant themselves in one seat for three days. You lose the guarantee of a specific sightline, but you gain the freedom to chase whichever part of the lap looks most alive on a given day — a genuinely different kind of race-day experience from the fixed-seat alternative, not simply a cheaper version of it.`;

const insiderTips = [
  "The Turns 8-11 straight is widely considered one of the best General Admission viewing points on the entire circuit — if you only prioritize one GA zone across the weekend, start there rather than wherever you happen to walk in first.",
  "Hard Rock Stadium's 300-level concourse gives Campus Pass holders an elevated view most GA tickets never offer — worth a visit even if you plan to watch most of the race from ground level elsewhere, since the height changes how much of the lap you can actually follow at once.",
];

const whatToAvoid = `Don't assume you can claim a spot at the busiest GA zones (the Turns 8-11 straight especially) by arriving at a normal pre-session time — these fill early on race day specifically, and a late arrival means settling for a lesser zone regardless of how much the ticket itself cost. And don't plan your whole day around standing in one GA zone from gates-open to chequered flag — part of the real value of this ticket is the freedom to move between zones, and staying static all day gives up exactly what makes Campus Pass different from a fixed grandstand.`;

const practicalInfo = {
  hours: "Access on all three days of race weekend — Friday practice, Saturday qualifying, Sunday race (30 Apr – 2 May 2027)",
  costRange: "US$650 for the 3-day General Admission pass (tier1), per official Miami GP ticketing",
  bookingMethod: "No assigned seat — general admission access to all 8 Campus zones, plus Team Village, Fan Zone, and 100+ F&B outlets. Buy directly through the official Miami Grand Prix ticketing site.",
  website: "https://f1miamigp.com/tickets",
};

const gettingThere = "Multiple campus entrances — see the Getting to Hard Rock Stadium experience elsewhere in this pack for the full route and gate guidance.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Campus Pass — Miami's General Admission",
      subtitle: "Eight viewing zones, a Team Village on the football field, and the circuit's best-rated GA straight",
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
      editorialNote: "Grounded in the already-seeded circuit_seating_profile row (id 09b80c6c-19ac-45cd-adea-c27010540b61) and planner_ticket_tier_cost tier1 ($650, 28 Sep 2026 seeding), per skill §2d — 8-zone GA structure, Team Village/Fan Zone/100+ F&B inclusions sourced from f1miamigp.com/tickets/campus-pass and f1miamiusa.com/en/ticket-info/general-admission-campus-pass; turn-specific GA viewing detail (Turns 8-11 straight, Turn 5, Turns 11-12, Stadium 300-level views) sourced to the independent, confirmed-reliable oversteer48.com/campus-pass-f1-miami-general-admission, all per that original seeding pass's sourceNote.",
      sport: ["formula_one"],
      moodTags: ["high-energy"],
      interestCategories: ["sport"],
      pace: "active",
      physicalIntensity: 4,
      budgetTier: "budget",
      budgetCurrency: "USD",
      bestSeasons: ["apr", "may"],
      advanceBookingRequired: false,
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
