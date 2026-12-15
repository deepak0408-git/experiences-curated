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
const slug = "saudi-gp-paddock-club-" + Date.now().toString(36);

const bodyContent = `Paddock Club sits directly above the F1 Team Garages at Jeddah Corniche Circuit, with a view straight down onto the starting grid and the finish line — a sightline no grandstand ticket at this circuit can match, because you're literally positioned above the teams themselves. It's a fully covered suite, which at a circuit that runs hours of daytime heat before its night session matters as much for comfort as for prestige.

The package runs Friday through Sunday and includes all-inclusive local food menus, a guided Paddock Tour with your day and time assigned ahead of the weekend, an Aramco F1 Pit Lane Walk running across all three days, and large screens with the live track feed inside the suite so you never lose the race even mid-conversation. Depending on which specific package is booked, F1 personnel make scheduled appearances, and some tiers include a team-branded garage tour.

One detail genuinely sets this apart from Paddock Club at almost every other circuit on the calendar: Saudi Arabia is a dry Grand Prix. Alcohol isn't served anywhere on site, Paddock Club included — a strict nationwide prohibition that applies regardless of ticket tier or package. Anyone expecting the open-bar hospitality experience that's standard at most F1 venues should recalibrate that expectation specifically for this race.

Several near-identical suite options exist on the same booking page, branded for different teams (an Audi Revolut-branded suite, a TGR Haas-branded suite among them) — these are the same underlying Paddock Club product and location, just sold under different team sponsorship branding, not a different physical experience.`;

const whyItsSpecial = `A grandstand ticket, however premium, puts you in the crowd watching the race happen. Paddock Club puts you directly above where the race is actually managed — the garages, the grid, the pit lane you can walk during a race weekend rather than just look at from a distance. That's a genuinely different category of access, not just a more comfortable seat.

What makes it worth naming specifically for this race is the honesty required around what it isn't. Saudi Arabia's dry Grand Prix status means the traditional Paddock Club open-bar experience simply doesn't exist here, no matter the ticket tier — a real, structural difference from nearly every other round of the championship, and worth knowing before you book rather than discovering on arrival. For a fan motivated purely by access, proximity, and the Pit Lane Walk rather than the hospitality-bar scene, that trade-off is a non-issue; for anyone picturing a typical Paddock Club weekend, it's worth resetting expectations first.`;

const insiderTips = [
  "Your Paddock Tour day and time get assigned ahead of the weekend, not chosen by you — if a specific session (qualifying day vs. race day) matters more to your schedule, flag that preference when booking rather than assuming you'll pick it on arrival.",
  "Several team-branded suite options on the booking page (Audi Revolut, TGR Haas) are the same physical Paddock Club product and location — choose based on team affinity or whichever has availability, not because one offers a meaningfully different experience.",
];

const whatToAvoid = "Don't book expecting the open-bar hospitality common to Paddock Club at most other circuits — Saudi Arabia is a dry Grand Prix, alcohol isn't served anywhere on site including this suite, and that's a nationwide prohibition, not a package-specific choice. Don't assume the Aramco Pit Lane Walk happens whenever you like during the weekend — it's a scheduled activity across the Friday-Sunday window, not an any-time walk-up, so check the specific timing once your package is confirmed.";

const gettingThere = "15km from King Abdulaziz International Airport (JED). Taxi, rideshare, or free fan shuttle from central hotels recommended — Jeddah's public transport isn't built for race-day volumes. Paddock Club guests typically have a dedicated entrance and parking arrangement separate from general grandstand access — confirm specifics with F1 Experiences when booking.";

const practicalInfo = {
  hours: "Friday through Sunday of race weekend; suite access runs throughout each day's on-track sessions",
  costRange: "From approx. US$10,579 per person for the 3-day Paddock Club | F1 Experiences Suite package",
  bookingMethod: "Book through F1 Experiences (f1experiences.com), the official hospitality channel for this package.",
  howToBook:
    "You're booking a genuinely limited-inventory product, and Jeddah's Paddock Club runs several team-branded variants of the same suite (an Audi Revolut-branded option, a TGR Haas-branded option) that sell independently — if you want a specific branded suite rather than whichever is available, book well ahead of the season, since F1 Experiences' own packages page shows these filling at different rates. Your guided Paddock Tour slot and garage-tour day get assigned by F1 Experiences ahead of the weekend based on scheduling, not picked by you at booking — if you have a hard preference (for example, wanting your tour on race day rather than a practice day), state that explicitly when you book rather than assuming you can request it later, since reassignment after confirmation is not guaranteed.",
  website: "https://f1experiences.com/2027-saudi-arabian-grand-prix/paddock-club-f1-experiences-suite",
  reservationsRequired: true,
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Paddock Club — Above the Team Garages",
      subtitle: "Covered suite hospitality with a grid-and-finish-line view, directly above the F1 garages",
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
        "Sources: f1experiences.com/2027-saudi-arabian-grand-prix/paddock-club-f1-experiences-suite (official package page, price founder-confirmed live via USD toggle, 9 Dec 2026), essentiallysports.com (dry Grand Prix confirmation, cross-checked against 2+ independent F1 Experiences package pages in different languages), thedrinksbusiness.com (background on Saudi alcohol prohibition since 1952). Team-branded suite variants (Audi Revolut, TGR Haas) confirmed same underlying product per founder direction 9 Dec 2026. Verified 9 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["luxury", "night-race", "vip-access"],
      interestCategories: ["sport"],
      pace: "moderate",
      physicalIntensity: 1,
      budgetTier: "luxury",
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
    .where(and(eq(circuitSeatingProfile.sportingEventId, EVENT_ID), eq(circuitSeatingProfile.seatName, "Paddock Club")));

  console.log("\n✓ Experience created successfully");
  console.log("  Title: ", result.title);
  console.log("  ID:    ", result.id);
  console.log("  Slug:  ", result.slug);
  console.log("  Status:", result.status);
  console.log("  Linked to circuit_seating_profile 'Paddock Club'");
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
