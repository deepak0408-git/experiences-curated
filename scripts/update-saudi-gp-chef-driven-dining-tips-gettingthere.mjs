import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const SLUG = "saudi-gp-chef-driven-dining-mxli6otv";

// Founder asked to fix insiderTips/practicalInfo/whatToAvoid "as with the
// previous one" (Corniche Seafood & Fine Dining), 13 Dec 2026.
// practicalInfo/whatToAvoid were already fixed in the prior full rewrite;
// this adds gettingThere (missing) and replaces the 2 stale insiderTips
// (one duplicated whatToAvoid's "reserve ahead" framing, the other was
// vague) with 3 genuinely new, specific facts not stated elsewhere.

const gettingThere = "Kuuru (Al Khalidiyyah) and Rasoi by Vineet (Al Andalus) both sit further from the circuit than the Corniche cluster — plan on a 15-25 minute taxi or ride-hail depending on traffic. Habsburg, inside Rosewood Jeddah on the Corniche, is closer and reachable in the same timeframe as this pack's other Corniche-area dining and stays.";

const insiderTips = [
  "Kuuru's own booking difficulty is rated near-impossible by local diners — treat it like reserving a tasting-menu restaurant, not a casual dinner, and book 2-4 weeks out as a floor, not a ceiling; it's one of several restaurants inside the same Leylaty complex, so ask if the group handles reservations centrally if you're struggling to get through directly.",
  "Habsburg runs a Friday Brunch distinct from its regular dinner service — worth asking about specifically if your race-weekend schedule includes a Friday, since the format and menu differ from the lamb-and-game dinner experience described in this pack.",
  "Rasoi by Vineet's dining room leans into a curated, old-Jeddah-inspired design (vintage doors, Indian music, 110 seats) rather than a generic hotel-restaurant feel — it's worth knowing going in that the atmosphere is as much a part of the draw as the food itself.",
];

const editorialNote =
  "insiderTips/gettingThere updated 13 Dec 2026 — founder asked to fix these fields matching the Corniche Seafood & Fine Dining pattern (practicalInfo/whatToAvoid were already fixed in the prior full rewrite). Added gettingThere (previously missing). Replaced 2 stale insiderTips (one duplicated whatToAvoid's reserve-ahead framing, the other was vague) with 3 verified-new facts: Kuuru's real booking-difficulty/lead-time detail and Leylaty-complex context (sourced via WebSearch 13 Dec 2026 from saudistreets.com and leylaty.com.sa), Habsburg's Friday Brunch as a distinct dining format (sourced from rosewoodhotels.com's own events calendar page), and Rasoi by Vineet's curated old-Jeddah interior design detail (sourced from multiple Tripadvisor/Wanderlog reviews, cross-checked). Verified 13 Dec 2026.";

try {
  const [result] = await db
    .update(experiences)
    .set({ gettingThere, insiderTips, editorialNote, lastVerifiedDate: "2026-12-13" })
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
