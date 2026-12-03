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

const slug = "fan-village-post-race-concerts-bahrain-gp-" + Date.now().toString(36);

const bodyContent = `Bahrain Grand Prix weekend runs two genuinely separate entertainment tracks, and conflating them is an easy mistake to make — one happens inside the circuit for ticket holders only, the other happens in central Manama and is free to everyone.

Inside Bahrain International Circuit, race weekend closes each night with a post-race concert on the main stage in the entertainment area — included in the price of a race ticket, no separate purchase needed. The lineup rotates every year and isn't a fixed act: recent editions have run a different headliner each night, from house and EDM acts to pop sets, timed to start shortly after the chequered flag falls so fans move straight from the grandstand to the stage. Live performers and smaller acts run throughout the circuit across the weekend too, not just after the chequered flag on the final day.

The second track runs entirely outside the circuit, in Manama. The Fan Village, run by BIC together with sponsor partners, sets up in Block 338 in Adliya — a café-and-bar district in the capital, roughly 30 minutes' drive from the circuit — for the days leading into race weekend. Entry is completely free, with no race ticket required to get in. Recent editions have drawn more than 50,000 visitors over the week, with live bands and DJ sets, racing simulators, a market of stalls, and a desk selling any remaining circuit tickets and official merchandise. It typically runs evenings into midnight on weekdays and from early afternoon into midnight on weekends, though exact hours shift year to year.

The two matter for different trips. If you're at the circuit for the race itself, the post-race concert is effectively bundled into your day — you don't need to plan around it, just stay once the race ends rather than rushing for the exit. The Fan Village is worth building into your schedule deliberately, especially if you're in Bahrain a day or two before race day itself, or if anyone in your group isn't going to the circuit at all — it's a real night out in the city that needs zero ticket at all.`;

const whyItsSpecial = `Most Grand Prix weekends give you one kind of fan experience: whatever happens inside the circuit gates. Bahrain gives you two, and they don't compete with each other — a free, city-centre street-festival energy in Adliya that doesn't need a race ticket at all, and a proper concert bundled into the one you already paid for. That's a genuinely different shape of weekend from a circuit that only entertains people once they're already inside, and it means a non-ticket-holder travelling with your group still gets a real piece of race week rather than being left at the hotel while everyone else goes to the track.`;

const insiderTips = [
  "The post-race concert lineup is announced separately from ticket sales and changes every year — don't buy your ticket expecting a specific headliner; buy it for the race, and treat whoever's confirmed closer to the date as a bonus.",
  "If you're flying in a few days early, check the Fan Village's actual opening dates before you plan around it — it typically runs in the days immediately before race weekend, not for the full week you might be in the country, so it's easy to miss if you assume it overlaps with every day of your trip.",
];

const whatToAvoid = `Don't drive to Block 338 expecting easy parking right at the Fan Village — Adliya is a dense, popular café district even without an event running, so plan for a short walk from wherever you park or arrive by taxi instead. Don't assume the Fan Village sells race tickets at face value as a guaranteed option — it's historically had a desk for remaining tickets, but "remaining" means exactly that, and it's not a reliable fallback if the race itself is close to selling out.`;

const practicalInfo = {
  bookingMethod:
    "Post-race concerts are included with any race-weekend ticket — no separate booking needed. The Fan Village at Block 338, Adliya is free entry, no ticket or registration required; check bahraingp.com or BIC's social channels closer to race week for that year's exact opening dates and hours.",
  website: "https://www.bahraingp.com",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Fan Village & Post-Race Concerts",
      subtitle: "A free city-centre fan zone in Manama, and a concert bundled into every race ticket",
      slug,
      experienceType: "fan_experience",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Block 338, Adliya, Manama / Bahrain International Circuit",
      heroImageUrl,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      editorialNote:
        "Sources: newsofbahrain.com (Daily Tribune) coverage of the Beyon Money BIC Fan Village at Block 338, Adliya across 2023-2025 editions — free entry, 50,000+ visitors in 2025, live bands/DJs/simulators/market confirmed; bahraingp.com blog posts on the same. Post-race concert pattern (included with race ticket, rotating annual lineup) confirmed from BIC's own race-weekend entertainment coverage. Written evergreen per founder instruction, 2 Dec 2026 — no specific year's named act cited, since the lineup is announced annually and not yet set for 2027. No hero image seeded yet — pending separate curator image-selection pass.",
      sport: ["formula_one"],
      moodTags: ["social", "free", "nightlife"],
      interestCategories: ["sport", "entertainment"],
      pace: "active",
      physicalIntensity: 2,
      budgetTier: "free",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: false,
      availability: "event_only",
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
