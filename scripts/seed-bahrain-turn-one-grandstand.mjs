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
const slug = "turn-one-grandstand-braking-zone-" + Date.now().toString(36);

const imageKey = "experiences/hero/Bahrain-Turn-One-Grandstand.jpg";
const heroImageUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${imageKey}`;

const file = readFileSync("Images/Bahrain - Turn One Grandstand Representative Image.jpg");
await r2.send(new PutObjectCommand({
  Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
  Key: imageKey,
  Body: file,
  ContentType: "image/jpeg",
}));
console.log("✓ Hero image uploaded:", heroImageUrl);

const bodyContent = `Turn One Grandstand puts you at the one corner on this circuit where races are actually won and lost in real time, not decided quietly somewhere out of sight. Cars arrive here off the main straight doing well over 300 km/h and are down to around 60 km/h by the apex — one of the three hardest braking zones on the lap, alongside Turns 4 and 14. With an extra DRS zone added before the corner in recent years, a driver who can't make an overtake stick on the straight itself often gets a second run into Turn One instead, which means genuine wheel-to-wheel contests happen here most laps, not just on lap one.

The stand itself is covered and reserved, numbered seating, sitting with a clear sightline up the main straight and into the braking zone — you see a car committing to the move before it happens, not just the aftermath. Fans and F1's own race-week previews repeatedly single this corner out as the one to watch if you want contact, late braking, and the occasional lock-up straight in front of you, rather than a procession.

Bahrain's own history backs this up. The outright lap record here — 1:31.447 — has stood since 2005, set by Pedro de la Rosa, a reminder that this circuit has hosted serious F1 racing for two decades, not just a few headline seasons. Turn One has been part of nearly every one of those races' defining overtakes, because it's the first real chance after the start to make a move stick.

That history comes with a gap in it now. The 2026 Bahrain Grand Prix never actually ran here — it was pulled from Sakhir entirely and rebuilt at short notice at Sepang in Malaysia, because of the wider conflict across the Gulf that year. 2027 is the race coming home, and Turn One is where a returning fan will see the clearest proof that Bahrain is back to being exactly the circuit it was before: the same braking zone, the same contests, the same corner that decided races a decade ago still deciding them now.

If you've never sat at a genuine action corner rather than a ceremony stand, this is the one to pick. You lose the podium and the pit lane view that Main Grandstand gives you, but you gain something Main Grandstand structurally can't offer — a seat where overtakes actually happen in front of you, lap after lap, not just on the opening one.`;

const whyItsSpecial = `A circuit can have plenty of corners, but only a handful ever earn a genuine reputation as where the racing actually happens — and at Bahrain, Turn One is that corner, not by reputation alone but by basic physics: a 300-to-60 km/h braking zone immediately after the longest straight on the lap, with an extra DRS zone feeding directly into it. That combination means a driver who loses a straight-line fight still gets a second chance to make the move stick under brakes, which is exactly the kind of contested, visible racing a grandstand ticket should buy you. It's also a seat with real continuity behind it — this corner has been deciding Bahrain Grands Prix since the circuit's earliest seasons, lap record included, which matters more than usual for a circuit returning in 2027 after being forced off its own calendar for a year. Choosing this stand over the ceremony-focused options is choosing to watch the race's most honest moments rather than its most photographed ones.`;

const insiderTips = [
  "An additional DRS zone was added directly before Turn 1 in recent seasons specifically to create a second overtaking opportunity here when the main-straight attempt fails — worth knowing if you want to understand why this corner sees repeated late-braking battles rather than just one clean pass per race.",
  "Bahrain's outright lap record (1:31.447, Pedro de la Rosa, 2005) has stood for two decades — a useful marker of how long this circuit, and this corner specifically, has been a fixture of the calendar rather than a recent addition.",
];

const whatToAvoid = "Don't expect any view of the podium or pit lane from here — this is strictly a racing-action seat, and the ceremony side of the weekend happens entirely out of sight on the opposite side of the circuit. Don't underestimate the sun exposure on the approach to your seat even though the stand itself is covered; shuttle drop-off points and walk-in queues at this grandstand have no shade, so bring water and sun protection for the walk in, not just the seat itself.";

const gettingThere = "Free BIC-run race-day shuttles connect the circuit to central Manama (roughly 30km north); self-driving is common and parking is available on-site.";

const practicalInfo = {
  hours: "Gates typically open several hours before the first on-track session each day — exact times confirmed closer to the 2027 race weekend",
  costRange: "Approx. US$315 (BHD119.00), 3-day pass — the only ticket type currently sold for this stand",
  bookingMethod: "Buy only through the official promoter site, bahraingp.com, or the official F1 ticket store at ticketing.formula1.com/bahrain, which also names this stand directly in its own listings — a good independent confirmation this is a real, currently-sold product. Sold as a single 3-day pass covering practice, qualifying, and the race; no single-day option exists for this stand.",
  website: "https://www.bahraingp.com/blog/events/f1-2027/",
  reservationsRequired: false,
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Turn One Grandstand — Where the Racing Actually Happens",
      subtitle: "A 300-to-60 km/h braking zone with a second DRS run built right into it",
      slug,
      experienceType: "fan_experience",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Bahrain International Circuit",
      address: "Bahrain International Circuit, Gulf of Bahrain Avenue, Umm Jidar, Sakhir, Bahrain",
      heroImageUrl,
      heroImageAlt: "F1 cars braking into Turn One at Bahrain International Circuit, covered grandstand full of fans in the background",
      heroImageCredit: "Representative Image",
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Sourced 1 Dec 2026: bahraingp.com/blog/events/f1-2027/ (official, price/coverage/seating/view), ticketing.formula1.com (official, independently lists this stand), F1 race programme 'need to know' + tracinginsights preview (braking zone/DRS/lap record facts). Google Places API lookup confirmed Bahrain International Circuit 4.6★/8,740 reviews (same venue as Main Grandstand).",
      googleMapsRating: "4.6",
      googleMapsReviewCount: 8740,
      googleMapsUrl: "https://maps.google.com/?cid=795092024638948060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
      sport: ["formula_one"],
      moodTags: ["racing-action", "overtaking", "high-speed"],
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
