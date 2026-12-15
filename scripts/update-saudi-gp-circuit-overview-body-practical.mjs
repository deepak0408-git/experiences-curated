import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const SLUG = "saudi-gp-circuit-overview-mxli01va";

// Rewritten 13 Dec 2026 — founder flagged the original body as vague
// history/comparison with little practicality. Modeled on Albert Park's
// circuit-overview experience (scripts/update-agp-circuit-overview-body-practical.mjs):
// brief orientation, then real on-the-ground logistics.

const bodyContent = `Jeddah Corniche Circuit is 6.174km long with 27 corners, threaded along the Corniche waterfront in the Al Hamra District — the fastest street circuit in the world, run entirely after dark under floodlights. That combination of speed, a street layout, and a night race shapes almost everything about how the weekend actually works on the ground, from when gates open to where you can watch from.

Gates typically open at 1:00pm on Friday and Saturday and around midday on Sunday, several hours before track action starts — arriving 2+ hours before the first session is the standard advice, since the walk from parking or the shuttle drop-off into the grandstand zones takes longer than it looks on a map. Grandstand and hospitality ticket holders collect a parking pass in advance from the circuit's Visitor Centre — this isn't a buy-on-the-day option, so sort it before race week if you're driving. General Admission parking runs along Prince Sultan Street with a free shuttle covering the roughly 1.5-2km into the circuit gates; grandstand ticket holders use Central Parking on King Abdul Aziz Street or Main Parking on King Abdul Aziz Road, both a shorter walk in. Lots fill fast on race day itself — arriving by mid-afternoon is the realistic way to guarantee a space rather than circling once the headline sessions are closer.

Inside the gates, there are two main fan zones: the Main Fan Zone sits behind the Main Grandstand, and the Central Fan Zone sits near the Central Grandstands between Turns 7-10, with the separate Jeddah Promenade area near Turn 18 running as a quieter break spot with its own activities. Food and drink stalls are plentiful throughout the circuit — card payment is standard, and prices carry typical event-day markup — and toilets and water points are marked at regular intervals on the circuit's own wayfinding map, with the usual pattern of longer queues right at session breaks. There's no public Wi-Fi inside the general circuit grounds (hospitality suites like Paddock Club are the exception), so don't plan on a reliable signal for streaming or uploads mid-session.

Because this is a genuinely fast, low-margin layout — walls close to the racing line, few slow corners to reset position — the clearest overtaking tends to happen right after Turn 1, where the circuit widens into a stadium-style section built specifically to let cars run multiple lines side by side. That's worth knowing when you're choosing where inside the circuit to actually stand or walk to during a session, not just which grandstand you're seated in.`;

const practicalInfo = {
  address: "Jeddah Corniche Circuit, Al Hamra District, Jeddah, Saudi Arabia",
  website: "https://www.formula1.com/en/racing/2027/saudi-arabia",
  hours: "Gates typically open around 1:00pm Friday/Saturday and midday Sunday — confirm exact 2027 times closer to race week, as they've shifted slightly between editions.",
  googleMapsRating: "4.6 (276 reviews)",
};

const insiderTips = [
  "Collect your parking pass from the Visitor Centre before race week, not on the day — passes aren't sold at the gate, and showing up without one on race morning means falling back on the shuttle or ride-hail instead.",
  "Because this is a night race, the floodlit atmosphere is part of the spectacle itself — arrive before full darkness at least once during the weekend to watch the lighting rig switch on, a moment many first-time visitors don't plan for and later wish they'd seen.",
];

const editorialNote =
  "Rewritten 13 Dec 2026 — founder flagged the original body as vague history/comparison with little practicality, modeled on how Albert Park's circuit-overview experience (scripts/update-agp-circuit-overview-body-practical.mjs) handles this same experience type: brief orientation, then real on-the-ground logistics. Practical details (gate times ~1pm Fri/Sat, midday Sun; advance-only parking passes from the Visitor Centre; GA shuttle from Prince Sultan St parking; Central/Main Parking for grandstand holders; Main/Central Fan Zones and Jeddah Promenade locations; no public Wi-Fi in the circuit; Turn 1 stadium-section overtaking spot) sourced from ticketsjeddah.com's F1 Jeddah transport/parking guide, thef1spectator.com's Saudi GP travel guide, gpdestinations.com's 2027 trackside guide, and the official saudi.gp fan-zones page — cross-checked across sources, flagged in-copy as subject to confirmation closer to the 2027 race since most available detail describes 2025/2026 editions. Circuit length (6.174km/27 corners) and rating (Google Places API, 4.6/276, OPERATIONAL) retained from the original verified pass, 13 Dec 2026.";

try {
  const [result] = await db
    .update(experiences)
    .set({ bodyContent, practicalInfo, insiderTips, editorialNote, lastVerifiedDate: "2026-12-13" })
    .where(eq(experiences.slug, SLUG))
    .returning({ id: experiences.id, slug: experiences.slug, title: experiences.title, status: experiences.status });

  if (!result) {
    console.error("No experience found with slug:", SLUG);
  } else {
    console.log("\n✓ Updated:", result.title, "|", result.slug, "| status:", result.status);
  }
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
