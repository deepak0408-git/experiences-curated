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
const slug = "victory-grandstand-final-turns-" + Date.now().toString(36);

const imageKey = "experiences/hero/Bahrain-Victory-Grandstand.jpg";
const heroImageUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${imageKey}`;

const file = readFileSync("Images/Bahrain - Victory Grandstand Representative Image.jpg");
await r2.send(new PutObjectCommand({
  Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
  Key: imageKey,
  Body: file,
  ContentType: "image/jpeg",
}));
console.log("✓ Hero image uploaded:", heroImageUrl);

const bodyContent = `Victory Grandstand sits at the far end of the lap, where the back straight runs out and cars set up for the last real corner before the sprint home. It's actually two separate stands, Victory 1 and Victory 2, and which one your ticket lands you in changes what you see: Victory 2 sits closer to the apex of Turn 14 itself, the better pick if you want the corner and the lower-speed photo opportunity it creates, while Victory 1 sits further back toward Turn 11, trading some of that close-up corner detail for a view back into the infield. Ticket listings are generally upfront that your specific stand is allocated based on availability rather than chosen at purchase, so treat either outcome as a real possibility rather than assuming you'll land in your preferred half.

What's consistent across both halves is the sense of being at the business end of a lap — this is the last genuine overtaking opportunity before the field strings out onto the main straight, and whoever's leading as they clear Turn 14 is, barring a late mistake, about to take the chequered flag in front of you. Independent accounts disagree on whether you get a clean view of the finish line itself from here; treat that as a nice-to-have rather than a guarantee; what's genuinely consistent is being present for the high-speed approach and the technical braking zone that decides track position heading into the final sprint.

Covered and reserved, numbered seating puts this at the lower end of the grandstand price range at Sakhir — the most accessible covered seat at the circuit after the open bleacher stands, which makes it a sensible entry point for a first Bahrain weekend on a tighter budget without giving up shelter from the sun entirely.

This corner, like every other stand at the circuit, sat unused for the entire 2026 season when Bahrain's race moved to Sepang, Malaysia because of the wider conflict across the Gulf that year. 2027 is the race's return to its own circuit, and the final corner before the flag is as fitting a place as any to watch that return actually conclude — the moment a Bahrain Grand Prix is decided, back where it's always been decided.`;

const whyItsSpecial = `There's a particular tension to watching the closing laps of a Grand Prix from the corner where position actually gets settled, rather than from a seat where you're simply told the result after the fact. Victory Grandstand puts you at exactly that point — the last real opportunity for a late move before the field strings out for the flag, which means the margin between first and second, or between a podium and fourth place, is often decided in full view of this stand rather than somewhere else on the lap. It's also the circuit's best-value covered seat, a genuine entry point into real grandstand comfort without paying for the ceremony or the pit lane view that the pricier stands offer. For a circuit getting its home race back after a forced year away, there's something fitting about sitting at the exact point where a Bahrain Grand Prix gets decided, rather than watching that moment unfold on a screen.`;

const insiderTips = [
  "Victory Grandstand is actually two separate stands (Victory 1 and Victory 2) with meaningfully different views — Victory 2 sits closer to the Turn 14 apex for a tighter corner view, Victory 1 sits further back toward Turn 11 with more infield visibility — and tickets are generally allocated based on availability rather than letting you choose, so don't assume you'll land in whichever half a specific review or photo was taken from.",
  "At the lower end of Sakhir's grandstand pricing, this is the most accessible fully-covered seat at the circuit once you rule out the open bleacher stands — a sensible pick if shelter from the sun matters more to you than proximity to the start/finish straight.",
];

const whatToAvoid = "Don't assume a confirmed, close-up view of the finish line itself — independent accounts of this stand genuinely disagree on how much of the start/finish straight is actually visible from here, so treat any finish-line photo you've seen online as possibly taken from a specific seat or sub-stand rather than a guaranteed view from anywhere in the grandstand. Don't buy expecting the podium ceremony to be visible from your seat — that's on the opposite side of the circuit, entirely out of view from either Victory 1 or Victory 2.";

const gettingThere = "Free BIC-run race-day shuttles connect the circuit to central Manama (roughly 30km north); self-driving is common and parking is available on-site.";

const practicalInfo = {
  hours: "Gates typically open several hours before the first on-track session each day — exact times confirmed closer to the 2027 race weekend",
  costRange: "Approx. US$158 (BHD59.50), 3-day pass — the only ticket type currently sold for this stand",
  bookingMethod: "Buy only through the official promoter site, bahraingp.com, or the official F1 ticket store at ticketing.formula1.com/bahrain. Sold as a single 3-day pass covering practice, qualifying, and the race; no single-day option exists for this stand. Note your specific sub-stand (Victory 1 or Victory 2) is generally allocated based on availability, not chosen at purchase.",
  website: "https://www.bahraingp.com/blog/events/f1-2027/",
  reservationsRequired: false,
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Victory Grandstand — Where the Race Gets Decided",
      subtitle: "The last real corner before the flag, at the circuit's best-value covered seat",
      slug,
      experienceType: "fan_experience",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Bahrain International Circuit",
      address: "Bahrain International Circuit, Gulf of Bahrain Avenue, Umm Jidar, Sakhir, Bahrain",
      heroImageUrl,
      heroImageAlt: "View from Victory Grandstand at Bahrain International Circuit over the final turns and back straight",
      heroImageCredit: "Representative Image",
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Sourced 1 Dec 2026: bahraingp.com/blog/events/f1-2027/ (official, price/coverage/seating/corner position), grandprixgrandtours.com + thef1spectator.com (Victory 1 vs Victory 2 sub-stand distinction, with the finish-line visibility disagreement flagged and deliberately left unresolved rather than guessed). Google Places API lookup confirmed Bahrain International Circuit 4.6★/8,740 reviews (same venue as other grandstands).",
      googleMapsRating: "4.6",
      googleMapsReviewCount: 8740,
      googleMapsUrl: "https://maps.google.com/?cid=795092024638948060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
      sport: ["formula_one"],
      moodTags: ["racing-action", "value", "finish-line"],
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
