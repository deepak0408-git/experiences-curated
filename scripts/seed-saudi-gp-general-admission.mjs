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
const slug = "saudi-gp-general-admission-" + Date.now().toString(36);

const bodyContent = `General Admission at Jeddah gets you standing access to designated areas spread along the far side of the circuit, away from the main straight — no assigned seat, no fixed spot, and the freedom to move between different viewing zones across the weekend rather than committing to one view for three days. It's the only ticket type at this circuit that lets you do that.

What you give up for the lower price is a guaranteed sightline and anywhere to sit. What you keep is everything else that makes a race weekend here worth attending: full access to the fan zone, the food court, and — a detail that matters more than it sounds — guaranteed entry to the post-race headline concerts each night, the same access grandstand ticket holders get. You're not watching a lesser version of the weekend; you're watching the same weekend standing up, with the freedom to roam.

The tradeoff is real, though. Standing for three days in Jeddah's heat and humidity, even with the race itself running at night, asks more of you physically than a covered grandstand seat does. The viewing areas themselves sit away from the circuit's marquee sections — the main straight and Turns 1-2 are grandstand territory — so your sightlines are on whichever stretch of track GA actually borders, not the start or the podium.

Getting here follows the same basic logistics as the grandstands: King Abdulaziz International Airport is about 15km from the circuit, and taxi, rideshare, or free fan shuttles from central hotels are the realistic way in, since Jeddah's public transport isn't built for the crowds a race weekend brings. GA parking sits on a separate lot from the grandstand lots, with its own free shuttle to the circuit gates.`;

const whyItsSpecial = `Most circuits' cheapest ticket tier is a genuinely worse weekend — distant sightlines, no amenities, a clear second-class experience. Jeddah's General Admission isn't that. It comes with the same fan zone, the same food court, and the same guaranteed access to the nightly post-race concerts that grandstand holders get, for roughly a fifth of the price of the most expensive grandstand seat.

What you're actually paying the premium tiers for is a fixed, guaranteed view of one specific stretch of track for three days straight. If what you want instead is the full atmosphere of a Jeddah race weekend — the heat, the lights, the fan zone, the concerts, the genuine spectacle of a night race by the Red Sea — without needing to commit to one sightline, GA delivers nearly all of that for a fraction of the cost. It's one of the more honestly-priced entry points on the entire F1 calendar.`;

const insiderTips = [
  "GA tickets let you move between different standing areas across the weekend rather than staying in one spot — use that freedom to scout a few different viewing zones on practice day before settling on your favorite for the race itself.",
  "Comfortable, broken-in footwear matters more here than at almost any other ticket tier — you're on your feet in heat and humidity for hours at a stretch, with no seat to retreat to between sessions.",
];

const whatToAvoid = "Don't expect sightlines anywhere near the main straight, start/finish, or podium — GA's standing areas sit on a different stretch of the circuit entirely, and if those marquee moments matter most to you, a grandstand ticket is the only way to guarantee them. Don't underestimate the physical toll of standing through a full race weekend in Jeddah's climate — even with the race at night, gates open hours earlier in daytime heat, and there's no seat to sit down in if you need a break.";

const gettingThere = "15km from King Abdulaziz International Airport (JED). Taxi, rideshare, or free fan shuttle from central hotels recommended — Jeddah's public transport isn't built for race-day volumes. GA ticket holders use a separate parking lot with its own free shuttle to the circuit gates.";

const practicalInfo = {
  hours: "Gates typically open several hours ahead of each day's on-track sessions; the race itself runs at night under floodlights",
  costRange: "Approx. US$145 for a 3-day General Admission pass",
  bookingMethod: "Book directly through the official F1 ticketing site (ticketing.formula1.com) for the 3-day General Admission pass — the lowest-priced ticket tier at this circuit, and one of the best-value entry points on the F1 calendar given it includes fan zone and concert access.",
  website: "https://ticketing.formula1.com/saudi-arabia/",
  reservationsRequired: false,
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "General Admission — Roam, Stand, and Watch",
      subtitle: "Standing access with full fan zone and concert access, at the circuit's most affordable tier",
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
        "Sources: ticketing.formula1.com/saudi-arabia/ (official checkout, price founder-confirmed live 9 Dec 2026, $145 matches independent ~$140 estimate from houseofsaud.com), houseofsaud.com/travel/saudi-f1-guide/ (value framing, fan zone/concert access), headout.com Saudi GP ticket listings (standing-area description, footwear advice), arabnews.com (fan zone atmosphere, food court). Verified 9 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["high-energy", "night-race", "budget-friendly"],
      interestCategories: ["sport"],
      pace: "active",
      physicalIntensity: 3,
      budgetTier: "budget",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: false,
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
    .where(and(eq(circuitSeatingProfile.sportingEventId, EVENT_ID), eq(circuitSeatingProfile.seatName, "General Admission")));

  console.log("\n✓ Experience created successfully");
  console.log("  Title: ", result.title);
  console.log("  ID:    ", result.id);
  console.log("  Slug:  ", result.slug);
  console.log("  Status:", result.status);
  console.log("  Linked to circuit_seating_profile 'General Admission'");
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
