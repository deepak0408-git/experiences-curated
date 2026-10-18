import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-little-havana-calle-ocho-" + Date.now().toString(36);

const bodyContent = `Calle Ocho — Southwest 8th Street — is Little Havana's main artery, and a morning spent here is the clearest, fastest way to feel Miami's Cuban exile history rather than just read about it. This isn't a curated tourist recreation; it's a genuinely lived-in neighbourhood that happens to be extraordinarily photogenic and extraordinarily good for coffee.

Versailles is the essential stop, a Cuban restaurant and bakery that's been Miami's unofficial Cuban-exile community living room for decades, as much a political and social institution as a place to eat. Order a cafecito at the walk-up ventanita window even if you don't sit down for a full meal — it's the fastest, most authentic way to experience the place. The croquetas and pastelitos are worth the visit on their own. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=12107664132689317806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

For cigars, El Titan de Bronze is the real deal — a family-owned, hand-rolling cigar shop where you can watch torcedores actually roll cigars on-site rather than buying mass-produced stock dressed up with a Little Havana label. It's a small, high-quality operation, which means its review sample is smaller than Versailles's enormous one, but the rating and the hands-on rolling process both back up its reputation among genuine cigar enthusiasts rather than tourists buying a souvenir. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=14052884134003344903&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

Finish at Domino Park (officially Maximo Gomez Park), a small fenced plaza where Little Havana's older generation gathers daily to play dominoes with real intensity — it's a genuine community ritual, not a performance for visitors, though spectators are welcome to watch from outside the fence. This is Friday-morning material specifically: race weekend's Friday practice sessions leave the rest of the day open, and Little Havana rewards a relaxed, unhurried visit rather than a rushed one squeezed between track sessions.`;

const whyItsSpecial = `A lot of "cultural neighbourhood" stops on a travel itinerary end up feeling staged — a few murals, a gift shop, a photo opportunity. Little Havana resists that because it was never built for visitors in the first place; it's the actual geographic and emotional center of Miami's Cuban exile community, and everything genuinely interesting about it — Versailles's role as a community gathering place, the real skill behind El Titan de Bronze's hand-rolled cigars, the unselfconscious intensity of a Domino Park game — exists independent of tourism.

That's precisely what makes a morning here worth the detour from race week's usual circuit of hotels and Fan Fest. You're not watching a recreation of Cuban-American culture. You're standing inside a few blocks of it, on a street that's been exactly this for generations.`;

const insiderTips = [
  "Order your cafecito at Versailles's walk-up ventanita window rather than waiting for a full sit-down table — it's faster, it's how locals actually get their coffee, and it's genuinely the more authentic way to experience the place on a tight race-weekend schedule.",
  "At El Titan de Bronze, ask to watch the torcedores actually rolling cigars before you buy — it's a genuine working cigar shop, not a retail display, and seeing the process is part of what makes the purchase worth it.",
];

const whatToAvoid = `Don't expect Domino Park to be a performance put on for tourists — the games are real, the players are serious, and treating it like a photo backdrop rather than a community space to respectfully observe from outside the fence will read as exactly what it is. And don't assume every cigar shop with a Little Havana storefront is doing genuine hand-rolling on-site — some sell imported or lower-quality house brands dressed up for tourist foot traffic, so a shop like El Titan de Bronze that visibly rolls in-house is a meaningfully different experience from a generic souvenir cigar stand.`;

const practicalInfo = {
  hours: "Versailles: typically open daily from early morning into late evening. El Titan de Bronze: typically Monday-Saturday daytime hours. Domino Park: daylight hours, busiest mid-morning to afternoon.",
  costRange: "Cafecito roughly US$2-4; a full Cuban meal at Versailles roughly US$15-25/person; hand-rolled cigars at El Titan de Bronze roughly US$10-30+ depending on size and blend",
  bookingMethod: "No booking required for any of these — walk in. Versailles can have a wait for sit-down tables at peak times; the ventanita window is faster.",
  website: "https://www.versaillesrestaurant.com, https://eltitandebronze.com",
};

const gettingThere = "Calle Ocho (SW 8th St), Little Havana, roughly 25-35 minutes from Hard Rock Stadium by car depending on traffic. Best visited as a standalone Friday or off-session outing rather than squeezed between race sessions.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Little Havana's Calle Ocho — Cuban Coffee & Cigars",
      subtitle: "A cafecito at Versailles, hand-rolled cigars, and real dominoes at the park",
      slug,
      experienceType: "neighborhood",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Little Havana",
      address: "SW 8th St, Miami, FL 33135",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Multi-venue experience — Versailles Restaurant Cuban Cuisine (4.5/28,301 reviews, place id ChIJt9yvFgu32YgRrk-vKGEQB6g) and El Titan de Bronze (4.8/154 reviews, place id ChIJj0doCvO22YgRBwb-HKrfBcM) ratings via Google Places API (New) searchText, 17 Oct 2026. El Titan de Bronze's smaller review count (154, just above the ~20-30 thin-sample threshold) corroborated by its distinctive, verifiable hand-rolling-on-site business model per stogiepress.com and visitflorida.com, treated as a genuine signal rather than a thin-sample risk. Domino Park/Maximo Gomez Park detail from timeout.com and chase.com Little Havana guides. MULTI_VENUE_RATINGS entry required in app/experience/[slug]/page.tsx with venueCount: 2 (Domino Park not individually rated — community space, not a commercial venue) — pending, see pack-build status.",
      sport: ["formula_one"],
      moodTags: ["cultural", "food"],
      interestCategories: ["food", "culture"],
      pace: "slow",
      physicalIntensity: 2,
      budgetTier: "budget",
      budgetCurrency: "USD",
      bestSeasons: ["apr", "may"],
      advanceBookingRequired: false,
      availability: "perennial",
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
