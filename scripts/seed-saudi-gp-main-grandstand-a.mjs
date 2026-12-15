import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq, and } from "drizzle-orm";
import { experiences, sportingEvents, sportingEventExperiences, circuitSeatingProfile } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah
const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027
const slug = "saudi-gp-main-grandstand-a-" + Date.now().toString(36);

const bodyContent = `Main Grandstand A sits on the main straight at Jeddah Corniche Circuit, directly across from the pit building. You're looking straight down pit lane as mechanics work the stops, with the start/finish line and the first couple of corners in the same sightline. When the lights go out at the start, this is one of the few seats where you see the full grid launch and then watch the opening scramble into Turn 1 without turning your head.

The stand is covered, which matters more here than it would at most circuits. Jeddah's race runs at night specifically to dodge the worst of the daytime heat, but "cooler" in Jeddah in March still means warm, humid air coming off the Red Sea, and several hours in open sun before the sun actually sets. A roof over your row means you're not fighting the glare or the heat buildup for the early part of the day before the floodlights take over.

This is also the most expensive of Jeddah's three grandstand tiers, and the price reflects the view rather than any added hospitality — there's no catering package bundled in, just the seat and the sightline. If what you want from this race weekend is the actual racing (the start, the pit stops, cars crossing the line), Main Grandstand A gives you that in one uninterrupted view instead of splitting your attention between the straight and a big screen.

Getting there isn't complicated but it isn't instant either. King Abdulaziz International Airport sits about 15km from the circuit, and Jeddah's public transport isn't built for race-day crowds, so almost everyone arrives by taxi, rideshare, or the free fan shuttles running from central hotels. Grandstand ticket holders get access to dedicated parking off King Abdul Aziz Road and King Abdul Aziz Street, a shorter walk in than the general admission lots. The circuit sits right on the Corniche waterfront, so the drop-off point and the walk in both run along the Red Sea front, with the stadium lights visible well before you reach the gates.

Plan your exit before the race ends, not after. Ride-share demand spikes hard the moment the chequered flag drops, and fans who haven't pre-arranged a pickup point can be looking at a long wait on the Corniche road network, which wasn't designed to clear tens of thousands of people in one go.`;

const whyItsSpecial = `Most grandstands at a street circuit give you one good angle and a lot of empty track in between. Main Grandstand A gives you the two moments that actually define a Grand Prix weekend — the start and the pit stops — directly in front of you, at the same time, without a big screen doing the work for you. That's a genuinely rare combination even among premium grandstands elsewhere on the calendar, where pit lane and the front straight often sit at opposite ends of the circuit.

What makes it worth the premium here specifically is the setting underneath it. Jeddah's race happens at night, floodlit, right along the Red Sea Corniche — the kind of backdrop that doesn't photograph the same from anywhere else on the calendar. Being covered isn't a minor comfort upgrade either: it's the difference between a pleasant evening and several hours of pre-race heat with nowhere to escape it. For a fan whose priority is watching the race itself rather than the surrounding hospitality, this is the seat that delivers exactly that, with nothing extra and nothing missing.`;

const insiderTips = [
  "Being covered means you keep your seat through the hottest part of the pre-race afternoon — if heat tolerance is a real factor for you, that roof is worth more here than at most circuits on the calendar.",
  "This tier's price buys you the view only, not a hospitality package — if you want food/drink included, that's a different tier entirely, not an add-on to this one.",
];

const whatToAvoid = "Don't assume you can walk or taxi-hail your way out immediately after the race — the Corniche road network backs up fast once the chequered flag drops, and a pre-arranged pickup point matters more here than it would at a circuit with better transit links. Don't book this seat assuming it's at Turn 1 itself — it faces the pit building and start/finish straight, with the first corners visible but not the main focus; if you specifically want the Turn 1 overtaking battle as your primary view, check the circuit map before buying.";

const gettingThere = "15km from King Abdulaziz International Airport (JED). Taxi, rideshare, or free fan shuttle from central hotels recommended — Jeddah's public transport isn't built for race-day volumes. Grandstand ticket holders get dedicated parking access off King Abdul Aziz Road/Street.";

const practicalInfo = {
  hours: "Gates typically open several hours ahead of each day's on-track sessions; the race itself runs at night under floodlights",
  costRange: "Approx. US$807 for a 3-day grandstand pass",
  bookingMethod: "Book directly through the official F1 ticketing site (ticketing.formula1.com) for the 3-day grandstand pass. This is the top-priced of Jeddah's three grandstand tiers, and premium main-straight seats at this circuit have historically sold out well ahead of race week — don't leave it to the final weeks before the race.",
  website: "https://ticketing.formula1.com/saudi-arabia/",
  reservationsRequired: true,
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Main Grandstand A — Start, Finish, Pit Lane",
      subtitle: "A covered seat directly opposite the pit building, facing the start/finish straight under floodlights",
      slug,
      experienceType: "fan_experience",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Al Hamra District (Corniche)",
      address: "Jeddah Corniche Circuit, Al Hamra District, Jeddah, Saudi Arabia",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote:
        "Sources: ticketing.formula1.com/saudi-arabia/ (official checkout, price founder-confirmed live 9 Dec 2026), houseofsaud.com/travel/saudi-f1-guide/, thef1spectator.com/saudi-arabia-grand-prix/grandstands/, gpweekender.com/races/saudi-arabian-grand-prix/grandstands, grandprixgrandtours.com/?p=20196, gpdestinations.com (how-to-get-to + readers-experiences), formula1.com/en/latest/article/destination-jeddah-an-f1-fans-guide. Covered status majority-sourced (contested, see project_saudi_arabian_gp_2027_ticket_intelligence_build memory). Verified 9 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["high-energy", "night-race", "front-row"],
      interestCategories: ["sport"],
      pace: "active",
      physicalIntensity: 2,
      budgetTier: "splurge",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: true,
      availability: "event_only",
      curationTier: "editorial",
      lastVerifiedDate: "2026-12-09",
    })
    .returning({ id: experiences.id, slug: experiences.slug, title: experiences.title, status: experiences.status });

  await db.insert(sportingEventExperiences)
    .values({ experienceId: result.id, sportingEventId: EVENT_ID })
    .onConflictDoNothing();

  await db.update(circuitSeatingProfile)
    .set({ linkedExperienceId: result.id })
    .where(and(eq(circuitSeatingProfile.sportingEventId, EVENT_ID), eq(circuitSeatingProfile.seatName, "Main Grandstand A")));

  console.log("\n✓ Experience created successfully");
  console.log("  Title: ", result.title);
  console.log("  ID:    ", result.id);
  console.log("  Slug:  ", result.slug);
  console.log("  Status:", result.status);
  console.log("  Linked to circuit_seating_profile 'Main Grandstand A'");
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
