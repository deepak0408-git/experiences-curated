import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-wynwood-walls-" + Date.now().toString(36);

const bodyContent = `Wynwood Walls opened in 2009 as a deliberate act of urban reinvention, not a gallery that happened to end up outdoors. Developer Tony Goldman, who'd already reshaped South Beach, New York's SoHo, and Center City Philadelphia earlier in his career, bought up a stretch of rundown Wynwood warehouses and invited street artists to cover them, with the explicit goal of building a working community of artists rather than a tourist attraction. It worked almost immediately, and the wider Wynwood neighbourhood grew up around it into Miami's established arts district, now tightly tied to the annual Art Basel Miami fair.

What started as open-air walls has since become a properly enclosed, curated space — walking through it today feels more like a museum with a roof missing than a random cluster of murals you'd stumble across on a city walk. Goldman's daughter, Jessica Goldman Srebnick, now runs the project as chief curator through Goldman Global Arts, and the roster of artists represented reads like a who's-who of contemporary street and mural art — rotating pieces mean no two visits are guaranteed to show the same walls, which is part of the draw for repeat visitors.

The neighbourhood around Wynwood Walls has grown into its own genuine destination — breweries, galleries, independent boutiques, and a dense cluster of restaurants have filled in around the original murals, so a visit here easily expands from a quick photo stop into a half-day wander if you let it. This is Friday-or-off-day material during race week: the murals and the neighbourhood reward unhurried walking, not a rushed in-and-out between sessions.

For 2024, Wynwood Walls marked its 15th anniversary with a 284-page book from Assouline, Street Art Icons: The Story of Wynwood Walls — a real signal of how seriously the project is now treated as a documented piece of contemporary art history rather than a passing Instagram backdrop.`;

const whyItsSpecial = `Most "arts district" tourist stops are either genuinely important cultural sites that happen to attract crowds, or crowd-pleasing attractions dressed up in cultural language. Wynwood Walls is unusual in being both at once, deliberately — Tony Goldman built it specifically to be a working artist community that also happened to transform a derelict industrial neighbourhood into one of Miami's most visited areas.

The fact that it's become enclosed and more museum-like over the years, rather than staying scrappy and open-air, tells you something about how the project is now regarded: not as a temporary art-world moment but as a genuine, lasting piece of the city's cultural infrastructure, serious enough to warrant its own Assouline retrospective at 15 years old.`;

const insiderTips = [
  "Visit on a weekday morning if you want to actually photograph the murals without crowds — Wynwood gets genuinely busy by afternoon, especially on weekends, and race week adds extra visitor volume on top of the normal pattern.",
  "Budget real time to wander beyond the enclosed Wynwood Walls space itself — the surrounding blocks are covered in additional murals and street art that aren't part of the curated, ticketed area, so a lot of the neighbourhood's best material is genuinely free to see just by walking the streets around it.",
];

const whatToAvoid = `Don't expect the same murals you might have seen in old photos or a previous visit — this is a rotating, actively curated space, and pieces get painted over and replaced regularly, so treating it as a fixed, unchanging attraction will set you up for disappointment if you're chasing one specific remembered piece. And don't rush through in the ten minutes a lot of race-week itineraries allocate — the enclosed space alone takes real time to see properly, and the surrounding neighbourhood's restaurants, galleries, and additional street art reward a much longer visit than a quick drive-by stop.`;

const practicalInfo = {
  hours: "Typically open daily, roughly 11am-9pm, though exact hours vary — check the official site before visiting",
  costRange: "General admission typically around US$12-16; free to walk the surrounding neighbourhood's additional street art",
  bookingMethod: "Tickets available at the gate or in advance through the official Wynwood Walls site.",
  website: "https://thewynwoodwalls.com",
};

const gettingThere = "2520 NW 2nd Ave, Miami, FL 33127 — roughly 25-35 minutes from Hard Rock Stadium by car depending on traffic.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Wynwood Walls & the Arts District",
      subtitle: "The warehouse-turned-museum that built Miami's arts scene around it",
      slug,
      experienceType: "cultural_site",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Wynwood",
      address: "2520 NW 2nd Ave, Miami, FL 33127",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Single-venue experience — Wynwood Walls, 4.7/49,664 reviews via Google Places API (New) searchText, 17 Oct 2026 (place id ChIJ98BffLK22YgRsymdIvOgjNA). History (Tony Goldman's 2009 founding, prior South Beach/SoHo/Philadelphia revitalization work, Goldman Srebnick's current chief curator role, 2012 death), enclosed-museum evolution, and 15th-anniversary Assouline book sourced from blog.vandalog.com and miaminewtimes.com, cross-checked 17 Oct 2026.",
      sport: ["formula_one"],
      moodTags: ["cultural"],
      interestCategories: ["art", "culture"],
      pace: "slow",
      physicalIntensity: 2,
      budgetTier: "budget",
      budgetCurrency: "USD",
      bestSeasons: ["apr", "may"],
      advanceBookingRequired: false,
      availability: "perennial",
      curationTier: "editorial",
      lastVerifiedDate: "2026-10-17",
      googleMapsRating: "4.7",
      googleMapsReviewCount: 49664,
      googleMapsUrl: "https://maps.google.com/?cid=15027563022746724787&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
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
