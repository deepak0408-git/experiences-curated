import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-start-finish-grandstand-" + Date.now().toString(36);

const bodyContent = `Every grandstand at Miami sells you a slice of the lap. This one sells you the whole weekend's emotional arc in a single seat. The Start/Finish Grandstand sits over the pit lane and starting grid on the North Campus, and from here you watch all three days build toward one moment: lights out on Sunday, 20 cars launching off the line into Turn 1 together, the single most chaotic and unpredictable few seconds of the entire race.

What you actually see from here is layered. Friday and Saturday give you the pit lane itself — mechanics working on the cars, drivers walking to and from their garages, the mechanical side of the sport that most grandstands never show you. Saturday's qualifying puts the cars right in front of you under braking as they cross the line on their fastest laps. Then Sunday compounds all of it: the grid forms directly below you, the pre-race ceremony plays out in full view, and the start itself happens close enough that you feel the noise before you process what you're looking at. After 57 laps, the chequered flag falls in the same spot — whoever wins, you watch them take it right in front of you.

The seated area includes a big screen, so you're not purely dependent on sightline for understanding what's happening elsewhere on the circuit — useful here specifically, since this grandstand's view is concentrated on one section of track rather than a sweeping multi-corner vista. Ticket holders also get access to a dedicated fan zone, food and beverage options, and a fan shop built into the North Campus area around the stand, meaning you're not funnelled out to a separate zone between sessions.

The honest tradeoff: this is a premium, high-demand location precisely because the moment it's built around — lights out — only happens once per weekend, for a few seconds. If you're chasing pure racing action across more of the lap, a corner-specific grandstand gives you more sustained wheel-to-wheel moments. If you want the ceremony, the grid, the start, and the finish, with the mechanical build-up on the days before it, this is the one seat on the circuit built entirely around that arc.`;

const whyItsSpecial = `Most of a Grand Prix weekend's genuine drama compresses into about ten real seconds: the lights going out. Every other moment is buildup or aftermath. The Start/Finish Grandstand is the one place on the entire circuit built specifically around that compression — not the fastest corner, not the best overtaking spot, but the one seat with a direct line to the exact moment a race weekend tips from anticipation into action.

It rewards patience across the weekend rather than one big payoff on Sunday alone. Friday's pit lane activity and Saturday's qualifying give you a front-row account of the mechanical and tactical side of the sport that most seats never show, so by the time Sunday's grid forms below you, you've already watched the story leading up to it. That layered build is specific to this one location, and it's why fans who've sat elsewhere at other circuits often name this as the seat they'd choose again.`;

const insiderTips = [
  "Arrive well before lights-out on Sunday, not just before your session start time — the grid formation and pre-race ceremony happen directly below this stand, and that's a genuine part of the experience most grandstands don't offer, so don't miss it by arriving late.",
  "The big screen built into this grandstand matters more here than at most corner-specific stands, since your direct sightline is concentrated on the pit lane and start/finish straight — use it to follow what's happening elsewhere on the lap between the moments the cars pass in front of you.",
];

const whatToAvoid = `Don't choose this grandstand expecting sustained wheel-to-wheel racing throughout the lap — its real strength is the ceremony and the start/finish moments, not ongoing overtaking battles, which you'll get more of from a mid-lap corner grandstand like Turn 18. And don't assume every row in the stand is shaded: only the top rows are covered, so a lower-tier seat here means full exposure to Miami's late-April sun for the entire session, not just part of it.`;

const practicalInfo = {
  hours: "Access on all three days of race weekend — Friday practice, Saturday qualifying, Sunday race (30 Apr – 2 May 2027)",
  costRange: "US$935–1,125 for the 3-day grandstand pass (tier3), per official Miami GP ticketing",
  bookingMethod: "Reserved seating, assigned automatically on purchase — buy directly through the official Miami Grand Prix ticketing site.",
  website: "https://f1miamigp.com/tickets",
};

const gettingThere = "North Campus entrance — see the Getting to Hard Rock Stadium experience elsewhere in this pack for the full route and gate guidance.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Start/Finish Grandstand — Lights Out at Miami",
      subtitle: "The one seat built around the ten seconds that matter most — the standing start",
      slug,
      experienceType: "sports_venue",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Miami Gardens",
      address: "Hard Rock Stadium, 347 Don Shula Dr, Miami Gardens, FL 33056 (North Campus)",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Grounded in the already-seeded circuit_seating_profile row (id dc5b1b15-8850-4b06-aa93-203a4aba7989) and planner_ticket_tier_cost tier3 ($935-1,125, 28 Sep 2026 seeding), per skill §2d — pit lane/grid/Start-Finish straight view, top-rows-covered detail, and TV screen/fan zone/F&B/fan shop inclusions sourced from f1miamigp.com/tickets/grandstands and f1miamiusa.com/en/ticket-info/grandstand-start-and-finish directly in that seeding pass. Supplementary atmosphere detail (grid walk as a separate paid add-on, 2024 attendance ~275k) from f1experiences.com and local10.com, 17 Oct 2026.",
      sport: ["formula_one"],
      moodTags: ["high-energy"],
      interestCategories: ["sport"],
      pace: "moderate",
      physicalIntensity: 2,
      budgetTier: "splurge",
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
