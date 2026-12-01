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
const slug = "university-grandstand-turns-2-3-4-" + Date.now().toString(36);

const imageKey = "experiences/hero/Bahrain-University-Grandstand.jpg";
const heroImageUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${imageKey}`;

const file = readFileSync("Images/Bahrain - University Grandstand Representative Image.jpg");
await r2.send(new PutObjectCommand({
  Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
  Key: imageKey,
  Body: file,
  ContentType: "image/jpeg",
}));
console.log("✓ Hero image uploaded:", heroImageUrl);

const bodyContent = `University Grandstand is actually three separate stands sold as one ticket — University 1, 2, and 3 — stacked along the uphill run from Turn 2 through Turn 3 and into the braking zone for Turn 4. That's a genuinely wide window onto the circuit rather than a single fixed point: you watch cars climb out of the opening corner, hold a line through the following kink, then brake hard again into one of the circuit's recognised overtaking zones, all without turning your head.

Turn 3-into-4 is one of two places on this lap where DRS genuinely changes the race, not just the lap time — sources differ on whether F1's own numbering currently calls this the first or second zone (the numbering changed after a zone was added near Turn 10), but the effect for a spectator is the same either way: cars arrive here with a real speed advantage available to the chasing car, and the braking zone into Turn 4 is where that advantage either gets converted into a pass or doesn't. You're watching the sharp end of a strategy decision play out in real time, not a procession.

Being covered and reserved, numbered seating, this is one of the more comfortable mid-tier options at the circuit — a genuine step up from the open bleacher stands in both shelter and seat security, at a price that still sits toward the lower end of the grandstand range. The elevated, uphill position also means you're looking slightly down onto the track rather than straight across it, which widens what's actually visible from a single seat.

Like every stand at Sakhir, this one sat empty for the 2026 running of the race — Bahrain's calendar slot was moved to Sepang, Malaysia that year because of the wider conflict across the Gulf, the first time in the circuit's history the race didn't happen at its own home. 2027 brings it back, and a stand built around watching three corners' worth of racing rather than one ceremonial moment is as good a way as any to feel that the full rhythm of a Bahrain weekend is genuinely back, not just the headline fact of the race itself.`;

const whyItsSpecial = `Most grandstands fix you to one view: a straight, a single corner, a braking zone. University Grandstand's real trick is that it's actually three stands in a row, which means the ticket buys you a moving sequence instead of a static frame — cars climbing out of Turn 2, holding their line through Turn 3, then committing to a real overtaking brake zone into Turn 4, all visible without needing to track a car across a fence line or lose it behind a stand. That width of view is a genuinely different way to watch a Grand Prix than sitting somewhere built around a single moment, and it rewards someone who wants to follow the whole shape of a battle between two cars rather than catch its single decisive instant. Add in a real comfort upgrade over the circuit's cheaper bleacher stands, at a price that's still one of the more accessible on offer, and this is the pick for someone who wants genuine racing content without paying Main Grandstand or Turn One prices for it.`;

const insiderTips = [
  "University Grandstand is actually three physically separate stands (University 1, 2, and 3) sold under one ticket — if being close to the Turn 4 braking zone specifically matters more to you than the Turn 2 view, it's worth asking which numbered sub-stand your specific block sits in rather than assuming the ticket puts you in the same spot as everyone else who bought 'University.'",
  "The corner sequence here (Turn 2 into Turn 3 into the Turn 4 braking zone) sits at the uphill section of the lap, which means you're looking slightly down onto the track rather than level with it — a genuinely different, often clearer sightline than the flat straight-line view most other mid-tier stands offer.",
];

const whatToAvoid = "Don't expect a single, fixed, close-up view the way a corner-specific stand like Turn One gives you — University's whole appeal is breadth across three corners, which means no single moment is as tightly framed as a dedicated apex seat. Don't assume 'University' puts you in exactly the same physical spot as every other buyer of this ticket — it's three separate sub-stands (1, 2, 3) along the same run, and which one you're actually seated in changes which part of the sequence you see best.";

const gettingThere = "Free BIC-run race-day shuttles connect the circuit to central Manama (roughly 30km north); self-driving is common and parking is available on-site.";

const practicalInfo = {
  hours: "Gates typically open several hours before the first on-track session each day — exact times confirmed closer to the 2027 race weekend",
  costRange: "Approx. US$169 (BHD63.75), 3-day pass — the only ticket type currently sold for this stand",
  bookingMethod: "Buy only through the official promoter site, bahraingp.com, or the official F1 ticket store at ticketing.formula1.com/bahrain. Sold as a single 3-day pass covering practice, qualifying, and the race; no single-day option exists for this stand.",
  website: "https://www.bahraingp.com/blog/events/f1-2027/",
  reservationsRequired: false,
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "University Grandstand — Three Corners, One Ticket",
      subtitle: "An uphill sweep from Turn 2 through the Turn 4 braking zone",
      slug,
      experienceType: "fan_experience",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Bahrain International Circuit",
      address: "Bahrain International Circuit, Gulf of Bahrain Avenue, Umm Jidar, Sakhir, Bahrain",
      heroImageUrl,
      heroImageAlt: "Covered University Grandstand at Bahrain International Circuit, elevated view over multiple turns at night",
      heroImageCredit: "Representative Image",
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Sourced 1 Dec 2026: bahraingp.com/blog/events/f1-2027/ (official, price/coverage/seating/sub-stand structure), grandprixgrandtours.com (location description, with a DRS zone-numbering discrepancy flagged and deliberately left unresolved in the copy rather than guessed), formula1.com/racefans.net (DRS zone-numbering history). Google Places API lookup confirmed Bahrain International Circuit 4.6★/8,740 reviews (same venue as other grandstands).",
      googleMapsRating: "4.6",
      googleMapsReviewCount: 8740,
      googleMapsUrl: "https://maps.google.com/?cid=795092024638948060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
      sport: ["formula_one"],
      moodTags: ["racing-action", "value", "comfort"],
      interestCategories: ["sport"],
      pace: "moderate",
      physicalIntensity: 1,
      budgetTier: "moderate",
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
