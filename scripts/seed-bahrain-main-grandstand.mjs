import { config } from "dotenv";
config({ path: ".env.local" });

import { readFileSync } from "fs";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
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
const slug = "main-grandstand-start-finish-podium-" + Date.now().toString(36);

// ─── 1. Upload hero image ──────────────────────────────────────────────────

const imageKey = "experiences/hero/Bahrain-Main-Grandstand.jpg";
const heroImageUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${imageKey}`;

const file = readFileSync("Images/Bahrain - Main Grandstand Representative Image.jpg");
await r2.send(new PutObjectCommand({
  Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
  Key: imageKey,
  Body: file,
  ContentType: "image/jpeg",
}));
console.log("✓ Hero image uploaded:", heroImageUrl);

// ─── 2. Content ─────────────────────────────────────────────────────────────

const bodyContent = `Buy a ticket for the Main Grandstand and you've bought the closest thing Bahrain sells to a front-row seat at the whole event, not just the race. It runs along the pit straight, directly across from the team garages, which means you watch the grid form up before lights out, every pit stop as it happens, and the podium ceremony afterward without needing a screen to tell you what's going on. It's also the largest grandstand at the circuit and the only one that's fully covered, so you're not gambling on shade in a desert that regularly pushes past 30°C in the afternoon even with a March date.

What it doesn't give you is a corner. Nothing here tracks a car actually fighting for position — you get the start, you get pit stops, you get the slowdown lap and the podium, and in between you're watching cars go past on a straight rather than battling into a braking zone. That's the honest trade: ceremony and context over wheel-to-wheel racing. If overtaking is what you came for, Turn One is the better buy. If you want to understand the shape of a full Grand Prix weekend — qualifying order, strategy calls visible in real time at the pit wall, who actually wins — Main Grandstand is built for exactly that.

The stand backs directly onto BIC's main fan zone, which in past seasons has run a stage with driver and team-principal appearances on Friday and Saturday evenings, plus a headline concert slot on one of those nights. None of that's confirmed yet for the 2027 return — lineups for this circuit don't get locked in until a few days before the race weekend itself — but it's worth knowing the fan zone exists right behind you rather than being a separate ticketed add-on, since it means your grandstand ticket effectively buys you a second, different evening's entertainment without extra cost or a venue change.

This is also the return of Formula 1 to Bahrain after a genuine, forced absence. The 2026 race was pulled from the calendar entirely and rebuilt at short notice at Sepang in Malaysia, because of the wider conflict across the Gulf that year. Sakhir gets its home race back for 2027, and the Main Grandstand is where that comeback is most visible — it's the stand the cameras cut to for the anthem, the grid walk, and the trophy lift, the same shots that make Bahrain look like a fixture on the calendar rather than a circuit that had to sit a year out.

Accessibility is handled properly here too: the Main Grandstand is one of only two stands at BIC (alongside Beyon) with dedicated wheelchair-accessible facilities, which matters at a circuit where several of the cheaper stands are open bleachers with no formal access provision at all.`;

const whyItsSpecial = `Most grandstands at most circuits sell you one slice of the race — a corner, a straight, a braking zone. Main Grandstand sells you the whole arc of a Grand Prix weekend instead: the grid forming, the lights going out, every pit stop, and then the podium itself, all from one seat, without craning for a big screen to fill in what you can't see. That's a genuinely different kind of ticket, built around ceremony and context rather than wheel-to-wheel racing, and it's honest about that trade rather than pretending to be both. For a first Bahrain weekend especially, understanding the shape of the event — who's actually winning and why, not just who's fastest through one corner — matters more than any single overtake. It's also simply the comfortable, sheltered option at a circuit that gets properly hot, and the only one of the five stands built with real festival energy sitting right behind it once the sun goes down.`;

const insiderTips = [
  "This is one of only two grandstands at the circuit (with Beyon) built with proper wheelchair-accessible seating and facilities — worth knowing before you buy if accessibility is a factor, since several of the cheaper stands are open bleachers with no formal provision at all.",
  "Because this stand sits right against BIC's main fan zone, a Main Grandstand ticket has historically doubled as access to Friday/Saturday evening driver appearances and a headline concert slot on the same site — effectively a second event bundled into the same ticket in past years, though the 2027 entertainment lineup won't be confirmed until shortly before race weekend.",
];

const whatToAvoid = "Don't buy here expecting to see real wheel-to-wheel racing — there's no corner in view from this stand, so the actual overtaking battles happen entirely out of sight between the start and the podium. If racing action is the priority, Turn One Grandstand is the better buy. Don't assume you can buy a single day — Bahrain only sells this stand as a 3-day pass covering the full weekend, so budget for all three days even if you only plan to attend on race day itself.";

const gettingThere = "Free BIC-run race-day shuttles connect the circuit to central Manama (roughly 30km north); self-driving is common and parking is available on-site.";

const practicalInfo = {
  hours: "Gates typically open several hours before the first on-track session each day — exact times confirmed closer to the 2027 race weekend",
  costRange: "Approx. US$439 (BHD165.750), 3-day pass — the only ticket type currently sold for this stand",
  bookingMethod: "Buy only through the official promoter site, bahraingp.com, or the official F1 ticket store at ticketing.formula1.com/bahrain — both list the Main Grandstand directly, and prices matched exactly between the two when checked, a good sign this is the real, current price rather than a stale or inflated one. Tickets are sold as a single 3-day pass covering practice, qualifying, and the race; there's no single-day option for this stand.",
  website: "https://www.bahraingp.com/blog/events/f1-2027/",
  reservationsRequired: false,
};

// ─── 3. Insert experience ───────────────────────────────────────────────────

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Main Grandstand — Start, Finish, and the Podium",
      subtitle: "The one seat that sees everything official, from the grid to the trophy",
      slug,
      experienceType: "fan_experience",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Bahrain International Circuit",
      address: "Bahrain International Circuit, Gulf of Bahrain Avenue, Umm Jidar, Sakhir, Bahrain",
      heroImageUrl,
      heroImageAlt: "Covered Main Grandstand at Bahrain International Circuit at night, overlooking the pit straight and team garages",
      heroImageCredit: "Founder-supplied photo",
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Sourced 1 Dec 2026: bahraingp.com/blog/events/f1-2027/ (official, price/coverage/seating), ticketing.formula1.com (official, independent price cross-match), hertz.com/racing-gold (view/layout), grandprixgrandtours.com (fan zone/concert pattern, accessibility). Google Places API lookup confirmed Bahrain International Circuit 4.6★/8,740 reviews.",
      googleMapsRating: "4.6",
      googleMapsReviewCount: 8740,
      googleMapsUrl: "https://maps.google.com/?cid=795092024638948060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
      sport: ["formula_one"],
      moodTags: ["ceremony", "podium", "comfort"],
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
  console.log("\n→ Ready to review at: http://localhost:3000/curator/review");
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
