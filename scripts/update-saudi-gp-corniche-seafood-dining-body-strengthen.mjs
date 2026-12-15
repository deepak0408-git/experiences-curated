import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const SLUG = "saudi-gp-corniche-seafood-dining-mxli5fdq";

// Founder asked to strengthen the body with real delicacies/recommendations,
// 13 Dec 2026. Twina and Fish Market previously had no named dishes at all
// (just "fresh Red Sea catch" and "seasonally-driven menu" — generic
// placeholder framing); Alieia already had real dish detail from the
// original write. Researched real menu detail via WebSearch for both.

const bodyContent = `Jeddah's Corniche carries one of the Gulf's strongest seafood dining scenes, with three very different restaurants worth naming specifically for a race-weekend visit.

**Twina Seafood — Corniche Alhamra** is the casual, local favourite of the three — a genuine neighbourhood seafood spot just off the Corniche with waterfront views. The format is pick-your-own: choose your fish or shellfish straight from the display, then choose how it's cooked. Hammour and najel are the two local catches most worth ordering, done charcoal-grilled with rice in the Hejazi sayadiya style; stuffed lobster and a shrimp béchamel also turn up repeatedly in local recommendations. It's a relaxed, unpretentious room rather than a formal dining experience, and ordering this way is part of the appeal.

**Fish Market at InterContinental Jeddah** sits at the other end of the formality scale — a proper fine-dining room on the hotel's mezzanine floor with live cooking stations, and genuinely useful for race weekend specifically: its indoor and outdoor seating overlooks both the Red Sea and the Jeddah Corniche Circuit itself, making it one of the few restaurants in the city where you can watch the track from your table. The format is similar to Twina's — select your catch of the day, shrimp, or shellfish and choose poached, grilled, or stir-fried — but the standout dishes here run more composed: hammour baked in banana leaf, grilled sea bream, and grilled tiger prawns are the three most frequently singled out by regulars, alongside a fish soup worth ordering as a starter and a live sushi station running alongside the seafood counter.

**Alieia**, at the Mövenpick Jeddah Al Nawras, is a different proposition again — a Greek and Mediterranean seafood restaurant that flies in fresh fish from Greece twice a week (sea bream, sea bass, Dover sole alongside grilled octopus), set directly on the Red Sea with a reputation for standout sunset views. It reads as a hidden Greek island restaurant transplanted to Ash Shati rather than a typical Jeddah seafood house.

Reservations matter at all three during race week — demand across Jeddah's dining scene spikes noticeably with the influx of international visitors.`;

const editorialNote =
  "Strengthened 13 Dec 2026 — founder flagged the original body as having no real named dishes for Twina or Fish Market, just generic 'fresh catch'/'seasonally-driven menu' framing (Alieia already had real detail from the original write). Twina detail (pick-your-own-fish format, hammour/najel as the recommended local catches, charcoal-grilled sayadiya style with rice, stuffed lobster, shrimp béchamel) sourced via WebSearch 13 Dec 2026 from destinationksa.com's Twina review, tasteandflavors.com, and restaurantguru.com's Jeddah dining guide — cross-checked across 3 sources, though some are several years old, so dish availability may have shifted; framed as commonly-recommended dishes, not a current verified menu. Fish Market detail (mezzanine-floor live cooking format, poached/grilled/stir-fried choice, hammour baked in banana leaf, grilled sea bream, grilled tiger prawns, fish soup starter, live sushi station) sourced from ihg.com's own IC Jeddah dining listing plus multiple Tripadvisor reviews, cross-checked across 2+ sources. Verified 13 Dec 2026.";

try {
  const [result] = await db
    .update(experiences)
    .set({ bodyContent, editorialNote, lastVerifiedDate: "2026-12-13" })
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
