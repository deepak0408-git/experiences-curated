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

const slug = "getting-to-sakhir-bahrain-gp-" + Date.now().toString(36);

const bodyContent = `Bahrain International Circuit sits roughly 30 kilometres south of central Manama — a genuine 30 to 40 minute drive in normal traffic, longer on race day itself — and there is no public bus route that serves it. Public transport in Bahrain is limited generally, and the circuit specifically isn't on any regular city bus line, so getting there means a rental car, a taxi, a ride-hailing app, or the free race-week shuttles.

During race week, BIC runs free shuttle buses connecting downtown Manama, the circuit, and the airport — the simplest and cheapest option if your hotel is anywhere near one of the pickup points, and it removes the need to navigate parking or surge pricing entirely. These shuttles only run in the specific window around the race weekend, not year-round, so they're not a fallback for an ordinary pre-race or post-race day trip.

Outside shuttle hours, a metered taxi or a ride-hailing app (Uber and Careem both operate in Bahrain) is the standard option. Fares from Manama to the circuit vary by source — rough estimates put a taxi fare on that route in the region of 15-20 Bahraini dinar, and a separate reference point puts the same drive at roughly US$30-40, with Uber or Careem's app-quoted price generally coming in lower than a street taxi's metered fare. The airport sits a little further out than central Manama — commonly cited at around 35-40 kilometres from the circuit — so a direct airport-to-circuit transfer takes longer than the Manama figure above; always get a live in-app quote rather than relying on either estimate, since both platforms show the fare before you confirm.

If you're driving yourself, the route from Manama runs south on Bahrain's main highway network with clear signage toward Sakhir — straightforward outside race weekend, but expect genuine congestion approaching the circuit on race day itself, when traffic concentrates onto the same limited road network all at once.`;

const whyItsSpecial = `Bahrain is one of the few F1 host cities where the circuit genuinely isn't part of the city's everyday transport network — it sits alone in the desert, built for exactly this one purpose, which means getting there is never an afterthought the way catching a city metro to a downtown street circuit might be. That makes the free race-week shuttle genuinely valuable rather than a marketing nicety: it's solving a real, structural transport gap that exists specifically because of where and how this circuit was built, not duplicating a bus route that already exists.`;

const insiderTips = [
  "Check the exact shuttle pickup points and operating hours as soon as they're published for your race year — they're announced closer to the event and aren't a fixed, year-to-year identical schedule, so don't assume last year's pickup location still applies.",
  "Book an Uber or Careem rather than hailing a street taxi if you want price certainty — both apps show the fare upfront before you confirm, while a metered street taxi's final fare depends on traffic and route, which can run higher on race day congestion.",
];

const whatToAvoid = `Don't assume the free race-week shuttles run on a normal city bus timetable you can just show up for — they operate on a specific race-weekend schedule tied to session times, so check the actual published hours rather than guessing based on when the track gates open. Don't plan a tight airport-to-circuit connection on race day itself assuming the 30-40km distance translates directly to drive time — race-day traffic concentrates onto Bahrain's limited road network leading to Sakhir, and the actual journey can run meaningfully longer than an off-peak estimate.`;

const practicalInfo = {
  bookingMethod:
    "No booking needed for the free BIC race-week shuttles — just confirm pickup points/times once published. For taxis, use Uber or Careem for an upfront fare quote, or a metered street taxi (Bahrain Taxi Group, Speedy Motors, Arabian Taxi) if hailing directly.",
  costRange: "Taxi/rideshare, Manama to circuit: roughly 15-20 BHD (~US$30-40)",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Getting to Sakhir — Shuttle, Taxi & Driving",
      subtitle: "No public bus reaches the circuit — here's what actually gets you there",
      slug,
      experienceType: "transit",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Sakhir",
      heroImageUrl,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere:
        "From Manama, drive or take a taxi/rideshare south on Bahrain's main highway network toward Sakhir — roughly 30km, 30-40 minutes outside race-day traffic. No public bus route serves the circuit. Free BIC shuttle buses run between downtown Manama, the airport, and the circuit during race week only.",
      editorialNote:
        "Sources: rome2rio.com (Manama-to-circuit distance/fare estimates, 31km, $30-40); multiple F1 travel guides (f1destinations.com, thef1spectator.com, gpdestinations.com) confirming no public bus access and free race-week shuttle pattern; uber.com Bahrain airport page confirming Uber/Careem operate in-market. Fare figures are estimates from secondary sources, not an official fixed tariff — stated as a range, not a confirmed exact price. Researched/seeded 2 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["practical", "planning"],
      interestCategories: ["sport"],
      pace: "moderate",
      physicalIntensity: 1,
      budgetTier: "budget",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: false,
      availability: "event_only",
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
