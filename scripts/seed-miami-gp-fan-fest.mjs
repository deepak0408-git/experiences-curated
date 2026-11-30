import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-fan-fest-" + Date.now().toString(36);

const bodyContent = `Fan Fest at Lummus Park is the one piece of Miami race week that costs nothing to attend and doesn't require a circuit ticket at all — a genuine five-day, free, beachfront festival running from the Wednesday before race day through Sunday itself, right on South Beach rather than out at Hard Rock Stadium. For anyone traveling without a race ticket, or anyone who wants a taste of the weekend's energy without committing to a full day at the circuit, this is the real alternative.

The schedule runs shorter on the opening two days and longer as the weekend builds: 2pm-6pm on the Wednesday and Thursday before the race, then expanding to noon-6pm from Friday through Sunday, matching the circuit's own practice-qualifying-race rhythm even though the festival itself sits miles away on the beach. Every on-track session gets shown live on big screens at the festival's main stage, so you're not actually missing the racing by choosing the beach over the grandstand — you're just watching it in a completely different atmosphere.

The programming goes well beyond passive screen-watching. Past editions have featured an Aston Martin show car on display, Red Bull-branded racing simulators and pit stop challenge activations, live DJ sets, food and beverage vendors, a champagne garden, sand sculptures, and even slot car racing for a more hands-on, lower-key activity between the bigger attractions. Driver appearances have also featured at the main stage in past years, though the specific lineup and timing understandably varies and isn't confirmed far in advance.

Free tickets are released through the official Miami Grand Prix site rather than requiring any purchase — worth reserving ahead of time even though it's free, since demand for a popular free beachfront event during the biggest week on Miami's calendar is genuinely real, and a reserved spot removes any uncertainty about getting in.`;

const whyItsSpecial = `Most Grand Prix weekends draw a hard line between "people with circuit tickets" and "everyone else," with the everyone-else group left outside looking in. Fan Fest is Miami's deliberate answer to that gap — a genuinely substantial, multi-day, free event that gives anyone in town for race week a real stake in the weekend, not a watered-down consolation experience.

What makes it worth prioritizing even if you do have circuit tickets is the setting itself: watching the same live sessions on a big screen, on the beach, with driver appearances and real activations happening around you, is a fundamentally different atmosphere than a grandstand seat — looser, more social, more about the whole week's energy than any single session. Treating it as something only for people without race tickets undersells what it actually offers.`;

const insiderTips = [
  "Reserve your free Fan Fest ticket in advance through f1miamigp.com/fan-fest rather than assuming walk-in access — it costs nothing, but a popular free beachfront event during race week genuinely does fill up.",
  "Go on the Wednesday or Thursday before the race if you want a calmer, less crowded version of Fan Fest — the shorter 2pm-6pm hours on those days see noticeably less foot traffic than the noon-6pm Friday-through-Sunday stretch when race week is in full swing.",
];

const whatToAvoid = `Don't assume Fan Fest replaces the need for an actual circuit ticket if watching the race live, in person, trackside is the whole point of your trip — this is a genuinely great complement to race weekend, not a substitute for actually being at Hard Rock Stadium if that's specifically what you're after. And don't skip reserving a ticket just because it's free — showing up without one on a busy Saturday or Sunday risks finding the event at capacity, especially since free events can draw larger, less predictable crowds than paid ones.`;

const practicalInfo = {
  hours: "Wed-Thu: 2pm-6pm; Fri-Sun: noon-6pm, across the 5 days of race week (exact 2027 dates TBC, based on confirmed 2026 pattern around 30 Apr - 2 May race weekend)",
  costRange: "Free — reserve a ticket in advance",
  bookingMethod: "Reserve a free ticket via f1miamigp.com/fan-fest.",
  website: "https://f1miamigp.com/fan-fest",
};

const gettingThere = "Lummus Park, Ocean Drive, South Beach — easily walkable from most South Beach hotels; not at the circuit itself, no connection to Hard Rock Stadium transport needed.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Miami GP Fan Fest — Lummus Park Beachfront Festival",
      subtitle: "Five free days on the beach, live sessions on the big screen, no circuit ticket required",
      slug,
      experienceType: "event",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "South Beach",
      address: "Lummus Park, Ocean Dr, Miami Beach, FL 33139",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Schedule (Wed-Thu 2pm-6pm, Fri-Sun noon-6pm), free-ticket mechanism (f1miamigp.com/fan-fest), and programming (Aston Martin show car, Red Bull simulators/pit stop challenge, live DJs, champagne garden, sand sculptures, slot car racing, driver appearances) sourced from miamiandbeaches.com's official event listing and resident.com, cross-checked 17 Oct 2026. Based on confirmed 2026 edition (29 Apr - 3 May 2026) — 2027 exact dates/programming not yet published, flagged as approximate. Added 29 Nov 2026, per founder: Lummus Park (the venue, not the festival itself) is a real, permanent public park with its own Google listing — rating is for the park as a place, not a review of Fan Fest's specific programming, which varies year to year and isn't independently rateable the way a fixed venue is. Lummus Park, place id ChIJ--RbNpK02YgRuBwrQraWUZQ, rating 4.7, 25,034 reviews, via Google Places API (New) searchText, 29 Nov 2026.",
      sport: ["formula_one"],
      moodTags: ["high-energy", "family-friendly"],
      interestCategories: ["sport", "nightlife"],
      pace: "active",
      physicalIntensity: 2,
      budgetTier: "free",
      budgetCurrency: "USD",
      bestSeasons: ["apr", "may"],
      advanceBookingRequired: true,
      availability: "event_only",
      curationTier: "editorial",
      lastVerifiedDate: "2026-11-29",
      googleMapsRating: "4.7",
      googleMapsReviewCount: 25034,
      googleMapsUrl: "https://maps.google.com/?cid=10687489100265233592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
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
