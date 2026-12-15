import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah
const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027
const slug = "saudi-gp-first-timers-guide-" + Date.now().toString(36);

const bodyContent = `Saudi Arabia opened fully to international tourism only in recent years, and for most F1 fans the Saudi Arabian Grand Prix will be their first visit to the country — a handful of practical things are worth knowing before you land.

**Visa:** Most visitors from eligible countries apply for Saudi Arabia's tourist eVisa online via the official Visit Saudi portal (visa.visitsaudi.com), covering citizens of around 66 countries for a one-year, multiple-entry stay of up to 90 days per visit. Apply in advance — this is not a visa-on-arrival process for most nationalities, and fees/eligible-country lists have shifted over recent years, so confirm current details on the official portal rather than an older guide. Note: a separate Hajj-season restriction applies specifically to flights and entry around Mecca during Hajj, which has no bearing on a March race-weekend visit.

**Dress code:** Expectations have genuinely relaxed in recent years, especially for foreign visitors, and Jeddah is considered one of the kingdom's more cosmopolitan cities. The general guidance: shoulders and knees covered in public for everyone, with women expected to carry a headscarf for situations that call for more coverage (mosques in particular), though strict head-covering in everyday public life is no longer the rigid expectation it once was. When in doubt, dress modestly rather than testing the boundary.

**Alcohol:** Saudi Arabia is a dry country nationwide — a prohibition with no race-weekend exception, covering grandstands, hospitality suites including Paddock Club, restaurants, and hotels alike. This is worth resetting expectations around specifically if you're used to F1's usual hospitality culture elsewhere on the calendar.

**The night race format:** Like Bahrain, Singapore, and Qatar, this Grand Prix runs after dark under floodlights specifically to avoid daytime heat — meaning your race-day schedule runs backwards from a typical European weekend. Expect to arrive in the afternoon, watch support sessions as the sun goes down, and watch the main event itself at night. Plan accordingly for meals, hydration, and when you actually need to leave your hotel.

**Getting oriented:** Jeddah Corniche Circuit sits directly on the Corniche waterfront, close to the airport (under 30 minutes outside race-day traffic) and within easy reach of the city's main hotel clusters. The Fan Village, Jeddah Art Promenade, and landmarks like the Floating Mosque all sit along the same stretch of waterfront as the circuit itself — a first-time visitor can genuinely orient their whole weekend around this one corridor.`;

const whyItsSpecial = `A first Saudi Arabia visit carries more genuine unfamiliarity for most international travelers than a first trip to most other F1 host countries — not because it's more difficult, but because fewer travelers have a prior frame of reference for what to expect. Getting the basics right before arrival (visa timing, the dry-country reality, the night-race rhythm) removes nearly all the friction a first-timer would otherwise discover the hard way mid-trip.

What's genuinely rewarding about framing this honestly rather than defensively is that most of what trips up first-time visitors here isn't actually difficult — it's just unfamiliar. A dry Grand Prix, a reversed daily schedule built around a night race, a visa process that needs advance planning rather than walk-up arrival: none of these are obstacles once you know about them ahead of time, and all three are genuinely easy to plan around.`;

const insiderTips = [
  "Apply for your eVisa well before travel, not on arrival — this isn't a visa-on-arrival process for most nationalities, and leaving it to the last minute is the single most common planning mistake first-time visitors make.",
  "Mentally reset your race-weekend schedule around the night race — treat the afternoon as prep time (hydration, a meal, getting to the circuit before the heat peaks) rather than trying to arrive right before lights-out.",
];

const whatToAvoid = `Don't assume alcohol will be available anywhere on-site, including premium hospitality tiers — Saudi Arabia's nationwide prohibition applies without exception, regardless of ticket tier or package. Don't underestimate daytime heat while planning your evening-race wardrobe — the race itself runs in genuinely comfortable night conditions, but arrival and any daytime activity calls for separate planning (see this pack's Weather Guide for the specific temperature breakdown).`;

const practicalInfo = {
  website: "https://visa.visitsaudi.com",
  costRange: "eVisa fees and eligibility have changed in recent years — confirm current cost and eligible-country list on the official portal before applying",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "First Timer's Guide to the Saudi Arabian GP",
      subtitle: "Visa, dress code, the dry-country reality, and why the schedule runs backwards for a night race",
      slug,
      experienceType: "fan_experience",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      editorialNote:
        "Written deliberately evergreen (no year-specific framing beyond the general race format) per the precedent set by Bahrain GP 2027's equivalent First Timer's Guide experience. Sources: visa.visitsaudi.com official eVisa portal and blog.wego.com's 2026 eVisa guide (66 eligible countries, 1-year multiple-entry, up to 90 days per stay — cross-checked across 2+ independent sources; exact fee NOT stated as a fixed number in copy since sources disagree and fees are known to change, per CLAUDE.md's no-unverified-pricing rule), agoda.com and houseofsaud.com Jeddah/Saudi travel-tips guides (dress code relaxation, modest-dress general guidance). Dry-country/alcohol prohibition detail cross-referenced against the same sourcing already used in this event's Paddock Club and Premium Hospitality experiences (see project_saudi_arabian_gp_2027_experiences memory), kept consistent rather than re-sourced independently. Night-race format detail consistent with this batch's Circuit Overview and Weather Guide experiences. Verified 13 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["practical-planning", "first-timer"],
      interestCategories: ["sport"],
      pace: "slow",
      physicalIntensity: 1,
      budgetTier: "free",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: false,
      availability: "perennial",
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
