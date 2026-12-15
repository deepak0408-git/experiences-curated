import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah
const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027
const slug = "saudi-gp-fan-village-post-race-concerts-" + Date.now().toString(36);

const bodyContent = `Every general admission and grandstand ticket for the Saudi Arabian Grand Prix carries one thing a lot of first-time visitors don't expect: free run of a genuinely large festival site, not just a seat for the race. The Fan Villages and the Jeddah Art Promenade sit along the Corniche waterfront next to the circuit, and in a recent edition the footprint ran past 200,000 square metres across six zones linked by a 2.5km walkway — more theme park than trackside tent.

Inside, the zones split roughly into themed activation areas: motorsport-focused installations where you can sit in F1-style simulators, adventure and skill challenges, dedicated kids' activities, tech demos, and art installations woven in alongside the Promenade's permanent outdoor sculpture collection. Food and drink isn't an afterthought either — a recent edition ran more than 70 vendors across the site, enough that you could treat an evening there as a destination in itself rather than a corridor between the grandstand and the exit.

The post-race concerts are the headline draw for a lot of ticket holders who never set foot in a grandstand. Multi-day passes include entry to concerts that have previously featured international names like Tyla, Pitbull, Shakira, and Kygo — the exact lineup changes year to year and which nights get the headline slot has shifted between editions, so treat any specific 2027 lineup as unconfirmed until the promoter announces it. What's consistent is the format: a free, ticket-included concert as the evening closes out, timed so you can walk straight from the grandstand into the show rather than rushing across the city.

Access has its own rhythm across the weekend. In a recent edition, gates stopped admitting new visitors at 6pm each day, while the Village and Promenade areas themselves stayed open until midnight on Friday and 11pm on Saturday and Sunday — meaning the smart move is arriving well before the evening cutoff rather than trying to get in once the sun's gone down and the show's already building.`;

const whyItsSpecial = `Most F1 weekends treat the fan zone as a waiting room — somewhere to kill an hour before the session you actually paid for. Jeddah inverts that. The Art Promenade's sculpture collection, the sheer scale of the activation zones, and concerts built around genuine international headliners mean the free-with-your-ticket part of the weekend can rival the race itself as the reason people remember the trip.

That matters specifically here because a Saudi Arabian Grand Prix ticket otherwise comes with real, structural trade-offs — a dry Grand Prix, a circuit still establishing its own identity relative to Monaco or Spa, a destination many first-time visitors know little about. The Fan Village and concert programme is where the event earns its own personality rather than borrowing one from F1's older European rounds, and it's genuinely inclusive: a general admission ticket gets you the same concert access as someone in a grandstand seat, which isn't true everywhere on the calendar.`;

const insiderTips = [
  "Plan your evening around the 6pm gate cutoff, not the concert start time — arrive before it even if the race session itself runs later, since you can't get back in once the gates close for the night.",
  "The Jeddah Art Promenade's sculpture walk is worth doing in daylight if your schedule allows a non-race day in Jeddah — the installations read very differently lit for a race-night crowd versus seen properly up close.",
];

const whatToAvoid = `Don't assume the concert lineup from a previous year will repeat — headliners and which nights get top billing both change between editions, so check the official schedule once it's published rather than planning around an old lineup. Don't leave the Fan Village until the last 30 minutes before the evening closing time expecting to see everything — the site is large enough (past 200,000 sqm in a recent edition) that rushing it defeats the point.`;

const practicalInfo = {
  address: "Jeddah Corniche Circuit & Jeddah Art Promenade, Al Hamra District, Jeddah, Saudi Arabia",
  website: "https://ticketing.formula1.com/saudi-arabia/",
  hours: "Gates open from early afternoon on race weekend; last admission typically 6pm each day (confirm exact 2027 times closer to the event); Village/Promenade areas stay open until 11pm-midnight depending on the day",
  costRange: "Included with any general admission or grandstand ticket — no separate charge",
  bookingMethod: "No separate booking — access is included with any valid race-weekend ticket",
};

const gettingThere = "Access directly from the Corniche waterfront alongside the circuit — walk in from any grandstand or general admission entry point, no separate transport needed if you're already at the track.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Fan Village & Post-Race Concerts",
      subtitle: "A 200,000sqm festival site and free post-race concerts included with every race ticket",
      slug,
      experienceType: "fan_experience",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Al Hamra District (Corniche)",
      address: "Jeddah Corniche Circuit & Jeddah Art Promenade, Al Hamra District, Jeddah, Saudi Arabia",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote:
        "Sources: visitsaudi.com official campaign page (general admission inclusions: Fan Villages, Jeddah Art Promenade, weekend concerts), Pelago 2026 GA ticket listing (concert inclusion language cross-checked), f1destinations.com trackside guide (gate/closing hours, flagged TBC for the specific year, used as directional only), Arab News coverage of past Fan Village editions (scale: 200,650sqm, 6 zones, 2.5km walkway, 71 F&B vendors, 8 activation categories), mdlbeast.com 2024 ticketing page (concert-night variance across editions, used to justify not naming a fixed 2027 lineup). 2027 concert lineup explicitly NOT stated as confirmed — named past headliners (Tyla, Pitbull, Shakira, Kygo) framed as historical precedent only. Verified 13 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["festival", "family-friendly", "night-race", "music"],
      interestCategories: ["sport", "entertainment"],
      pace: "slow",
      physicalIntensity: 2,
      budgetTier: "free",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: false,
      availability: "event_only",
      curationTier: "editorial",
      lastVerifiedDate: "2026-12-13",
    })
    .returning({ id: experiences.id, slug: experiences.slug, title: experiences.title, status: experiences.status });

  await db.insert(sportingEventExperiences)
    .values({ experienceId: result.id, sportingEventId: EVENT_ID })
    .onConflictDoNothing();

  console.log("\n✓ Experience created successfully");
  console.log("  Title: ", result.title);
  console.log("  ID:    ", result.id);
  console.log("  Slug:  ", result.slug);
  console.log("  Status:", result.status);
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
