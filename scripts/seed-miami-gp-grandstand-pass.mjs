import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-grandstand-pass-" + Date.now().toString(36);

const bodyContent = `Every other grandstand ticket at Miami commits you to one view for the whole weekend. The Grandstand Pass is the one product that doesn't — it moves you across three different sections of the circuit over the three days, and understanding how that rotation works is the whole point of choosing it.

The pass grants access to the Turn 1-3 zone, the Marina Grandstand area around Turns 6-8, and the Turn 17-19 zone, with your actual seat reassigned within each visited section — so you're not wandering between generic viewing areas, you get a real reserved seat at each stop. In practice, that means you could watch Friday practice from the technical Turn 1-3 braking zone, shift to the Marina's water-adjacent view of the mid-lap technical sequence for Saturday qualifying, and finish the weekend at Turn 18's fast-exit overtaking zone for Sunday's race — three genuinely different characters of racing across three days, rather than the same sightline repeated.

This is the pass to choose if you're newer to Formula 1 and not yet sure which kind of corner you actually prefer watching, or if you're the type of fan who finds a static seat for three straight days restrictive regardless of how good the view is. The tradeoff is logistical: each day means relocating to a different part of the circuit rather than settling into one spot, and the official seeding on this ticket type is honest about coverage being inconsistent — some of the sections it rotates through are partially covered, others aren't, and there's no single answer to "will I be in the shade" the way there is with a fixed grandstand.

Priced in the same tier as the Beach and Marina Grandstands, it's a genuinely different kind of ticket rather than a cheaper or more expensive version of a fixed seat — the value proposition is variety, not economy.`;

const whyItsSpecial = `Formula 1's circuits each have a personality built from several very different corners, and most fans who buy one fixed grandstand only ever experience one of those personalities across an entire weekend. The Grandstand Pass is Miami's answer to that limitation — a single ticket that actually moves you through three distinct sections of a circuit that was designed, from the start, to feel like two different races stitched into one lap.

It's a product built for curiosity rather than optimization. If your goal is the single best possible seat for the race itself, a fixed grandstand like Turn 18 will beat it. If your goal is actually understanding what makes this circuit's layout interesting — the fast sector against the technical stadium maze — nothing else on sale gives you that comparison from inside the stands themselves.`;

const insiderTips = [
  "Plan which section you want for which day in advance — the pass grants rotation across three zones, but you'll get the most out of it by deliberately pairing a session type (practice, qualifying, race) with the corner character that suits it, rather than leaving the assignment to chance.",
  "Because coverage varies across the three zones this pass rotates through, pack for full sun exposure on any given day rather than assuming the protection you might get from one specific grandstand — there's no single honest shade answer for this ticket type.",
];

const whatToAvoid = `Don't buy this pass expecting the same seat each day — the entire point is that it moves you between three different zones, and if settling into one familiar spot for the whole weekend matters to you, a fixed grandstand like Start/Finish or Turn 18 will suit you better. And don't assume this is a budget option — it sits in the same tier2 price band as the fixed Marina and Beach grandstands, so you're paying for variety, not for a discount.`;

const practicalInfo = {
  hours: "Access on all three days of race weekend, with your section rotating across Turn 1-3, Marina (Turns 6-8), and Turn 17-19 zones — Friday practice, Saturday qualifying, Sunday race (30 Apr – 2 May 2027)",
  costRange: "US$845 for the 3-day rotating pass (tier2), per official Miami GP ticketing",
  bookingMethod: "Reserved seating within each visited zone, assigned automatically — buy directly through the official Miami Grand Prix ticketing site.",
  website: "https://f1miamigp.com/tickets",
};

const gettingThere = "Entry gate depends on which zone you're visiting that day — see the Getting to Hard Rock Stadium experience elsewhere in this pack for the full gate guidance by section.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "The Grandstand Pass — One Ticket, Three Views",
      subtitle: "A single ticket that rotates you through three circuit zones across race weekend",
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
      editorialNote: "Grounded in the already-seeded circuit_seating_profile row (id 8b1645d8-aa81-40b8-a676-40b33aa82bcd) and planner_ticket_tier_cost tier2 ($845, 28 Sep 2026 seeding), per skill §2d — the 3-zone rotation (Turn 1-3 / Marina Turns 6-8 / Turn 17-19), reserved-seat-within-each-zone structure, and the deliberately-NULL coverage field (no single honest shade answer across 3 physically different venues) sourced directly from f1miamigp.com/tickets/grandstands in that seeding pass.",
      sport: ["formula_one"],
      moodTags: ["practical"],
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
