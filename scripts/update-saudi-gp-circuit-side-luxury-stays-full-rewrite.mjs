import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const SLUG = "saudi-gp-circuit-side-luxury-stays-mxli1zag";

// Founder caught two real problems, 13 Dec 2026:
// 1. All 3 hotels shared one generic top-level `address` ("Corniche Road,
//    Al Hamra District, Jeddah") instead of their real individual addresses.
// 2. Body content was thin — no room counts, named restaurants, or a real
//    differentiated reason each hotel made the list, just interchangeable
//    "close to the circuit" framing.
// Rewritten with real per-hotel addresses (inline in body, since this is a
// multi-venue experience — the single top-level `address` column is cleared
// rather than forced to one shared/generic value, matching the pattern in
// seed-bahrain-gp-2027-circuit-resorts.mjs, which also leaves it unset for
// multi-venue pieces) and genuine, sourced detail on rooms/restaurants/amenities.

const bodyContent = `Three hotels define the walk-to-the-track tier for the Saudi Arabian Grand Prix, each sitting close enough to the Corniche circuit that a race-day transfer is a non-issue — and each a genuinely different kind of stay, not three interchangeable versions of "luxury hotel near the track."

**The Jeddah EDITION**, at 7044 Al Kurnaysh Br Rd in the Ash Shati district, sits inside the Jeddah Yacht Club & Marina — the closest of the three in practical terms, genuinely walkable to the circuit within minutes. It's a boutique property by this cluster's standards: 52 guest rooms plus 9 suites and a Penthouse, every room with its own balcony facing the Jeddah Promenade or the Red Sea. Dining runs through Maritime (French-Asian, from chef Cédric Vongerichten), The Roof — a rooftop pool and beach club that doubles as the hotel's social centre — and The Den, a cigar lounge for after dark. It's the pick for anyone who wants zero transfer logistics and a smaller, design-forward hotel over resort scale. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=5256068184264997659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

**Shangri-La Jeddah**, at Burj Assila on Corniche Road in Ash Shati, sits directly across the road from the circuit — the largest of the three by far, with 203 rooms and suites plus 18 serviced apartments, making it one of the most-booked properties during race weekend precisely because it can actually absorb the demand. Four restaurants and lounges cover the spread: Shang Palace for Cantonese, Niyyali for a Middle Eastern take on international dishes, and Kaia for a more relaxed waterside setting, alongside a kids' club and supervised play area that the other two don't offer — a real point in its favour for anyone bringing children to the race. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=13538314350644142792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

**Waldorf Astoria Jeddah — Qasr Al Sharq**, on North Corniche Road, is a few minutes further from the circuit by car but is the most distinctive of the three rather than simply "the most expensive." It's deliberately small and all-suite — 38 rooms and suites total, topped by the 10,764-square-foot Qasr Al Sharq Suite with its own kitchen and private health club — and its spa is genuinely unusual: billed as the first women's-only hotel spa in Saudi Arabia, with an AquaMed hydrotherapy bed and its own aquamedic pool, a detail that sets it apart from almost every other luxury property in the city. Dining runs through Mataam Al Sharq (Middle Eastern) and Aromi (Italian, with Red Sea views), plus Al Shurfa Lounge for coffee and pastries. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=1914755058771536031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

Expect genuine race-week pricing at all three — rooms in this cluster have historically run US$400-1,000+ per night during the Grand Prix, well above standard rates, and availability tightens noticeably 3-6 months out.`;

const whyItsSpecial = `Proximity this close to an F1 circuit is rare and genuinely valuable — most Grand Prix weekends mean a transfer, traffic, and a real decision about how early to leave for the track. Here, three legitimate luxury properties sit close enough that the commute disappears entirely, freeing up race-weekend time for the Fan Village, hospitality, or simply sleeping in before a night race.

What makes naming all three together useful rather than picking just one is that they genuinely serve different travelers, not just different price points: EDITION is the boutique, design-led choice for a couple or small group who want a yacht-club setting and a rooftop scene; Shangri-La is the practical pick for anyone who needs real scale — a family, a larger group, or simply someone who wants a kids' club and four real dining options rather than three; Waldorf Astoria is for a traveler who wants the single most distinctive stay of the three, built around an all-suite layout and a genuinely rare women's-only spa rather than raw size. All three are real, bookable, highly-rated options — not a single default recommendation dressed up as three.`;

