import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "5574e929-89a3-49b1-a18e-0c2bd4b1c9c4"; // Sakhir, Bahrain
const EVENT_ID = "07e23597-720b-41e1-b8ff-419e004307ee"; // Bahrain Grand Prix 2027

const heroImageUrl = null; // pending separate curator image-selection pass

const slug = "first-timers-guide-bahrain-gp-" + Date.now().toString(36);

const bodyContent = `Bahrain's Grand Prix weekend runs as a Sprint format — a shorter Sprint race on Saturday alongside a separate qualifying session, then the main Grand Prix on Sunday — and every session runs under floodlights after dark, a format the circuit has used every year since 2014. That shapes the whole weekend differently from a daytime-only race: expect cooler evening temperatures at the circuit even though the days themselves run warm, and build your clothing around a real swing between a warm afternoon and a genuinely cool night.

Most nationalities need a visa to enter Bahrain — either an e-Visa applied for online ahead of travel, or a visa on arrival for eligible nationalities, with exact fees and eligible-country lists that vary enough across sources that the only reliable answer is to check Bahrain's own e-Visa portal directly before you travel, rather than trust a secondary source's number.

The local currency is the Bahraini dinar (BHD), and it's worth knowing before you land that dinars aren't easily exchanged once you leave the country — convert what you don't spend before departure rather than bringing cash home. Bahrain is noticeably more relaxed about alcohol than most of its Gulf neighbours — it's available in licensed hotels and restaurants, though local shops generally don't sell it, and the whole picture changes during Ramadan, when alcohol sales pause across the country for the month.

A few cultural basics go a long way: dress modestly in public (shoulders and knees covered), always ask before photographing someone, especially women, and don't refuse an offered tea or coffee — it reads as genuinely impolite rather than just a polite decline. Getting to the circuit itself means a taxi, rideshare, rental car, or the free race-week shuttle from Manama — there's no public bus route to Sakhir, so plan your transport in advance rather than assuming you'll figure it out on arrival.`;

const whyItsSpecial = `A first Grand Prix anywhere is disorienting enough without also navigating a country's visa system, currency, and cultural norms for the first time. Bahrain genuinely rewards a small amount of preparation — the Sprint format changes how your weekend's sessions are structured, the desert's day-night temperature swing catches people who pack for one climate, and basic cultural awareness (tea, dress, photography) makes every interaction easier than going in blind. None of this is complicated once you know it; all of it is worth knowing before you land rather than discovering it in real time.`;

const insiderTips = [
  "Check Bahrain's own e-Visa portal directly for current fees and eligible countries rather than relying on a travel blog's number — sources genuinely disagree on both, and the only reliable figure is the one on the government's own site at the time you actually apply.",
  "Pack for both ends of the temperature range in one bag — a warm desert afternoon and a genuinely cool floodlit evening session are both real parts of the same race weekend, not a hypothetical worst case.",
];

const whatToAvoid = `Don't assume alcohol is available everywhere the way it might be in a more liberal destination — it's restricted to licensed hotels and restaurants, local shops don't carry it, and the whole picture changes during Ramadan when sales pause entirely for the month. Don't refuse an offered cup of tea or coffee as a quick, polite "no thanks" the way you might at home — in Bahrain that specific refusal reads as genuinely impolite, not just a minor social moment, so accept it even briefly if you can.`;

const practicalInfo = {
  bookingMethod: "Check Bahrain's official e-Visa portal directly for current visa requirements, fees, and eligible countries before travel — third-party guides disagree meaningfully on both figures.",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "First Timer's Guide to the Bahrain GP",
      subtitle: "Sprint format, desert temperature swings, visas, and the cultural basics worth knowing",
      slug,
      experienceType: "fan_experience",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Sakhir / Manama",
      heroImageUrl,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      editorialNote:
        "Sources: barcelo.com, oxfordbusinessgroup.com, outlooktraveller.com Bahrain visitor-tips guides (currency, alcohol, etiquette); wego.com/visaverge.com e-Visa guides (fees and eligible-country counts found genuinely inconsistent across sources — stated honestly as a 'check the official portal' recommendation rather than citing a specific disputed figure); formula1.com night-race/Sprint-format confirmation (cross-referenced against this pack's own Circuit Overview and Weather Guide experiences). Written deliberately evergreen per founder instruction, 2 Dec 2026 — no 2027-specific framing, so it doesn't go stale after this edition. No hero image seeded yet — pending separate curator image-selection pass. Researched/seeded 2 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["practical", "planning", "culture"],
      interestCategories: ["sport"],
      pace: "slow",
      physicalIntensity: 1,
      budgetTier: "free",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: false,
      availability: "perennial",
      curationTier: "editorial",
      lastVerifiedDate: new Date().toISOString().slice(0, 10),
    })
    .returning({ id: experiences.id, slug: experiences.slug, title: experiences.title, status: experiences.status });

  await db
    .insert(sportingEventExperiences)
    .values({ experienceId: result.id, sportingEventId: EVENT_ID, packRank: null })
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
