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

const slug = "manama-souq-bab-al-bahrain-day-trip-" + Date.now().toString(36);

const bodyContent = `Bab Al Bahrain is the gate everyone photographs, but it's genuinely worth knowing what it actually is before you walk through it: a 1949 arrival point built by Charles Belgrave, the British adviser to Bahrain's emir at the time, marking what was once the entry from Manama's sea port. The avenue running alongside it is called Government Avenue for a real historical reason — Bahrain's entire government administration once operated out of offices along that same street.

Behind the gate, Manama Souq is the old central bazaar the city actually grew around, and it's still built around gold. A dedicated Gold Souq building inside the market holds dozens of individual jewellery stores, and Government Avenue itself runs past Gold City, a separate dedicated gold mall — gold here isn't a tourist gimmick, it's the genuine historic trade the souq was built on. The alleys behind the main thoroughfare carry the rest of a working market: spices, incense, dried fruit, textiles, and handicrafts, alongside Bahraini halwa made to a recipe with roughly 200 years of continuous local tradition behind it.

This is a real, working market, not a preserved museum piece — expect genuine foot traffic, vendors actively selling rather than performing for visitors, and the slightly chaotic energy of a market built for locals that tourists are welcome to wander through rather than one built for tourists in the first place. Most vendors deal in cash; some accept cards, but don't assume it as a given.`;

const whyItsSpecial = `A lot of Gulf "old town" districts have been rebuilt or heavily restored into something closer to a themed shopping experience than a genuine historic market. Manama Souq hasn't gone that route — it's still the actual place locals buy gold, spices, and sweets, running on the same street pattern it's held since Bab Al Bahrain opened in 1949. Walking through the gate and into the market behind it is one of the few places in the whole trip where you're seeing Bahrain's own commercial history still functioning as itself, not restaged for visitors.`;

const insiderTips = [
  "Carry cash rather than relying on cards — some vendors accept them, but plenty in the souq's smaller stalls still operate cash-only, and you don't want to lose a good find over a payment method.",
  "If gold jewellery genuinely interests you, the dedicated Gold Souq building inside the market and the separate Gold City mall on Government Avenue are two different things worth distinguishing — one is the historic working souq's gold section, the other is a standalone modern mall nearby.",
];

const whatToAvoid = `Don't treat this as a quick five-minute photo stop at the gate itself — the real substance is in the souq behind it, and skipping that to just photograph Bab Al Bahrain misses the actual reason the area is worth visiting. Don't expect fixed, marked prices the way a Western retail experience works — bargaining is a normal, expected part of shopping in a genuine working souq, and walking away from an opening price without countering is leaving the real experience on the table.`;

const practicalInfo = {
  address: "Bab Al Bahrain, Government Avenue, Manama, Bahrain",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Manama Souq & Bab Al Bahrain",
      subtitle: "A 1949 gate and the real working gold-and-spice market still running behind it",
      slug,
      experienceType: "day_trip",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Manama (Government Avenue)",
      address: "Bab Al Bahrain, Government Avenue, Manama, Bahrain",
      heroImageUrl,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      editorialNote:
        "Sources: bahrain.com official 'Manama Souq' page; Wikipedia (Bab Al Bahrain — 1949 opening, Charles Belgrave design, Government Avenue naming); newsofbahrain.com (Daily Tribune) 'Manama Souq - The Soul and Heartbeat of Manama'; stripes.com Manama souq shopping guide (halwa tradition, ~200 years). Google Places lookup: 'Souq Bab Al Bahrain' (market type) 4.4/3,129 reviews, OPERATIONAL — used over the separate 'Bab Al Bahrain' landmark listing (4.4/21,272) since this experience covers the working souq behind the gate, not the gate alone. No hero image seeded yet — pending separate curator image-selection pass. Researched/seeded 2 Dec 2026.",
      googleMapsRating: "4.4",
      googleMapsReviewCount: 3129,
      googleMapsUrl: "https://maps.google.com/?cid=5774676433912783358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
      sport: ["formula_one"],
      moodTags: ["culture", "shopping", "history"],
      interestCategories: ["culture", "shopping"],
      pace: "active",
      physicalIntensity: 2,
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