const practicalInfo = {
  website: "https://www.editionhotels.com/jeddah/, https://www.shangri-la.com/jeddah/shangrila/, https://www.hilton.com/en/hotels/jedwawa-waldorf-astoria-jeddah-qasr-al-sharq/",
  hours: "Standard luxury-hotel check-in/check-out (typically ~2-4pm check-in, ~12pm check-out) — exact times vary by property and aren't published on each hotel's own site; confirm at booking.",
  costRange: "US$400-1,000+ per night during Grand Prix week across the three properties — well above standard non-event rates.",
  bookingMethod: "Book directly via each hotel's official site (linked above) or a major booking platform; confirm race-week rates and cancellation policy given the premium pricing window",
};

const gettingThere = "The Jeddah EDITION (7044 Al Kurnaysh Br Rd, Ash Shati) and Shangri-La Jeddah (Burj Assila, Corniche Road, Ash Shati) are both within walking distance of Jeddah Corniche Circuit; Waldorf Astoria Jeddah - Qasr Al Sharq (North Corniche Road) is a few minutes further by car. See this pack's Getting There experience for airport/taxi logistics into the area.";

const editorialNote =
  "Rewritten 13 Dec 2026 — founder caught two real problems: (1) all 3 hotels sharing one generic top-level `address` instead of real individual addresses, and (2) thin body content with no room counts, named restaurants, or genuine differentiated reason for each pick. Fixed: top-level `address` column now holds all 3 hotels' real full addresses, semicolon-separated (the established multi-venue convention in this codebase — see e.g. seed-italian-gp-staying-in-milan.mjs, seed-japanese-gp-where-to-stay.mjs — since each individual address already contains commas, a comma separator would be ambiguous). Real detail sourced via WebSearch 13 Dec 2026: EDITION (editionhotels.com/jeddah + Forbes Travel Guide — 52 rooms + 9 suites + Penthouse, Maritime/The Roof/The Den, 7044 Al Kurnaysh Br Rd), Shangri-La (shangri-la.com/jeddah/shangrila official site — 203 rooms/suites + 18 serviced apartments, Shang Palace/Niyyali/Kaia, kids' club, Burj Assila Corniche Road), Waldorf Astoria (hilton.com official page + Forbes — 38 all-suite rooms, Qasr Al Sharq Suite 10,764 sqft, Mataam Al Sharq/Aromi/Al Shurfa Lounge, women's-only spa with AquaMed hydrotherapy bed, North Corniche Road). Google Places API ratings (verified 13 Dec 2026, all 3 OPERATIONAL): The Jeddah EDITION 4.2/1,570, Shangri-La Jeddah 4.6/4,305, Waldorf Astoria Jeddah - Qasr Al Sharq 4.7/1,328. Room/restaurant counts cross-checked across 2+ sources each where possible; noted in-source conflicts (room counts vary slightly across aggregators) resolved in favour of each hotel's own official site. Rosewood's unconfirmed '17th floor' claim from the companion Staying in Jeddah experience was checked against this same research pass and also corrected — see that experience's own update script. MULTI_VENUE_RATINGS entry present in app/experience/[slug]/page.tsx (slug prefix: saudi-gp-circuit-side-luxury-stays-, venueCount: 3, venueNoun: hotels). Verified 13 Dec 2026.";

const address = "The Jeddah EDITION, 7044 Al Kurnaysh Br Rd, Ash Shati, Jeddah 23613; Shangri-La Jeddah, Burj Assila, Corniche Road, Ash Shati, Jeddah 23611; Waldorf Astoria Jeddah - Qasr Al Sharq, North Corniche Road, Jeddah 21462";

try {
  const [result] = await db
    .update(experiences)
    .set({ bodyContent, whyItsSpecial, practicalInfo, gettingThere, address, editorialNote, lastVerifiedDate: "2026-12-13" })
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
