import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-turn1-grandstand-" + Date.now().toString(36);

const bodyContent = `If Start/Finish is the circuit's ceremony, Turn 1 North is where that ceremony turns into actual racing. Twenty cars come off the grid together, run flat into a heavy braking zone at the end of the pit straight, and funnel through Turns 1 to 3 in close formation — and this is where most of a race's first-lap chaos happens, for better or worse, every single year this circuit has run.

The physics of it make Turn 1 a magnet for incident. Cars are at their closest together anywhere on the lap, braking from well over 300 km/h into a tight right-hander, side by side, with drivers who've had maybe two seconds to settle into their actual pace after the standing start. Positions change here more than almost anywhere else on the circuit, and when something goes wrong — a lockup, a miscalculated gap, a car forced onto the escape road — it goes wrong directly in front of this grandstand. You don't need to understand the technical detail of what you're watching to know when you've seen something significant happen; the grandstand reaction tells you before the broadcast replay does.

Beyond the opening-lap drama, Turn 1 continues to matter across the full race distance. It's a natural overtaking zone fed by DRS on the preceding straight, so even well into the race, this is one of the more reliable places on the circuit to watch a genuine passing move develop and complete, rather than a corner cars simply follow each other through single-file.

The grandstand itself sits on the North Campus, with top rows covered against Miami's sun, and carries the same fan-zone, food and beverage, and big-screen inclusions as the other North Campus premium grandstands. For 2027, it's presented under the Cadillac name as the team enters the grid, giving the section a bit of extra atmosphere tied to the newest constructor on the calendar.`;

const whyItsSpecial = `A Grand Prix has one truly unscripted moment every race, and it happens in the first few seconds after lights out, almost always resolving itself by the time cars reach Turn 3. Turn 1 North puts you directly in the path of that moment, year after year, in a way that no amount of broadcast coverage quite replicates — television gives you the best camera angle, but it can't give you the sound, the collective intake of breath from thousands of people around you, or the three-dimensional sense of how close these cars actually run to each other under braking.

It's also a corner that keeps paying off well past lap one. The DRS-fed overtaking zone here means Turn 1 stays relevant for the full 57 laps, not just the opening sprint — which is more than most "first corner" grandstands at other circuits can promise once the initial chaos settles.`;

const insiderTips = [
  "The reaction of the crowd around you at Turn 1 is often a faster signal than the big screen that something's happened on the opening lap — watch the stand, not just the track, in those first few seconds after lights out.",
  "Turn 1's overtaking opportunities don't stop after lap one — the DRS zone feeding into this braking area stays active for the whole race, so it's worth staying engaged here through the mid-race laps rather than treating the opening sequence as the only payoff.",
];

const whatToAvoid = `Don't expect a calm, settled view of a technical corner being driven cleanly — Turn 1's defining character is contact, lockups, and cars running wide onto the escape road, which means your sightline on any given lap can be partially obstructed by an incident rather than a clean racing line. And don't book this grandstand assuming you'll see the race's full technical complexity — Turn 1 shows you braking and positioning, not the elevation-change precision driving of the stadium section further round the lap, which is a genuinely different kind of racing to watch.`;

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
      title: "Turn 1 North Grandstand — First-Corner Chaos",
      subtitle: "Where every opening lap gets decided — close-packed braking into Turns 1-3",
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
      editorialNote: "Grounded in the already-seeded circuit_seating_profile row (id d8712b3f-9e75-434f-b128-1268e4689be6) and planner_ticket_tier_cost tier3 ($935-1,125, 28 Sep 2026 seeding), per skill §2d — Turns 1-3 braking-zone view, top-rows-covered, Cadillac 2027 presenting sponsor, and TV/fan zone/F&B inclusions sourced from f1miamigp.com/tickets/grandstands and f1miamiusa.com/en/ticket-info/grandstand-turn-1-2 in that seeding pass. DRS/overtaking-zone context from formula1.com circuit materials and f1da.beehiiv.com sector breakdown, 17 Oct 2026.",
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
