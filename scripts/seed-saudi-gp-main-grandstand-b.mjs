import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq, and } from "drizzle-orm";
import { experiences, sportingEventExperiences, circuitSeatingProfile } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah
const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027
const slug = "saudi-gp-main-grandstand-b-" + Date.now().toString(36);

const bodyContent = `Main Grandstand B sits on the main straight facing the pit building, a step down the straight from its neighbour, Main Grandstand A — and it comes with a genuine perk that A doesn't: the circuit's main fan zone sits directly behind the stand. A 2025 attendee who sat here described exactly that setup — good views of Turn 1, the podium visible from their seat, and the fan zone right there once the racing stopped for the day.

That combination matters more than it sounds. The fan zone is included free with any race-weekend ticket, and it's where the food court, live entertainment, and the between-sessions atmosphere actually happen. Sitting in B means you're not making a separate trip across the circuit to get to any of that — you walk out of your row and you're already there.

The view itself covers the start, the opening laps into Turn 1, and a sightline to the podium for the trophy ceremony. It's a step back from Main Grandstand A's direct pit-lane view, but you trade a few meters of proximity for a much shorter walk to everything else happening on site. The stand is covered, which, as with every seat on this circuit, matters because Jeddah's night race still runs through several hours of pre-race heat before the floodlights take over.

Race finishes here come with a proper send-off — fireworks over the circuit have followed the chequered flag in multiple recent editions, visible from anywhere on the main straight, B included. It's one of the more reliably spectacular ways to end a night at this circuit.

Getting here follows the same pattern as every grandstand ticket at Jeddah: King Abdulaziz International Airport is about 15km away, and almost everyone arrives by taxi, rideshare, or the free fan shuttles from central hotels rather than public transport, which isn't built for race-day crowds. Grandstand ticket holders get dedicated parking access off King Abdul Aziz Road and King Abdul Aziz Street.`;

const whyItsSpecial = `Main Grandstand A sells you pure racing — the start, the pit stops, nothing else. Main Grandstand B sells you the same start and a podium sightline, plus the one thing A doesn't have: being steps away from the actual social heart of the race weekend. For a fan who wants to watch the session and then walk straight into the fan zone's food and atmosphere rather than trek across the circuit, that's a real, practical difference, not a marketing one.

It's also the stand with the better claim to the race's most theatrical moment. The fireworks that close out race day at this circuit are visible from the whole main straight, but B's lower price than A and its fan-zone proximity make it the sensible seat for someone who wants a genuinely full night out — racing, the finish, the celebration, and the atmosphere afterward — without paying for the single most exclusive sightline on the straight.`;

const insiderTips = [
  "The fan zone sits directly behind this stand, not a walk away — if you want to catch support-race build-up, DJ sets, or the food court between sessions without missing track time, this is the stand that makes that easy.",
  "Bring something for the heat regardless of the covered roof — the race starts at night but gates open hours earlier, and Jeddah's humidity off the Red Sea makes the wait feel warmer than the temperature alone suggests.",
];

const whatToAvoid = "Don't expect the same pit-lane proximity as Main Grandstand A — B's view is a step further down the straight, genuinely good for the start and Turn 1 but not the closest seat to the garages. Don't skip pre-booking an exit plan assuming the fan zone's proximity means you can leave quickly — the crowd converging from the fan zone and the grandstand at the same time after the race can make the walk to transport slower, not faster, than from a stand further from the action.";

const gettingThere = "15km from King Abdulaziz International Airport (JED). Taxi, rideshare, or free fan shuttle from central hotels recommended — Jeddah's public transport isn't built for race-day volumes. Grandstand ticket holders get dedicated parking access off King Abdul Aziz Road/Street.";

const practicalInfo = {
  hours: "Gates typically open several hours ahead of each day's on-track sessions; the race itself runs at night under floodlights",
  costRange: "Approx. US$577 for a 3-day grandstand pass",
  bookingMethod: "Book directly through the official F1 ticketing site (ticketing.formula1.com) for the 3-day grandstand pass. This is the mid-priced of Jeddah's three grandstand tiers and includes free fan zone access — a popular combination that has historically sold well ahead of race week.",
  website: "https://ticketing.formula1.com/saudi-arabia/",
  reservationsRequired: true,
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Main Grandstand B — Turn 1 and the Fan Zone",
      subtitle: "Main straight seating with the circuit's main fan zone right behind your stand",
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
        "Sources: ticketing.formula1.com/saudi-arabia/ (official checkout, price founder-confirmed live 9 Dec 2026), gpdestinations.com/readers-experiences-in-jeddah-2025-saudi-arabian-gp/ (first-hand 2025 attendee account — Turn 1 view, fan zone behind stand), gpweekender.com/races/saudi-arabian-grand-prix/grandstands, houseofsaud.com/travel/saudi-f1-guide/, thef1spectator.com/saudi-arabia-grand-prix/grandstands/, fireworks confirmed across multiple editions via Getty Images/Motorsport Magazine/McLaren race coverage (2021/2023/2024/2025). Covered status majority-sourced (contested, see project_saudi_arabian_gp_2027_ticket_intelligence_build memory). Verified 9 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["high-energy", "night-race", "social"],
      interestCategories: ["sport"],
      pace: "active",
      physicalIntensity: 2,
      budgetTier: "moderate",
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
    .where(and(eq(circuitSeatingProfile.sportingEventId, EVENT_ID), eq(circuitSeatingProfile.seatName, "Main Grandstand B")));

  console.log("\n✓ Experience created successfully");
  console.log("  Title: ", result.title);
  console.log("  ID:    ", result.id);
  console.log("  Slug:  ", result.slug);
  console.log("  Status:", result.status);
  console.log("  Linked to circuit_seating_profile 'Main Grandstand B'");
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
