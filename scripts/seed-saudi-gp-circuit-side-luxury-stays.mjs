import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah
const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027
const slug = "saudi-gp-circuit-side-luxury-stays-" + Date.now().toString(36);

const bodyContent = `Three hotels define the walk-to-the-track tier for the Saudi Arabian Grand Prix, each sitting close enough to the Corniche circuit that a race-day transfer is a non-issue.

**The Jeddah EDITION** is the closest of the three in practical terms — located inside the Jeddah Yacht Club, it's genuinely walkable to the track within minutes, and certain rooms offer a direct view of race-day action. It's the pick for anyone who wants zero transfer logistics and doesn't mind trading a little resort polish for proximity.

**Shangri-La Jeddah** sits directly across Corniche Road from the circuit, making it one of the most booked properties during race weekend for exactly that reason — close enough to walk, substantial enough to offer full resort amenities on the days you're not at the track.

**Waldorf Astoria Jeddah — Qasr Al Sharq** is a few minutes further from the circuit by car but delivers the most complete luxury-resort experience of the three, with the scale and amenities to make it a destination in its own right rather than purely a race-weekend base.

<a id="ratings"></a>All three carry strong, large-sample Google ratings: The Jeddah EDITION sits at 4.2 (1,570 reviews), Shangri-La Jeddah at 4.6 (4,304 reviews), and Waldorf Astoria Jeddah at 4.7 (1,328 reviews) — [see live ratings on Google Maps](https://www.google.com/maps/search/?api=1&query=Jeddah+EDITION+Shangri-La+Jeddah+Waldorf+Astoria+Jeddah).

Expect genuine race-week pricing at all three — rooms in this cluster have historically run US$400-1,000+ per night during the Grand Prix, well above standard rates, and availability tightens noticeably 3-6 months out.`;

const whyItsSpecial = `Proximity this close to an F1 circuit is rare and genuinely valuable — most Grand Prix weekends mean a transfer, traffic, and a real decision about how early to leave for the track. Here, three legitimate luxury properties sit close enough that the commute disappears entirely, freeing up race-weekend time for the Fan Village, hospitality, or simply sleeping in before a night race.

What makes naming all three together useful rather than picking just one is that they genuinely serve different travelers: EDITION for pure proximity and a boutique yacht-club setting, Shangri-La for the across-the-road convenience with full resort scale, Waldorf Astoria for travelers who want the most complete luxury experience and are willing to add a few minutes to the circuit walk for it. All three are real, bookable, highly-rated options — not a single default recommendation dressed up as three.`;

const insiderTips = [
  "Book 3-6 months ahead if you want any of these three for race weekend — rates and availability tighten sharply as the event approaches, per multiple Jeddah hospitality guides.",
  "If walkability to the circuit is your top priority over resort scale, The Jeddah EDITION's Yacht Club location is the shortest genuine walk of the three — confirm this against the current year's exact gate layout, since circuit access points can shift between editions.",
];

const whatToAvoid = `Don't book any of these three expecting standard off-season rates — race-week pricing at this cluster has run well above $400/night historically, and treating it as a normal-rate booking risks a late surprise. Don't assume identical proximity across all three — Waldorf Astoria is meaningfully further from the circuit gate than EDITION or Shangri-La, even though all three are commonly grouped as 'circuit-side.'`;

const practicalInfo = {
  address: "Corniche Road / Al Hamra District, Jeddah, Saudi Arabia (all three within walking-to-short-drive distance of Jeddah Corniche Circuit)",
  bookingMethod: "Book directly via each hotel's official site or a major booking platform; confirm race-week rates and cancellation policy given the premium pricing window",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Circuit-Side Luxury Stays",
      subtitle: "Three walk-to-the-track hotels — The Jeddah EDITION, Shangri-La Jeddah, and Waldorf Astoria Jeddah",
      slug,
      experienceType: "accommodation",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Al Hamra District (Corniche)",
      address: "Corniche Road, Al Hamra District, Jeddah, Saudi Arabia",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      editorialNote:
        "Google Places API ratings (verified 13 Dec 2026, per CLAUDE.md's mandatory Places-API-not-WebSearch rule, all 3 OPERATIONAL): The Jeddah EDITION 4.2/1,570 reviews, Shangri-La Jeddah 4.6/4,304 reviews, Waldorf Astoria Jeddah - Qasr Al Sharq 4.7/1,328 reviews. Location/proximity sourced from curlytales.com and destinationksa.com 'best F1 Jeddah hotels' roundups (EDITION inside Jeddah Yacht Club, Shangri-La directly across Corniche Road), cross-checked against 2+ independent hotel-guide sources. Race-week pricing range ($400-1,000+/night) sourced from the same roundups, framed as historical pattern not a guaranteed current rate. Needs MULTI_VENUE_RATINGS entry added to app/experience/[slug]/page.tsx after seeding (slug prefix: saudi-gp-circuit-side-luxury-stays-, venueCount: 3, venueNoun: hotels). Verified 13 Dec 2026. NOTE: bodyContent was later rewritten — the <a id=\"ratings\"> tag here never rendered as real HTML and the shared summary link should have been per-venue; see scripts/update-saudi-gp-circuit-side-luxury-stays-ratings-links.mjs for the current live content and fix.",
      sport: ["formula_one"],
      moodTags: ["luxury", "night-race"],
      interestCategories: ["sport", "accommodation"],
      pace: "slow",
      physicalIntensity: 1,
      budgetTier: "luxury",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: true,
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
