import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const SLUG = "saudi-gp-circuit-side-luxury-stays-mxli1zag";

// Fixed 13 Dec 2026: founder caught a raw <a id="ratings"></a> HTML tag
// rendering as literal text, plus one shared summary-paragraph link instead
// of a per-hotel inline link. The page's renderInline() only supports
// markdown-style [text](url) links, and the #ratings anchor id is already
// applied automatically by the wrapping div in page.tsx — it must never be
// written into bodyContent itself. Rewrote to give each hotel its own inline
// [See live rating and reviews on Google Maps](cid-url) link, matching the
// correct multi-venue pattern (e.g. seed-bahrain-gp-2027-circuit-resorts.mjs).

const bodyContent = `Three hotels define the walk-to-the-track tier for the Saudi Arabian Grand Prix, each sitting close enough to the Corniche circuit that a race-day transfer is a non-issue.

**The Jeddah EDITION** is the closest of the three in practical terms — located inside the Jeddah Yacht Club, it's genuinely walkable to the track within minutes, and certain rooms offer a direct view of race-day action. It's the pick for anyone who wants zero transfer logistics and doesn't mind trading a little resort polish for proximity. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=5256068184264997659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

**Shangri-La Jeddah** sits directly across Corniche Road from the circuit, making it one of the most booked properties during race weekend for exactly that reason — close enough to walk, substantial enough to offer full resort amenities on the days you're not at the track. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=13538314350644142792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

**Waldorf Astoria Jeddah — Qasr Al Sharq** is a few minutes further from the circuit by car but delivers the most complete luxury-resort experience of the three, with the scale and amenities to make it a destination in its own right rather than purely a race-weekend base. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=1914755058771536031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

Expect genuine race-week pricing at all three — rooms in this cluster have historically run US$400-1,000+ per night during the Grand Prix, well above standard rates, and availability tightens noticeably 3-6 months out.`;

const editorialNote =
  "Google Places API ratings (verified 13 Dec 2026, per CLAUDE.md's mandatory Places-API-not-WebSearch rule, all 3 OPERATIONAL): The Jeddah EDITION 4.2/1,570 reviews, Shangri-La Jeddah 4.6/4,305 reviews, Waldorf Astoria Jeddah - Qasr Al Sharq 4.7/1,328 reviews. Location/proximity sourced from curlytales.com and destinationksa.com 'best F1 Jeddah hotels' roundups (EDITION inside Jeddah Yacht Club, Shangri-La directly across Corniche Road), cross-checked against 2+ independent hotel-guide sources. Race-week pricing range ($400-1,000+/night) sourced from the same roundups, framed as historical pattern not a guaranteed current rate. MULTI_VENUE_RATINGS entry already present in app/experience/[slug]/page.tsx (slug prefix: saudi-gp-circuit-side-luxury-stays-, venueCount: 3, venueNoun: hotels). Fixed 13 Dec 2026: original body wrongly used a raw <a id=\"ratings\"> HTML tag plus one shared summary link — the page only supports markdown-style inline links ([text](url)) via renderInline(), and the #ratings anchor is already applied automatically by the wrapping div, never written into bodyContent itself. Rewrote to give each hotel its own inline [See live rating and reviews on Google Maps](cid-url) link, matching the correct multi-venue pattern used elsewhere (e.g. seed-bahrain-gp-2027-circuit-resorts.mjs). Verified 13 Dec 2026.";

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
