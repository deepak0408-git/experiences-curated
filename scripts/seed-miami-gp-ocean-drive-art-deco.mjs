import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-ocean-drive-art-deco-" + Date.now().toString(36);

const bodyContent = `Ocean Drive at night, during race week, is a different thing entirely from Ocean Drive at 9am — and the daytime version is the one that actually rewards slowing down and looking at what's in front of you. The Art Deco Historic District has been listed on the National Register of Historic Places since 1979 and contains roughly 800 designated historic buildings, running between 5th and 23rd Streets along Ocean Drive, Collins Avenue, and Washington Avenue. The most photographed stretch — the pastel hotel facades everyone's seen in photos — sits on Ocean Drive specifically between 5th and 15th Streets.

What you're actually looking at is a specific regional variant called Tropical Deco, distinct from the Art Deco movement that originated in 1910s France and spread globally by the mid-1920s. Miami Beach's version adapted the style for its climate and setting: nautical motifs, pastel colour palettes, floral relief details, and a genuinely clever architectural feature called "eyebrows" — horizontal ledges built into the facades specifically to shade windows from direct Florida sun, functional design dressed up as decoration. The district also mixes in Mediterranean Revival and MiMo (Miami Modern) buildings alongside the pure Deco pieces, so it's not a single uniform style even within one historic district.

The Miami Design Preservation League runs daily guided walking tours starting at 10:30am, departing from the Art Deco Welcome Center at 1001 Ocean Drive, which is itself open daily from 9am to 5pm and a good first stop regardless of whether you join a formal tour. A free self-guided route exists too, running from the Welcome Center to the Delano hotel, if a scheduled tour time doesn't fit your race-week itinerary.

The area's history explains why it looks the way it does: farmland growing coconuts through the early 1900s, transformed by the railroad's 1896 arrival, then boomed into a vacation destination through the 1930s specifically during the Art Deco movement's peak, before drifting into a quieter post-war retirement-community phase and eventually being rediscovered and restored into the cultural and entertainment hub it is today.`;

const whyItsSpecial = `Most visitors experience Ocean Drive exactly once, after dark, as a backdrop to a night out — and that version genuinely is fun, but it tells you nothing about why this specific stretch of pastel buildings became internationally famous architecture rather than just another beachfront strip.

Seeing it by day, with an actual understanding of what Tropical Deco is and why those "eyebrow" ledges exist, turns the same walk into something closer to a real historical argument: a regional variant of a global design movement, adapted specifically for Florida heat and light, preserved deliberately rather than by accident, now protected as one of America's largest collections of this architecture anywhere. That's a genuinely different kind of morning than a photo stop between race sessions.`;

const insiderTips = [
  "Walk Ocean Drive specifically between 5th and 15th Streets if you only have time for one stretch — it's the most architecturally dense and most photographed section of the entire district for a reason.",
  "Stop at the Art Deco Welcome Center at 1001 Ocean Drive even if you don't have time for the full guided tour — it's open 9am-5pm daily and gives you enough context to actually understand what you're looking at on a self-guided walk afterward.",
];

const whatToAvoid = `Don't assume every pastel building on Ocean Drive is part of the historic district — the area mixes genuine Art Deco, Mediterranean Revival, and MiMo architecture alongside newer construction built to blend in, so a guided tour or the Welcome Center's materials will tell you more than guessing by eye. And don't try to combine this with a late-night Ocean Drive visit in the same day expecting the same experience — the daytime architectural walk and the nighttime bar-and-restaurant scene are genuinely different versions of the same street, and treating one as a substitute for the other means missing half of what makes the area interesting.`;

const practicalInfo = {
  hours: "Art Deco Welcome Center: daily 9am-5pm. Guided MDPL walking tours: daily, starting 10:30am. The district itself is walkable any time.",
  costRange: "Guided walking tour typically US$25-30/person; self-guided route is free",
  bookingMethod: "Book guided tours directly through the Miami Design Preservation League's site, or pick up the free self-guided route map at the Welcome Center.",
  website: "https://www.mdpl.org, https://www.miamiandbeaches.com/l/attractions/art-deco-historic-district/2116",
};

const gettingThere = "Ocean Drive, South Beach, Miami Beach, FL — roughly 30-45 minutes from Hard Rock Stadium by car depending on traffic; walkable from most South Beach hotels.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "South Beach & Ocean Drive — Art Deco by Day",
      subtitle: "800 historic buildings, Tropical Deco, and the morning version of a street most people only see at night",
      slug,
      experienceType: "cultural_site",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "South Beach",
      address: "Ocean Drive, Miami Beach, FL 33139",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "District-wide cultural/architectural experience, not a single rateable venue — Google Places rating not applicable per skill §2c's exception for broad districts. History (1896 railroad, 1930s Deco boom, post-war retirement phase, modern revival), Tropical Deco characteristics ('eyebrows', nautical motifs, pastel palette), 1979 National Register listing, ~800 designated buildings, and MDPL walking tour details (10:30am daily, Art Deco Welcome Center 1001 Ocean Drive, 9am-5pm) sourced from miamiandbeaches.com and freetoursbyfoot.com, cross-checked 17 Oct 2026.",
      sport: ["formula_one"],
      moodTags: ["cultural"],
      interestCategories: ["culture", "architecture"],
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
