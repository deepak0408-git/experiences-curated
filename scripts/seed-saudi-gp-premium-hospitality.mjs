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
const slug = "saudi-gp-premium-hospitality-" + Date.now().toString(36);

const bodyContent = `Premium Hospitality sits trackside near Turns 21-22 at Jeddah Corniche Circuit, a separate zone from Paddock Club's position above the Team Garages further around the lap. Booked through the Saudi Motorsport Company's own official ticketing channel rather than F1's global hospitality program, it's a genuinely different product and booking route from Paddock Club, not a cheaper copy of the same thing.

The tier sold here is called the Premium Lounge, and the official ticket site prices it with a per-day breakdown alongside the standard 3-day pass — a flexibility the grandstand tiers at this circuit don't offer. That matters if your schedule only allows for one or two days of the weekend rather than the full Friday-to-Sunday run.

As with every ticket tier at this race, Saudi Arabia's nationwide alcohol prohibition applies here exactly as it does everywhere else on site — this is a dry Grand Prix, full stop, regardless of which hospitality channel or tier you book through. Any hospitality package at this circuit should be evaluated on its food, comfort, and access, not on bar service, because there isn't one anywhere at this race.

Getting here follows the same logistics as the rest of the circuit: King Abdulaziz International Airport sits about 15km away, and taxi, rideshare, or the free fan shuttles from central hotels are the realistic way in, since Jeddah's public transport isn't built for race-day crowds.`;

const whyItsSpecial = `Jeddah has two genuinely separate official hospitality channels, not one — F1's own global Paddock Club program, and the Saudi Motorsport Company's own locally-run Premium Lounge. For a fan who wants a covered, catered, trackside hospitality experience without committing to Paddock Club's price point or its fixed 3-day structure, Premium Lounge is the real alternative: a per-day pricing option that Paddock Club doesn't offer anywhere in its own package list.

The honest case for this tier over the top-end option is flexibility and cost, not prestige — you're trading Paddock Club's garage-level position and team-branded exclusivity for a real choice in how many days you actually attend, at roughly a third of the price. For anyone planning a shorter trip or a tighter budget who still wants hospitality rather than a standard grandstand seat, that trade-off is the entire point of this tier existing alongside Paddock Club rather than being redundant with it.`;

const insiderTips = [
  "This is sold through the Saudi Motorsport Company's own official ticketing site, a separate channel from F1 Experiences' Paddock Club listings — book through the right site for this specific tier rather than searching for it on F1's global hospitality pages.",
  "The per-day pricing option here is a real point of difference from Paddock Club, which only sells as a fixed 3-day package — if your schedule doesn't allow for the full weekend, this tier is worth checking before assuming hospitality access requires all three days.",
];

const whatToAvoid = "Don't expect the same physical location as Paddock Club — Premium Lounge sits near Turns 21-22, a separate zone from Paddock Club's position above the Team Garages, so the sightlines and atmosphere differ even though both are hospitality tiers. Don't assume alcohol service is available here because it's a separate, locally-run hospitality channel from Paddock Club — Saudi Arabia's dry Grand Prix policy is a nationwide prohibition that applies identically across every hospitality tier and channel at this circuit, with no exceptions.";

const gettingThere = "15km from King Abdulaziz International Airport (JED). Taxi, rideshare, or free fan shuttle from central hotels recommended — Jeddah's public transport isn't built for race-day volumes.";

const practicalInfo = {
  hours: "Friday through Sunday of race weekend, with single-day options also available",
  costRange: "From approx. US$3,141 for the 3-day Premium Lounge pass (day passes also available at a lower per-day rate)",
  bookingMethod: "Book directly through the Saudi Motorsport Company's official ticketing site (tickets.saudiarabiangp.com) — a separate channel from F1 Experiences' Paddock Club listings. Both 3-day and single-day options are available for this tier.",
  website: "https://tickets.saudiarabiangp.com",
  reservationsRequired: true,
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Premium Hospitality — The Local Lounge Option",
      subtitle: "Trackside hospitality near Turns 21-22, booked through the race's own local ticketing channel",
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
        "Sources: tickets.saudiarabiangp.com (official promoter ticketing site, founder-screenshotted directly 9 Dec 2026 — Premium Lounge 3-day SAR 11,780 plus per-day breakdown, converted to $3,141 USD at the 3.75 peg), founder-supplied/corrected official circuit map (Images/Saudi - Corniche_Circuit_F1 Map.png — confirms Premium Hospitality's location near Turns 21-22, distinct from Paddock Club near Turn 25), essentiallysports.com (dry Grand Prix confirmation, applied here as a nationwide policy rather than assumed specific to this channel — could not independently verify saudiarabiangp.com/en/hospitality's own inclusion list, which is JS-rendered and not confirmable via text fetch; kept copy conservative accordingly). See project_saudi_arabian_gp_2027_ticket_intelligence_build memory for the full sourcing history on this seat. Verified 9 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["comfort", "night-race", "flexible"],
      interestCategories: ["sport"],
      pace: "moderate",
      physicalIntensity: 1,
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
    .where(and(eq(circuitSeatingProfile.sportingEventId, EVENT_ID), eq(circuitSeatingProfile.seatName, "Premium Hospitality")));

  console.log("\n✓ Experience created successfully");
  console.log("  Title: ", result.title);
  console.log("  ID:    ", result.id);
  console.log("  Slug:  ", result.slug);
  console.log("  Status:", result.status);
  console.log("  Linked to circuit_seating_profile 'Premium Hospitality'");
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
