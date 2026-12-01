import { config } from "dotenv";
config({ path: ".env.local" });

import { readFileSync } from "fs";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.CLOUDFLARE_R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY,
  },
});

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "5574e929-89a3-49b1-a18e-0c2bd4b1c9c4"; // Sakhir, Bahrain
const EVENT_ID = "07e23597-720b-41e1-b8ff-419e004307ee"; // Bahrain GP 2027
const slug = "beyon-grandstand-infield-hairpin-" + Date.now().toString(36);

const imageKey = "experiences/hero/Bahrain-Beyon-Grandstand.jpg";
const heroImageUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${imageKey}`;

const file = readFileSync("Images/Bahrain - Beyon Grandstand Representative Image.jpg");
await r2.send(new PutObjectCommand({
  Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
  Key: imageKey,
  Body: file,
  ContentType: "image/jpeg",
}));
console.log("✓ Hero image uploaded:", heroImageUrl);

const bodyContent = `Beyon Grandstand — known for years as the Batelco Grandstand before a 2023 sponsor rebrand, same physical stand — sits deep in the infield, opposite the paddock, looking out over one of the busiest sequences on the lap. The consistent view across independent accounts is Turns 7 through 10: cars charging into the infield, holding through the technical section, and hammering through the hairpin at Turn 10 before accelerating away up the back straight. Sources disagree on exactly how far that sightline extends — some say you can follow cars a little further toward Turn 11, others say they're gone from view the moment they clear Turn 10 — but every account agrees this is a genuinely busy, technical stretch of track, not a single fixed point.

What you don't get here is any view of the start, the pit lane, or the podium — this stand faces entirely into the infield, with the paddock buildings behind you rather than the pit straight in front. That's a real trade, not a flaw: it buys you a long, varied stretch of racing in exchange for giving up the ceremonial side of the weekend entirely.

Covered and reserved, numbered seating puts this comfortably in the mid-tier bracket at Sakhir, priced close to Turn One Grandstand and noticeably above the cheaper open stands. It's also one of only two grandstands at the circuit, alongside Main Grandstand, built with dedicated wheelchair-accessible seating and facilities — worth knowing if several of the circuit's cheaper bleacher-style stands have no formal access provision at all.

This corner sequence sat empty for an entire season when the 2026 Bahrain Grand Prix was relocated to Sepang, Malaysia because of the wider conflict across the Gulf that year — the first time in the circuit's history its home race didn't actually happen at Sakhir. 2027 brings the full lap back into use, hairpin and infield included, and a stand built around one of the circuit's genuinely technical sections is as good a seat as any to watch that return play out corner by corner rather than just read about it on a results sheet.`;

const whyItsSpecial = `A circuit's infield is usually where the real technical character of a track lives, away from the long straights and ceremonial stands that get all the television coverage — and Beyon Grandstand puts you right in the middle of Sakhir's. Turns 7 through 10 are a genuinely busy, connected sequence rather than one isolated corner, which rewards a spectator who wants to watch cars work through a real rhythm of braking, direction change, and acceleration rather than wait for one isolated moment to happen in front of them. Giving up the start and the podium is a real cost, but it buys a longer, more varied window onto the lap than almost any other stand at the circuit offers, at a price that still sits well below the two most expensive options. For a returning circuit getting its full lap back into use after a forced year away, watching the hairpin section come back to life is its own, quieter version of the comeback story.`;

const insiderTips = [
  "This stand was known as the Batelco Grandstand until a 2023 sponsor rebrand — the same physical seat, same view, just a different name on the ticket and the signage, so don't be thrown if an older guide or photo still refers to it as Batelco.",
  "This is one of only two grandstands at the circuit (with Main Grandstand) built with proper wheelchair-accessible seating and facilities — worth knowing before you buy if accessibility matters, since several of the cheaper stands are open bleachers with no formal provision at all.",
];

const whatToAvoid = "Don't buy here expecting any view of the start, the pit lane, or the podium — this stand faces entirely into the infield with the paddock behind you, so the entire ceremonial side of the weekend happens completely out of sight. Don't assume you'll track a car continuously from Turn 7 all the way to Turn 11 — independent accounts of this stand's sightline disagree on exactly where the view ends, so treat the far edge of the visible section as uncertain rather than guaranteed.";

const gettingThere = "Free BIC-run race-day shuttles connect the circuit to central Manama (roughly 30km north); self-driving is common and parking is available on-site.";

const practicalInfo = {
  hours: "Gates typically open several hours before the first on-track session each day — exact times confirmed closer to the 2027 race weekend",
  costRange: "Approx. US$293 (BHD110.50), 3-day pass — the only ticket type currently sold for this stand",
  bookingMethod: "Buy only through the official promoter site, bahraingp.com, or the official F1 ticket store at ticketing.formula1.com/bahrain. Sold as a single 3-day pass covering practice, qualifying, and the race; no single-day option exists for this stand.",
  website: "https://www.bahraingp.com/blog/events/f1-2027/",
  reservationsRequired: false,
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Beyon Grandstand — The Infield's Technical Heart",
      subtitle: "Turns 7 through 10, including the hairpin, from deep in the infield",
      slug,
      experienceType: "fan_experience",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Bahrain International Circuit",
      address: "Bahrain International Circuit, Gulf of Bahrain Avenue, Umm Jidar, Sakhir, Bahrain",
      heroImageUrl,
      heroImageAlt: "View from covered Beyon Grandstand at Bahrain International Circuit over the infield straight at night",
      heroImageCredit: "Representative Image",
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Sourced 1 Dec 2026: bahraingp.com/blog/events/f1-2027/ (official, price/coverage/seating/name history), Hertz racing-gold + formula1.com + oversteer48.com (view description, with the Turn 10/11 sightline-extent disagreement flagged and deliberately left unresolved rather than guessed). Google Places API lookup confirmed Bahrain International Circuit 4.6★/8,740 reviews (same venue as other grandstands).",
      googleMapsRating: "4.6",
      googleMapsReviewCount: 8740,
      googleMapsUrl: "https://maps.google.com/?cid=795092024638948060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
      sport: ["formula_one"],
      moodTags: ["racing-action", "technical", "infield"],
      interestCategories: ["sport"],
      pace: "moderate",
      physicalIntensity: 1,
      budgetTier: "splurge",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: true,
      availability: "event_only",
      curationTier: "editorial",
      lastVerifiedDate: "2026-12-01",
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
