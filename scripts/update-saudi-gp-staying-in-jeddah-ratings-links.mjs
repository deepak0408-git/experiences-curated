import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const SLUG = "saudi-gp-staying-in-jeddah-city-base-mxli2w86";

// Same bug/fix as scripts/update-saudi-gp-circuit-side-luxury-stays-ratings-links.mjs:
// raw <a id="ratings"></a> HTML tag rendered as literal text, plus one shared
// summary link instead of a per-hotel inline link. Fixed 13 Dec 2026.

const bodyContent = `Not every Saudi Arabian Grand Prix visitor wants or needs a hotel literally inside walking distance of the circuit — the premium those three properties command during race week is real, and a short ride-hail away along the Corniche opens up two genuinely excellent alternatives at a less extreme price point.

**Rosewood Jeddah** is perched on the 17th floor with panoramic Red Sea views, three gourmet restaurants on site, a rooftop pool, and a full fitness centre — a destination hotel in its own right rather than simply a base for the race. It's a short drive from the circuit along the Corniche, not a walk, but close enough that race-day transfers stay simple. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=4197303632964634565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

**Radisson Blu Jeddah Corniche** sits directly along the Red Sea with modern rooms offering sea or city views, its own stylish seaside dining, and a more accessible price point than the circuit-side luxury cluster or Rosewood — a genuinely strong mid-to-upper-tier choice for travelers who want Corniche-front positioning without the top-tier rate. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=11340727051883462752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

Both are reachable from the circuit via taxi or ride-hail in well under 15 minutes outside race-day road closures, and both sit close enough to the Corniche to walk a stretch of the waterfront, the Floating Mosque, or the Art Promenade on a non-race day.`;

const editorialNote =
  "Google Places API ratings (verified 13 Dec 2026, per CLAUDE.md's mandatory Places-API-not-WebSearch rule, both OPERATIONAL): Rosewood Jeddah 4.5/11,134 reviews, Radisson Blu Jeddah Corniche 4.6/7,807 reviews. MULTI_VENUE_RATINGS entry already present in app/experience/[slug]/page.tsx (slug prefix: saudi-gp-staying-in-jeddah-city-base-, venueCount: 2, venueNoun: hotels). Fixed 13 Dec 2026: original body wrongly used a raw <a id=\"ratings\"> HTML tag plus one shared summary link — the page only supports markdown-style inline links ([text](url)) via renderInline(), and the #ratings anchor is already applied automatically by the wrapping div, never written into bodyContent itself. Rewrote to give each hotel its own inline [See live rating and reviews on Google Maps](cid-url) link, matching the correct multi-venue pattern used elsewhere (e.g. seed-bahrain-gp-2027-circuit-resorts.mjs). Verified 13 Dec 2026.";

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
