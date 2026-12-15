import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const SLUG = "saudi-gp-staying-in-jeddah-city-base-mxli2w86";

// Same two real problems as Circuit-Side Luxury Stays, founder-caught 13 Dec
// 2026: (1) both hotels sharing one generic top-level `address`, and (2)
// thin body with no room counts, named restaurants, or real differentiation.
// Also corrects an unconfirmed "17th floor" Rosewood claim from the original
// body — WebSearch couldn't confirm this detail on Rosewood's own site or
// its official fact sheet, so it's dropped rather than repeated.

const bodyContent = `Not every Saudi Arabian Grand Prix visitor wants or needs a hotel literally inside walking distance of the circuit — the premium those three properties command during race week is real, and a short ride-hail away along the Corniche opens up two genuinely excellent alternatives at a less extreme price point.

**Rosewood Jeddah**, at Corniche Street in the Al Shatie district, is a 19-storey waterfront property with 127 rooms and 25 suites (per the hotel's own fact sheet), including a Royal Suite on the top two floors. It's a destination hotel in its own right: Habsburg serves all-day dining built around traditional lamb dishes with Corniche and Red Sea views, Soleil is a Viennese-style café for artisanal coffee and afternoon tea, and Soleil Rooftop adds a panoramic, fusion-menu space above it all. It's a short drive from the circuit along the Corniche, not a walk, but close enough that race-day transfers stay simple. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=4197303632964634565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

**Radisson Blu Jeddah Corniche**, on Corniche Road in the Ash Shati district, is the more accessible of the two — 150 rooms, with upgraded options adding sea views, minibars, and sofas. Larder is the main restaurant, alongside a 24-hour café and a casual terrace eatery; amenities run to an outdoor pool, gym, sauna, and a hammam spa with a spa salon, a genuinely strong amenity list for this price tier. It's a more accessible price point than the circuit-side luxury cluster or Rosewood — a genuinely strong mid-to-upper-tier choice for travelers who want Corniche-front positioning without the top-tier rate. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=11340727051883462752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

Both are reachable from the circuit via taxi or ride-hail in well under 15 minutes outside race-day road closures, and both sit close enough to the Corniche to walk a stretch of the waterfront, the Floating Mosque, or the Art Promenade on a non-race day.`;

const whyItsSpecial = `The circuit-side cluster gets all the attention in race-week hotel guides, but it isn't the only way to stay close to the action, and for a lot of travelers it isn't even the better choice. Rosewood and Radisson Blu both deliver a genuine Red Sea waterfront stay with real amenities and strong, high-volume review ratings, at rates that don't carry the full premium of the walk-to-the-gate properties.

This is the base for a traveler who wants proximity without paying circuit-side prices, or who wants a hotel that functions just as well on the two or three days of the trip you're not at the track — Rosewood's three distinct dining venues alone make it a credible standalone destination, not just a race-weekend crash pad, while Radisson Blu's fuller amenity list (pool, gym, sauna, hammam) makes it a genuinely comfortable base rather than a bare-bones budget trade-off.`;

const address = "Rosewood Jeddah, Corniche Street, Al Shatie District, Jeddah 21453; Radisson Blu Hotel Jeddah Corniche, Corniche Road, Ash Shati District, Jeddah 21452";

const practicalInfo = {
  website: "https://www.rosewoodhotels.com/en/jeddah, https://www.radissonhotels.com/en-us/hotels/radisson-blu-jeddah-corniche",
  hours: "Radisson Blu Jeddah Corniche: check-in 3:00pm, check-out 12:00pm (confirmed on radissonhotels.com). Rosewood Jeddah does not publish an exact time on its official site — standard luxury-hotel check-in (~2-4pm) is the reasonable expectation; confirm at booking.",
  costRange: "Mid-to-upper tier, below the circuit-side luxury cluster's rates — race-week demand still pushes both above standard non-event pricing.",
  bookingMethod: "Book directly via each hotel's official site (linked above) or a major booking platform; confirm race-week rates given seasonal demand",
};

const editorialNote =
  "Rewritten 13 Dec 2026 — same founder audit as Circuit-Side Luxury Stays: (1) both hotels sharing one generic top-level `address` instead of real individual addresses, (2) thin body with no room counts, named restaurants, or real differentiation. Fixed: top-level `address` now holds both hotels' real full addresses, semicolon-separated (established multi-venue convention in this codebase). Also corrects an unconfirmed '17th floor' Rosewood claim from the original body, which WebSearch 13 Dec 2026 could not verify on rosewoodhotels.com or its official fact sheet — dropped rather than repeated. Real detail sourced via WebSearch 13 Dec 2026: Rosewood (rosewoodhotels.com/en/jeddah + official RWJED fact sheet PDF — 127 rooms/25 suites per fact sheet, 19-storey building, Habsburg/Soleil/Soleil Rooftop, Corniche Street Al Shatie), Radisson Blu (radissonhotels.com official page — 150 rooms, Larder restaurant, pool/gym/sauna/hammam spa, Corniche Road Ash Shati, check-in 15:00/check-out 12:00 stated directly on the official page). Google Places API ratings (verified 13 Dec 2026, both OPERATIONAL): Rosewood Jeddah 4.5/11,134, Radisson Blu Jeddah Corniche 4.6/7,807. MULTI_VENUE_RATINGS entry present in app/experience/[slug]/page.tsx (slug prefix: saudi-gp-staying-in-jeddah-city-base-, venueCount: 2, venueNoun: hotels). Verified 13 Dec 2026.";

try {
  const [result] = await db
    .update(experiences)
    .set({ bodyContent, whyItsSpecial, address, practicalInfo, editorialNote, lastVerifiedDate: "2026-12-13" })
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
