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

const slug = "al-fateh-grand-mosque-" + Date.now().toString(36);

const bodyContent = `Al Fateh Grand Mosque is one of the largest mosques in the world and holds up to 7,000 worshippers at once, but the real reason it's worth the visit isn't scale — it's that non-Muslim visitors are genuinely welcomed in, on a free guided tour, rather than left looking at the building from outside.

Visiting hours run 9am to 4pm, Sunday through Thursday and Saturday — Friday is closed to non-Muslim visitors entirely, since it's the main day of congregational prayer. Tours are free and guided, and tourists are expected to stay with the group rather than wandering independently through the building, which keeps the visit respectful of the mosque's actual function as a working place of worship rather than treating it purely as a sightseeing stop.

Dress is modest — the mosque provides robes for visitors who need them, so arriving without the right clothing isn't a reason to skip the visit, just something to plan an extra few minutes around. Confirm hours and tour availability directly before you go, since access can pause around prayer times or on religious holidays, and published hours online aren't always perfectly current.`;

const whyItsSpecial = `A building that can hold 7,000 worshippers and still runs a free, welcoming guided tour program for visitors of any faith says something real about how Bahrain positions itself among its Gulf neighbours — open rather than closed off. For a trip built mostly around a racetrack and a nightlife district, spending an hour inside the country's largest mosque, genuinely explained by someone who wants you to understand it rather than just observe it, is the one stop that gives real context to everything else you're seeing in Bahrain that week.`;

const insiderTips = [
  "Call ahead (bahrain.com lists +973 17727773 for the mosque) before building a specific day around visiting — tour availability can pause for prayer times or holidays that don't always show up in a quick online search.",
  "Don't worry about arriving under-dressed — robes are provided on-site for visitors who need them, so a lack of modest clothing packed for the trip isn't a reason to skip this stop.",
];

const whatToAvoid = `Don't plan a Friday visit — the mosque is closed to non-Muslim visitors that day specifically, since it's the week's main day of congregational prayer, and this is a hard closure, not just quieter hours. Don't wander off from the guided tour group once inside — visitors are expected to stay with the group rather than explore independently, and treating it like a self-guided museum visit misreads what the mosque is actually asking of guests.`;

const practicalInfo = {
  hours: "9:00am-4:00pm, Sunday-Thursday and Saturday. Closed to non-Muslim visitors on Friday.",
  bookingMethod: "Free guided tours — call ahead to confirm availability (bahrain.com lists +973 17727773) rather than arriving unannounced, since access can pause for prayer times or holidays.",
  website: "https://www.bahrain.com/en/al-fateh-grand-mosque",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Al Fateh Grand Mosque",
      subtitle: "A free guided tour through one of the world's largest mosques",
      slug,
      experienceType: "cultural_site",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Juffair",
      address: "Al Fateh Highway, Juffair, Manama, Bahrain",
      heroImageUrl,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      editorialNote:
        "Sources: bahrain.com official Al Fateh Grand Mosque page (hours, phone number); blog.wego.com visitor guide (guided-tour requirement, Friday closure, free tours); aaa.com TripCanvas (7,000 worshipper capacity, Friday closure confirmation). Google Places lookup: Al Fateh Grand Mosque 4.8/6,087 reviews, OPERATIONAL. No official published dress-code text found beyond general modest-dress + robes-provided guidance (traveldojo.com, lower confidence, flagged as such) — stated honestly rather than invented in more specific detail. No hero image seeded yet — pending separate curator image-selection pass. Researched/seeded 2 Dec 2026.",
      googleMapsRating: "4.8",
      googleMapsReviewCount: 6087,
      googleMapsUrl: "https://maps.google.com/?cid=7715333844424253821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
      sport: ["formula_one"],
      moodTags: ["culture", "history", "free"],
      interestCategories: ["culture"],
      pace: "slow",
      physicalIntensity: 1,
      budgetTier: "free",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: true,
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
