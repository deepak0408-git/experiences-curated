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

const slug = "tree-of-life-bahrain-" + Date.now().toString(36);

const bodyContent = `The Tree of Life stands completely alone in the Sakhir desert — a single mesquite tree, believed to be over 400 years old, with no other vegetation of any real size nearby and no visible water source anywhere close. It sits roughly 35 kilometres from Manama and about 2 kilometres from Jebel Dukhan, Bahrain's highest point, in the same general desert that surrounds the circuit itself.

Nobody actually knows for certain how it survives. The leading explanation is a genuinely deep root system — estimates for the taproot's depth vary by source, with figures ranging from roughly 35 to 50 metres, deep enough to reach groundwater no visitor would ever see at the surface. Other theories floated over the years include an underground stream, a subterranean water source as far as three kilometres away, or moisture carried in on sea breeze — none of them conclusively proven, which is genuinely part of what makes the tree a real talking point rather than just an old tree with a plaque.

It's a short visit by design — most people spend 10 to 15 minutes here, not a half-day stop — but it's a striking one precisely because of how little there is around it. No crowds of vegetation, no competing landmarks, just one tree that's clearly been standing through centuries of a landscape that offers it nothing obvious to live on.`;

const whyItsSpecial = `Most "natural wonder" stops come with an explained mechanism — a canyon carved by a river, a formation dated by geologists. The Tree of Life's actual appeal is that nobody has settled the question of how it's alive at all, and that unresolved mystery, sitting in the same desert as the circuit you're there to watch a race at, is a genuinely different kind of stop from anything else on this trip. It rewards curiosity rather than scale — there's nothing large or dramatic to look at, just one tree that's quietly outlasted four centuries of a climate that shouldn't support it.`;

const insiderTips = [
  "Go early morning or late afternoon rather than midday — there's zero shade anywhere near the tree, and the open desert setting that makes it striking also means no shelter from direct sun at the hottest part of the day.",
  "Treat this as a quick add-on to a longer Sakhir-area day (paired with the circuit itself or Bahrain Fort) rather than a standalone trip — most visitors are done in 10-15 minutes, and the drive out to a single tree in open desert is a lot of travel time for that short a stop on its own.",
];

const whatToAvoid = `Don't expect a visitor centre, shade structure, or any real facilities on site — this is genuinely just a tree in open desert with minimal infrastructure around it, not a developed attraction. Don't treat any single explanation for how the tree survives as settled fact — sources genuinely disagree on root depth, the exact mechanism, and even the tree's precise species, and presenting one theory as the confirmed answer misrepresents a question that's still genuinely open.`;

const practicalInfo = {};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "The Tree of Life",
      subtitle: "A 400-year-old tree alone in the desert, with no confirmed explanation for how it survives",
      slug,
      experienceType: "natural_wonder",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Sakhir desert, near Jebel Dukhan",
      heroImageUrl,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      editorialNote:
        "Sources: en.wikipedia.org (Tree of Life, Bahrain); nautil.us 'You need to know about Bahrain's loneliest tree' (root depth estimate ~35m/115ft); bahrain.com official page; atlasobscura.com, lonelyplanet.com visitor guides. Two genuine source conflicts flagged honestly rather than resolved by guessing: root-depth estimates range 35-50m across sources, and species is given as Prosopis cineraria by most sources but Prosopis juliflora by Wikipedia's current page — body copy avoids stating either species name as settled fact given the conflict. Google Places lookup: Tree of Life Bahrain 4.3/6,450 reviews, OPERATIONAL. No hero image seeded yet — pending separate curator image-selection pass. Researched/seeded 2 Dec 2026.",
      googleMapsRating: "4.3",
      googleMapsReviewCount: 6450,
      googleMapsUrl: "https://maps.google.com/?cid=7654736696645828913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
      sport: ["formula_one"],
      moodTags: ["nature", "mystery", "desert"],
      interestCategories: ["nature"],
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
