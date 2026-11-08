import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-turn18-grandstand-" + Date.now().toString(36);

const bodyContent = `By the time cars reach Turn 18, they've already survived the stadium maze's tightest, most technical stretch and are about to launch onto the second-fastest straight on the entire circuit. That combination — a slow, technical corner feeding directly into serious acceleration — makes Turn 18 one of the most reliable overtaking zones at Miami, and this grandstand sits right on top of it.

What you're watching here is a braking-and-exit battle rather than the high-speed drama of Turn 1. Cars arrive from the tight Turns 17 sequence, carrying different amounts of grip and tyre wear depending on how their stint has gone, and the driver who exits Turn 18 cleanest typically carries that advantage all the way down the following straight. It's a corner where strategy and tyre management show up visibly, not just in the timing screens — you can watch a car that's been struggling all race suddenly find a gap here because a rival locked up or ran wide.

The grandstand itself is in the West Campus, with the roof covering roughly the back third of the stand — rows further forward are exposed to the sun, so where you sit within the section genuinely changes your afternoon. The view takes in the final meaningful section of the lap before cars complete their circuit, plus sightlines into pit lane entry, giving you a sense of strategy calls (pit stops, tyre changes) as well as pure racing.

Because it's positioned late in the lap, Turn 18 also tends to be where the most consequential overtakes of a race actually land — not necessarily the most frequent, but often the ones that decide a position for the remaining laps, since there's limited track left afterward for a response.`;

const whyItsSpecial = `A lot of circuits have one genuinely great overtaking corner and everywhere else is procession. Miami has built in a second-sector maze specifically to set up Turn 18 as the payoff — slow in, fast out, with just enough track remaining afterward that an overtake here tends to stick rather than get immediately reversed on the next straight.

What makes it worth the ticket is the pairing of technical complexity with consequence: you're watching a car execute a precise, low-speed exit, and 400 metres later you're watching whether the pass they completed actually holds. Few grandstands let you watch both the technique and its outcome in the same sightline.`;

const insiderTips = [
  "Sit as far back in this grandstand as you can — the roof covers roughly the top third of rows, and front rows get full sun exposure for the entire session in Miami's late-April heat.",
  "Watch pit lane entry from here as well as the corner itself — because Turn 18 sits close to where cars peel off for a pit stop, you'll often see strategy calls play out in real time, not just on the broadcast graphics.",
];

const whatToAvoid = `Don't expect first-corner chaos or standing-start drama from this grandstand — Turn 18's overtakes tend to be clean, deliberate, tyre-management moves rather than the contact-prone scramble you'd get at Turn 1, which is a different kind of racing entirely. And don't book a front-row seat here assuming shade — only the back rows of this stand sit under the roof, so check your specific row before buying if sun exposure matters to you.`;

const practicalInfo = {
  hours: "Access on all three days of race weekend — Friday practice, Saturday qualifying, Sunday race (30 Apr – 2 May 2027)",
  costRange: "US$935 for the 3-day grandstand pass (tier3), per official Miami GP ticketing",
  bookingMethod: "Reserved seating, assigned automatically on purchase — buy directly through the official Miami Grand Prix ticketing site.",
  website: "https://f1miamigp.com/tickets",
};

const gettingThere = "West Campus entrance — see the Getting to Hard Rock Stadium experience elsewhere in this pack for the full route and gate guidance.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Turn 18 Grandstand — The Last Big Pass",
      subtitle: "Slow technical exit into the circuit's second-fastest straight — Miami's most consequential overtakes",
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
      editorialNote: "Grounded in the already-seeded circuit_seating_profile row (id 12b63952-d5e6-484c-bf75-f65d7cd27688) and planner_ticket_tier_cost tier3 ($935, 28 Sep 2026 seeding), per skill §2d — Turns 17-19 view, back-12-rows-covered detail, second-fastest-straight characterization, and pit lane entry sightline sourced from f1miamigp.com/tickets/grandstands, f1miamiusa.com/en/ticket-info/grandstand-turn-18, and oversteer48.com/miami-f1-turn-18 in that seeding pass.",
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
