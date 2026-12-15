import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const SLUG = "saudi-gp-chef-driven-dining-mxli6otv";

// Founder flagged this body as "very thin" like the earlier Corniche Seafood
// experience — no named dishes anywhere, plus the same generic top-level
// `address` bug ("Jeddah, Saudi Arabia" for all 3 restaurants). Fixed both,
// 13 Dec 2026. Also corrects an unconfirmed "Wagyu beef" claim at Rasoi by
// Vineet from the original body — WebSearch found no source mentioning
// Wagyu on Rasoi's menu anywhere, so it's dropped and replaced with real,
// sourced dishes (Malai Lobster, Raan Cigar Keema, Chicken Habibi, Nawabi
// Chops, Chocomosa).

const bodyContent = `Beyond the Corniche's seafood scene, Jeddah has developed a genuinely serious chef-driven dining circuit, anchored by three restaurants in very different registers.

**Kuuru**, on Al Malik Road in Al Khalidiyyah (inside the Leylaty restaurant complex), is the standout here — a Nikkei (Japanese-Peruvian) restaurant from chefs Eddie Castro and Kenji Sarco that ranked No.6 on the Middle East & North Africa's 50 Best Restaurants list, a genuinely significant regional credential rather than a hotel-brochure claim. Start with the three-ceviche Nikkei platter, then move to the nigiri tasting — a five-piece sequence presented by the Itamae chef, built around standouts like truffle-finished nigiri and langostino. The Wagyu Tartare and the Kuuru Slider (wagyu elevated with ají amarillo truffle sauce) are the two most-recommended mains, and the signature vanilla cheesecake is the dessert worth saving room for. It's the kind of destination restaurant that would justify a trip on its own merits in any city, race weekend or not.

**Rasoi by Vineet**, at 8749 Hail Street in Al Andalus (inside the Mövenpick Hotel Tahlia Jeddah), is an upscale Indian restaurant whose menu leans into genuine fusion rather than a standard Indian-restaurant menu transplanted abroad. The Malai Lobster is the restaurant's own highest-priced starter and its clearest signature; Raan Cigar Keema and Chicken Habibi (a tikka built with zaatar and black olives, explicitly blending Indian and Saudi technique) are the two dishes most consistently singled out by regulars. Nawabi Chops — lamb crusted in pistachio and rose petal over saffron mash — and the Chocomosa (chocolate samosas) round out the kitchen's reputation for genuinely distinctive, not-quite-traditional Indian cooking.

**Habsburg**, inside Rosewood Jeddah on Corniche Street, is the longest-established of the three — an institution among Jeddah's fine-dining scene, favoured by locals for special occasions rather than purely a visitor spot. It's renowned specifically for traditional lamb dishes and European-style game, including paper-thin, air-dried and cured venison — a genuinely unusual menu register for the city, and a useful signal for anyone wanting a sense of how Jeddah's own residents dine at the top end. Its exact offerings shift with seasonal and themed menus (Ramadan, Eid, occasional guest chef nights), so treat the lamb/game core as the constant and ask what's currently running.

All three sit well outside the typical "hotel restaurant for tourists" category and reward booking ahead, especially given the citywide dining demand spike during race week.`;

const whyItsSpecial = `A MENA 50 Best-ranked restaurant existing in Jeddah at all tells you something real about how quickly the city's dining scene has matured — this isn't a hotel brochure claim, it's an independently judged regional ranking that puts Kuuru in genuinely serious company. Pairing it with Habsburg, a restaurant locals treat as their own special-occasion spot rather than a visitor attraction, gives a race-weekend visitor two very different but equally credible windows into how the city actually eats at the top end.

Rasoi by Vineet's genuinely fusion-driven Indian menu rounds out the trio with something distinctive rather than a third variation on the same theme — three restaurants that could each anchor a food-focused evening on their own, not filler entries padding out a category.`;

const address = "Kuuru, Al Malik Road, Al Khalidiyyah, Jeddah 23422; Rasoi by Vineet, 8749 Hail Street, Al Andalus, Jeddah 23326; Habsburg at Rosewood Jeddah, Corniche Street, Al Shatie District, Jeddah 21453";

const practicalInfo = {
  website: "https://jeddah.kuururestaurant.com, https://rasoibyvineetjeddah.com, https://www.rosewoodhotels.com/en/jeddah/dining/habsburg",
  hours: "Kuuru: ~1pm-11:30pm Sun-Wed/Sat, ~1pm-12:30am Thu-Fri (sources vary by ~15-30 min). Rasoi by Vineet: 1pm-12am Mon-Thu, 1pm-1am Fri-Sat, closed Sundays (per its own site). Habsburg: lunch 12pm-4pm, dinner 7pm-12am Sat-Thu, dinner 7:30pm-12am Fri, closed between meal periods (per Rosewood's official page).",
  costRange: "Splurge",
  bookingMethod: "Reservations recommended, especially during race week — book via each restaurant directly",
};

const whatToAvoid = `Don't treat Rasoi by Vineet as a standard Indian restaurant — its menu is built specifically around genuine fusion (Malai Lobster, Nawabi Chops' pistachio-rose crust, dishes like Chicken Habibi that deliberately blend Indian and Saudi technique), priced and positioned accordingly. Don't skip reservations assuming a weeknight table will be easy to get during race week — all three restaurants see genuine demand spikes from the international visitor influx on top of their existing local following.`;

const editorialNote =
  "Fully rewritten 13 Dec 2026 — founder flagged this body as thin, same issue as Corniche Seafood & Fine Dining: no named dishes for any of the 3 restaurants, plus a generic shared top-level `address` ('Jeddah, Saudi Arabia') instead of real per-venue addresses. Fixed: address now holds all 3 restaurants' real addresses, semicolon-separated. Real dish detail sourced via WebSearch 13 Dec 2026: Kuuru (tasteandflavors.com, saudistreets.com, listmag.com reviews, cross-checked against Kuuru's own 2025 menu PDF — ceviche platter, 5-piece nigiri tasting, Wagyu Tartare, Kuuru Slider, vanilla cheesecake; noted some reviewed dishes like Inca Black Cod may no longer be on the current menu), Rasoi by Vineet (restaurant's own menu PDF via rasoibyvineetjeddah.com — Malai Lobster SAR 190 as the highest-priced starter — plus naboo.app and Arab News coverage for Raan Cigar Keema, Chicken Habibi, Nawabi Chops, Chocomosa), Habsburg (Rosewood's own press-kit dining page for the lamb/game-and-venison core detail; other specific dishes found were tied to older seasonal/themed menus — Ramadan, Eid, Italian Night — so deliberately NOT presented as current standing menu items). **Correction: the original body AND whatToAvoid's 'Wagyu beef' claim for Rasoi by Vineet could not be confirmed on any source** (its own menu, Accor's page, or any review) — dropped from both fields and replaced with the sourced dishes above. Google Places API ratings (verified 13 Dec 2026, all OPERATIONAL): Kuuru 4.6/2,091 (MENA 50 Best #6), Rasoi by Vineet 4.4/447, Habsburg 4.2/203. Verified 13 Dec 2026.";

try {
  const [result] = await db
    .update(experiences)
    .set({ bodyContent, whyItsSpecial, address, practicalInfo, whatToAvoid, editorialNote, lastVerifiedDate: "2026-12-13" })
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
