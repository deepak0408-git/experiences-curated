import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const SLUG = "saudi-gp-corniche-seafood-dining-mxli5fdq";

// Founder asked for real addresses, gettingThere, and 3 insider tips that
// don't repeat the body/whatToAvoid content, 13 Dec 2026. Top-level
// `address` was still one generic shared string ("Jeddah Corniche, Jeddah,
// Saudi Arabia") — fixed to real per-venue addresses, semicolon-separated
// (the established multi-venue convention — see experience-seeder SKILL.md
// §0a). practicalInfo.address also tightened from vague parentheticals
// ("Corniche Alhamra", "Ash Shati") to the same real street addresses.

const address = "Twina Seafood, 2903 Al Kurnaysh Br Rd, Al-Hamra District, Jeddah 23321; Fish Market at InterContinental Jeddah, Al Hamra Corniche, Jeddah 21531; Alieia at Mövenpick Jeddah Al Nawras, North Corniche Road beside Al Nawras Square, Ash Shati, Jeddah 21424";

const gettingThere = "All three sit along or just off the Corniche, within a 10-20 minute drive of Jeddah Corniche Circuit depending on traffic — Twina and Fish Market are closer to the circuit itself, Alieia is a few minutes further north toward Ash Shati. Taxi or ride-hail is the practical way to reach any of the three; see this pack's Getting There experience for general circuit-area transit.";

const practicalInfo = {
  address: "Twina Seafood: 2903 Al Kurnaysh Br Rd, Al-Hamra District, Jeddah 23321. Fish Market at InterContinental Jeddah: Al Hamra Corniche, Jeddah 21531. Alieia at Mövenpick Jeddah Al Nawras: North Corniche Road beside Al Nawras Square, Ash Shati, Jeddah 21424.",
  website: "https://twina.net, https://www.ihg.com/intercontinental/hotels/gb/en/jeddah/jedha/hoteldetail/dining, https://www.alieia.co",
  hours: "Twina: roughly 1pm-1am daily (varies slightly by branch). Fish Market: dinner from ~7pm nightly, Friday lunch 1-4pm (confirm with the hotel — sources disagree on exact close time). Alieia: roughly 2:30-10:30pm, closed Sundays per most sources — call ahead, hours vary across listings.",
  costRange: "Moderate (Twina) to splurge (Fish Market, Alieia)",
  bookingMethod: "Reservations recommended, especially during race week — book via each restaurant/hotel directly",
};

const insiderTips = [
  "At Twina, you're billed by weight after you pick your fish from the display, not a fixed menu price — confirm the per-kilo rate and the exact weight with staff before they send it to the grill, so there's no surprise on the bill.",
  "Alieia's outdoor/window seating — the tables actually worth booking for the sunset view — doesn't open until 4:30pm even though the restaurant opens earlier; if sunset views are the point of going, arrive at least an hour before sunset and ask specifically for a window table when you book.",
  "Fish Market sits on the InterContinental's mezzanine floor, not at ground/lobby level — factor the extra few minutes into your timing if you're arriving right before a reservation, especially on a busy race-weekend night.",
];

const editorialNote =
  "Addresses/gettingThere/insiderTips updated 13 Dec 2026 — founder caught top-level `address` still holding one generic shared value instead of real per-venue addresses (same class of issue as Circuit-Side Luxury Stays/Staying in Jeddah; see experience-seeder SKILL.md §0a). Fixed to real street addresses, semicolon-separated: Twina confirmed via its own reservations page (twina.sa/reservations — 2903 Al Kurnaysh Br Rd, Al-Hamra District, Jeddah 23321); Fish Market/InterContinental confirmed via multiple hotel directories (Al Hamra Corniche, Jeddah 21531 — no separate street number found, P.O. Box is the consistent address format across sources); Alieia/Mövenpick Al Nawras confirmed via Booking.com/Trip.com/Wego (North Corniche Road beside Al Nawras Square, Ash Shati, Jeddah 21424 — no official Mövenpick source found for this address, flagged as unconfirmed by a primary source). Also added 3 insider tips verified not to repeat body/whatToAvoid content: Twina's per-kilo billing mechanic (sourced from ananinja.com and destinationksa.com's Twina review), Alieia's 4:30pm outdoor-seating-open time vs. earlier restaurant hours (sourced from timeoutjeddah.com's Jeddah sunset-spots guide, cross-referenced against Alieia-specific reviews — hours genuinely conflict across sources, flagged as such), and Fish Market's mezzanine-floor location (sourced from ihg.com's IC Jeddah dining listing). Verified 13 Dec 2026.";

try {
  const [result] = await db
    .update(experiences)
    .set({ address, gettingThere, practicalInfo, insiderTips, editorialNote, lastVerifiedDate: "2026-12-13" })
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
