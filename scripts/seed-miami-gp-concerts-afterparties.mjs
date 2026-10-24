import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-concerts-afterparties-" + Date.now().toString(36);

const bodyContent = `Miami race week runs on two separate entertainment tracks, and understanding the difference matters before you plan a single night out. One track is trackside, built into the Hard Rock Beach Club hospitality venue at the circuit itself — genuinely A-list headliners playing as part of the paid hospitality experience, included for ticket holders in that tier rather than sold as standalone concert tickets. The other track runs off-site at Hard Rock Live and the city's major nightclubs, open to anyone buying a ticket or getting on a guest list, independent of whether you're even attending the race.

Recent editions give a real sense of the scale involved. At the circuit's Hard Rock Beach Club, past lineups have included Zedd and Nelly on Friday, Marshmello alongside Shaquille O'Neal performing as his DJ alter-ego DJ Diesel on Saturday, and Loud Luxury with Kane Brown closing out Sunday — a genuine mix of EDM, hip-hop, and country acts reflecting Miami's broad musical identity rather than one narrow genre. Off-site at Hard Rock Live, Guns N' Roses have headlined the Thursday season-opener, with Kane Brown, Marshmello, and Nelly also appearing there on Friday before some acts extended the night at DAER Nightclub.

The city's major nightclub scene runs its own parallel programming on top of all this — E11EVEN has hosted name DJs for race-week takeovers in past years, and Miami's broader club circuit (LIV, Story, and others across South Beach) typically runs its own high-profile race-week bookings, though specific lineups are announced closer to each year's event rather than confirmed far in advance.

The practical takeaway: if a specific headliner matters to your trip, check both tracks separately — trackside hospitality access and off-site ticketed/club entry are entirely different purchases, with different access requirements, and an act playing one doesn't mean they're accessible through the other.`;

const whyItsSpecial = `A lot of sporting events treat "entertainment" as a halftime show or a closing ceremony — a brief addition to the main event. Miami race week inverts that scale entirely: multiple major artists across multiple venues, running concurrently with the actual racing, representing a genuinely significant piece of why this specific Grand Prix has built the reputation it has beyond the sport itself.

That reputation isn't incidental marketing — it reflects a real, deliberate choice by the race's organizers and Miami's own entertainment industry to treat the weekend as a full cultural event, not just a motorsport fixture with some music bolted on. Understanding that this layer exists, and planning for it specifically, is part of getting the full Miami GP experience rather than just the racing portion of it.`;

const insiderTips = [
  "If a specific headliner is the reason you're excited about race week, confirm which track they're playing — trackside Hard Rock Beach Club access requires a specific hospitality ticket, while off-site Hard Rock Live or nightclub shows are typically separate, standalone tickets open to anyone.",
  "Nightclub lineups (E11EVEN, LIV, Story, and others) tend to get confirmed closer to race week than the headline concert stages — if a specific club night matters, check announcements in the weeks immediately before the race rather than assuming a lineup announced months out is final.",
];

const whatToAvoid = `Don't assume attending the race itself gets you into trackside concert programming — Hard Rock Beach Club performances are typically tied to a specific premium hospitality ticket, not included with a standard grandstand or General Admission pass. And don't book an off-site concert or club night assuming it guarantees circuit access the following day — these are genuinely separate purchases, and conflating "I have a ticket to one race-week event" with "I have a ticket to the race" is an easy, costly mistake during a week with this many overlapping, similarly-branded events.`;

const practicalInfo = {
  hours: "Trackside Hard Rock Beach Club performances run during race weekend sessions; off-site Hard Rock Live and nightclub shows typically run evenings, Thursday through Sunday of race week",
  costRange: "Trackside access tied to Hard Rock Beach Club hospitality tier pricing (see Miami's Premium Hospitality Tier experience elsewhere in this pack); off-site concerts and club entry vary widely, from standard ticket prices to significant table/bottle-service premiums",
  bookingMethod: "Trackside access via hospitality ticket purchase; off-site Hard Rock Live tickets via standard ticketing channels; nightclub entry/tables booked directly with each venue.",
  website: "https://www.hardrock.com, https://f1miamigp.com",
};

const gettingThere = "Trackside: Hard Rock Beach Club at the circuit itself. Off-site: Hard Rock Live and South Beach nightclubs (E11EVEN, LIV, Story) — most within a short rideshare of South Beach hotels.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Race-Week Concerts & Afterparties",
      subtitle: "Two separate entertainment tracks — trackside hospitality stages and the city's own club scene",
      slug,
      experienceType: "event",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Miami Gardens",
      address: null,
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Trackside Hard Rock Beach Club lineup (Zedd/Nelly, Marshmello/Shaquille O'Neal as DJ Diesel, Loud Luxury/Kane Brown) and off-site Hard Rock Live lineup (Guns N' Roses, Kane Brown/Marshmello/Nelly, DAER Nightclub extension) sourced from hardrock.com's official recap and thesource.com's 2026 lineup announcement, cross-checked 17 Oct 2026 — based on the confirmed 2026 edition (1-3 May 2026), 2027 lineup not yet announced, flagged as historical pattern. E11EVEN nightclub detail from oversteer48.com (2025 edition) — LIV/Story 2026-27 specifics not found in research, flagged honestly in body copy as typically announced closer to the event rather than fabricated.",
      sport: ["formula_one"],
      moodTags: ["nightlife", "high-energy"],
      interestCategories: ["nightlife", "music"],
      pace: "active",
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
