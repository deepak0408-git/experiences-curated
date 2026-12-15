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
const slug = "saudi-gp-central-grandstand-" + Date.now().toString(36);

const bodyContent = `Central Grandstand covers Jeddah Corniche Circuit's defining stretch — the run from roughly Turn 5 through Turn 10, then again through Turns 16-20, the fast, flowing sequence that gives this circuit its reputation as the quickest street track F1 races on. One ticket here actually spans four physically separate stands (labeled A through D on the circuit map), so depending on exactly where you're seated, you'll catch a different slice of that same high-speed middle section.

This isn't a braking-zone or overtaking stand in the way the main straight stands are. Jeddah's layout means drivers are only hard on the brakes a handful of times per lap, and most of this circuit's corners are taken flat-out or close to it. What you get from Central is the visual spectacle of cars holding full commitment through a rapid sequence of direction changes, walled in tight on both sides — the part of the lap that genuinely separates a confident driver from a hesitant one, even if it's less "wheel-to-wheel battle" and more "watch the machine do something most street circuits don't allow."

It's the mid-priced of Jeddah's grandstand tiers, sitting below both Main Grandstands and above General Admission, and it's covered — useful given the hours of pre-race heat before the night session gets underway. The waterfront position along the Corniche means you get a sea breeze between sessions, for whatever that's worth against Jeddah's humidity.

Getting here follows the same logistics as the rest of the circuit's grandstands: King Abdulaziz International Airport sits about 15km away, and taxi, rideshare, or the free fan shuttles from central hotels are the realistic way in — Jeddah's public transport isn't built for race-day crowds. Walk times from grandstand parking areas tend to be longer for Central than for the Main Grandstands, since it sits further around the lap from the main entrance zone.`;

const whyItsSpecial = `Most grandstand pitches sell you proximity to the action everyone already wants to see — the start, the pits, the podium. Central Grandstand sells you something different: the part of the circuit that actually makes Jeddah unique among F1 venues, a sustained high-speed sequence with barely any braking, walled in on both sides at speeds most street circuits wouldn't allow anywhere near a grandstand.

That's a real distinction for a fan who already knows what a standard start/finish seat delivers and wants to watch the part of the lap where driver skill is most visibly on the line rather than where the biggest crowd moments happen. It's also the honest mid-tier choice — less than the Main Grandstands, more than General Admission, covered, with a real sea breeze off the Corniche that the main straight doesn't get in quite the same way.`;

const insiderTips = [
  "This single ticket spans 4 separate physical stands (A-D) along the same stretch — if a specific view matters to you, check which lettered section your ticket actually places you in before buying, not just \"Central Grandstand\" as a category.",
  "The walk from Central's parking areas to your seat runs longer than from either Main Grandstand — budget extra time getting in and, especially, getting out after the race when the crowd is heaviest.",
];

const whatToAvoid = "Don't expect a start, pit lane, or podium view from here — Central's whole appeal is the Turns 5-10/16-20 high-speed sequence, not the race's traditional \"moments,\" so it's the wrong seat if those are what you actually want to watch. Don't assume all 4 lettered sub-stands (A-D) offer an identical view — they're physically separate stands along the same general stretch, and the specific corners visible from each likely differ even though they're sold under one ticket type.";

const gettingThere = "15km from King Abdulaziz International Airport (JED). Taxi, rideshare, or free fan shuttle from central hotels recommended — Jeddah's public transport isn't built for race-day volumes. Walk times from Central's parking areas run longer than from the Main Grandstands.";

const practicalInfo = {
  hours: "Gates typically open several hours ahead of each day's on-track sessions; the race itself runs at night under floodlights",
  costRange: "Approx. US$279 for a 3-day grandstand pass",
  bookingMethod: "Book directly through the official F1 ticketing site (ticketing.formula1.com) for the 3-day grandstand pass. This is the mid-priced of Jeddah's three grandstand tiers.",
  website: "https://ticketing.formula1.com/saudi-arabia/",
  reservationsRequired: true,
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Central Grandstand — The High-Speed Sequence",
      subtitle: "Trackside for Jeddah's defining flat-out corner sequence, Turns 5-10 and 16-20",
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
        "Sources: ticketing.formula1.com/saudi-arabia/ (official checkout, price founder-confirmed live 9 Dec 2026), gpweekender.com/races/saudi-arabian-grand-prix/grandstands (Turns 5-10/16-20 location, per F1's own circuit description), founder-supplied official circuit map (Images/Saudi - Corniche_Circuit_F1 Map.png, confirms 4 bundled sub-stands A-D), mclaren.com Jeddah track guide + honda.com circuit page (Turns 4-10 flowing 'S' section, minimal braking zones — technical character corroboration), grandprixgrandtours.com/?p=20196 (waterfront/Corniche setting). Covered status majority-sourced (contested, see project_saudi_arabian_gp_2027_ticket_intelligence_build memory). Verified 9 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["high-energy", "night-race", "technical"],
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
    .where(and(eq(circuitSeatingProfile.sportingEventId, EVENT_ID), eq(circuitSeatingProfile.seatName, "Central Grandstand")));

  console.log("\n✓ Experience created successfully");
  console.log("  Title: ", result.title);
  console.log("  ID:    ", result.id);
  console.log("  Slug:  ", result.slug);
  console.log("  Status:", result.status);
  console.log("  Linked to circuit_seating_profile 'Central Grandstand'");
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
