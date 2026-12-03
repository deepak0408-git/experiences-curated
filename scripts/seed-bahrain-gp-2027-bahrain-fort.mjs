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

const slug = "bahrain-fort-qalat-al-bahrain-" + Date.now().toString(36);

const bodyContent = `Qal'at al-Bahrain was the first site in the Kingdom of Bahrain to make UNESCO's World Heritage List, inscribed on 15 July 2005 as the ancient harbour and capital of Dilmun — a Bronze Age civilisation that controlled Gulf trade routes long before Bahrain was Bahrain. The fort standing today is a Portuguese-built structure, but it sits on top of layers of continuous occupation stretching back roughly 4,000 years, which is the real reason this one site carries UNESCO status while plenty of other old Gulf forts don't.

The site museum, built specifically around the fort's own excavations, holds five exhibition halls and more than 500 artefacts recovered directly from the dig, with galleries organised across five distinct historical periods rather than one generic "ancient Gulf" narrative. It's a genuinely well-regarded example of how to build an interpretation centre around a single site's own finds rather than importing generic regional artefacts to fill space.

The museum runs Tuesday to Sunday, 8am to 8pm, closed Mondays, with free guided tours available — booking ahead is advised rather than assumed. The fort and surrounding grounds sit on Bahrain's northern coast, a genuinely different landscape from the desert setting around the circuit itself, with real sea views across the site.`;

const whyItsSpecial = `Most "ancient fort" stops on a trip like this are a single structure with a plaque. Qal'at al-Bahrain is the opposite — a Portuguese fort sitting on four millennia of continuous occupation, UNESCO-recognised specifically for what that layered history represents about Gulf trade in the Dilmun era, not for the fort's own architecture alone. For a trip otherwise built around a 2004-built racetrack and a modern capital city, this is the one stop that puts Bahrain's own timeline in genuine perspective — the country had a documented, trade-dominant civilisation here long before oil, long before F1, long before any of the rest of what a visitor usually sees.`;

const insiderTips = [
  "Book the free guided tour ahead rather than arriving and hoping one's available — it's a genuinely informative add-on given the site's layered, multi-period history, which is harder to follow without context than a single-era ruin would be.",
  "Go for the sea views as much as the history — the fort's coastal position gives a real visual break from the desert landscape around the circuit, worth building a few extra minutes into the visit just to take in.",
];

const whatToAvoid = `Don't assume this is a quick stop you can fit in on a whim — Monday closure catches visitors who show up expecting daily hours, so check the day of the week before building it into a tight itinerary. Don't treat the fort's visible structure as the whole story — the Portuguese-built fort you see is only the top layer of roughly 4,000 years of occupation, and skipping the museum's exhibition halls means missing the actual reason this site carries UNESCO status rather than being just another old fort.`;

const practicalInfo = {
  hours: "Tuesday-Sunday, 8am-8pm. Closed Mondays.",
  bookingMethod: "Free guided tours available — booking ahead advised rather than arriving unannounced.",
  website: "https://culture.gov.bh/en/visitingbahrain/CulturalTourism/Destinations/QalatalBahrainsiteandmuseum/",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Bahrain Fort — Qal'at al-Bahrain",
      subtitle: "A UNESCO site built on 4,000 years of continuous occupation, not just one fort",
      slug,
      experienceType: "cultural_site",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Bahrain Fort, northern coast",
      heroImageUrl,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      editorialNote:
        "Sources: whc.unesco.org official decision record (29 COM 8B.26, confirming 15 July 2005 inscription date — resolves a genuine conflict found across secondary sources citing both 2005 and 2007); culture.gov.bh official site/museum page (hours, free guided tours, 5 halls/500+ artefacts); stripes.com, lonelyplanet.com, bahrain-confidential.com visitor guides. Google Places lookup: Bahrain Fort 4.5/5,708 reviews, OPERATIONAL. No hero image seeded yet — pending separate curator image-selection pass. Researched/seeded 2 Dec 2026.",
      googleMapsRating: "4.5",
      googleMapsReviewCount: 5708,
      googleMapsUrl: "https://maps.google.com/?cid=16075540171640492752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
      sport: ["formula_one"],
      moodTags: ["history", "culture", "unesco"],
      interestCategories: ["culture"],
      pace: "slow",
      physicalIntensity: 2,
      budgetTier: "free",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: true,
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
