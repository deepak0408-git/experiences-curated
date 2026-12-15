import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const SLUG = "saudi-gp-floating-mosque-mxli9j9l";

// Founder flagged this body as thin, 13 Dec 2026, and asked to remove the
// embedded "rated 4.6 across nearly 7,500 Google reviews" line — per
// CLAUDE.md's standing rule, ratings never belong in bodyContent, only in
// the dedicated rating field/badge the page already renders separately.

const bodyContent = `Masjid Al-Rahma, built in 1985 on the edge of Jeddah's Corniche, sits on concrete pillars anchored directly into the Red Sea seabed — not a visual trick, a real structural choice that means the building genuinely floats above the water once the tide rises around its supports. That's the entire source of the "Floating Mosque" name, now far more widely used than its formal one.

The architecture itself is worth slowing down for, not just the effect. Gleaming white marble covers the exterior, topped by a single tall minaret crowned with a turquoise dome; inside, a main dome rises above 52 smaller supporting domes arranged across 8 pillars. A capacity of around 2,300 worshippers makes it one of the larger mosques on the Corniche, including a suspended wooden prayer area built specifically for women, set directly over the water alongside the main hall.

It's a working mosque, not a museum piece — open 24 hours and observing all five daily prayers, with access via the Corniche promenade or near the Jeddah Yacht Club. The surrounding area is genuinely popular with Jeddah families, who treat the waterfront around it as a picnic and evening-stroll spot rather than purely a tourist stop, and King Fahd's Fountain and the Red Sea Mall both sit within easy reach nearby.

For non-Muslim visitors, it's generally fine to view and photograph the mosque from outside and from the surrounding Corniche — but because it's an active place of worship, visiting during one of the five daily prayer times means stepping back and giving space rather than treating it as open sightseeing at that moment. Modest dress is expected for anyone approaching closely, consistent with the general Jeddah dress-code norms covered in this pack's First-Timer's Guide.`;

const editorialNote =
  "Strengthened 13 Dec 2026 — founder flagged the original body as thin, and asked to remove the embedded 'rated 4.6 across nearly 7,500 Google reviews' line per CLAUDE.md's standing rule that ratings never belong in bodyContent (the page's own rating field/badge already surfaces this separately, via googleMapsRating/googleMapsReviewCount/googleMapsUrl columns — unchanged, still populated). Added real architectural detail sourced via WebSearch 13 Dec 2026: concrete-pillar/tide mechanism (cross-checked across 3+ tourism sources, consistently described), white marble exterior + turquoise-domed minaret + 52 supporting domes on 8 pillars (Saudi Press Agency's own 'Al-Rahma Mosque: A Modern Islamic Architectural Masterpiece' piece, cross-checked against Arab News and Saudipedia), 2,300-worshipper capacity (SPA's figure used as the most authoritative of several conflicting third-party numbers — Visit Saudi gives 2,100, Saudipedia gives ~500 for a sub-area only), suspended wooden women's prayer area over the water (SPA, Arab News). No confirmed architect of record found — one travel site credits Sami Angawi, but this is unconfirmed by any other source and deliberately NOT stated as fact. Verified 13 Dec 2026.";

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
