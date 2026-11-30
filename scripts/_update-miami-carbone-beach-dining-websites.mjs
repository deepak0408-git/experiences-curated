import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const bodyContent = `Carbone Beach is the single most talked-about dining event of Miami race week, and understanding what it actually is clarifies a lot about the wider scene it anchors. It's a supper club on the sand in South Beach, run by Major Food Group (the team behind Carbone) in partnership with American Express — now in its fifth year as of the 2026 race, confirming it's an established annual fixture rather than a one-off. Past editions have drawn LeBron James, David Beckham, Serena and Venus Williams, and performers including Andrea Bocelli and Diana Ross. Dinner has run around $3,000 per person in recent years, and access has historically run through American Express card membership — Platinum and Centurion cardholders get first access, with individual tickets sold via Resy opening more broadly afterward. [Check Carbone Beach's official site for current-year dates and access](https://www.carbonebeach.com)

Carbone Beach is the headline, but it's representative of a much wider pop-up dining phenomenon that takes over Miami for the week. Chefs fly in specifically for the event — Aarón Sánchez has run a multi-day takeover at the Seminole Hard Rock's Abiaka Wood Fire Grill in a past edition [see live rating and reviews on Google Maps](https://maps.google.com/?cid=4082652287272525635&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA), and race week regularly sees one-off collaborations, curated dinners, and festival-style food events — Wynwood's Family Style Food Festival among them, an annual one-day event at Mana Wynwood [check the festival's official site for current dates](https://familystylefest.com) — that don't exist on Miami's calendar any other week of the year.

What actually matters for most visitors is less about getting into Carbone Beach itself, which is realistically out of reach without an Amex Centurion card and serious advance planning, and more about understanding that this entire layer of the city's dining scene exists and is worth seeking out even at a more accessible level. Several of Miami's established restaurants add DJ sets, extended hours, and special menus specifically for race week — Sexy Fish has run live DJ programming tied to the weekend [see live rating and reviews on Google Maps](https://maps.google.com/?cid=9716000305552757123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA), and multiple venues launch "race night" programming in partnership with media brands.

If the full Carbone Beach experience isn't realistic for your trip, the honest move is to treat race week as license to book ambitious dinners generally — reservations at Miami's best restaurants get harder during this stretch precisely because of the Carbone Beach-adjacent crowd in town, so plan further ahead than you normally would for any meal that matters to you.`;

const practicalInfo = {
  hours: "Race week pop-up dining typically runs Thursday-Sunday of Grand Prix weekend, varying by specific event",
  costRange: "Carbone Beach has run around US$3,000/person in recent editions; other race-week pop-ups and takeovers vary widely from standard restaurant pricing to significant premiums",
  bookingMethod: "Carbone Beach access has prioritized American Express Platinum/Centurion cardholders, with individual tickets sold via Resy opening afterward — book well ahead for any race-week dining regardless of venue.",
  website: "https://www.carbonebeach.com, https://familystylefest.com, https://sexyfishmiami.com, https://casino.hardrock.com/en/hollywood/dining/fine-dining/abiaka",
};

const address = "Carbone Beach: approx. 21st St & Collins Ave, Miami Beach, FL 33140 (exact beach stretch varies by year). Family Style Food Festival: Mana Wynwood Convention Center, 318 NW 23rd St, Miami, FL 33127. Sexy Fish Miami: 1001 S Miami Ave, Miami, FL 33130. Abiaka Wood Fire Grill: Seminole Hard Rock Hotel & Casino, 1 Seminole Way, Hollywood, FL 33314.";

const editorialNote = "Carbone Beach format (Major Food Group x American Express, ~$3,000/person, Amex Platinum/Centurion priority access with individual tickets via Resy, past celebrity attendance) sourced from fashionweekdaily.com, boardroom.tv, graziamagazine.com, themiamiguide.com, and resident.com's March 2026 coverage, cross-checked 28 Nov 2026 — confirmed as an established annual fixture (5th consecutive year as of the May 2026 race), not a one-off, superseding the prior 'no 2027 confirmation found' note. Fixed 28 Nov 2026: practicalInfo.website previously pointed every named venue to majorfoodgroup.com, which is wrong for 3 of the 4 — corrected to each venue/event's own official site, each independently verified before use: carbonebeach.com (Carbone Beach's real official domain, found via WebSearch, not majorfoodgroup.com), familystylefest.com (Family Style Food Festival, annual one-day event at Mana Wynwood), sexyfishmiami.com (verified live via WebFetch — Sexy Fish Miami is in Brickell at 1001 S Miami Ave, not South Beach; sexyfish.com/miami is the wrong URL, a 404 on the London site), and casino.hardrock.com/en/hollywood/dining/fine-dining/abiaka (verified live via WebFetch — the sh.hardrockhollywood.com guess 404'd after a redirect). Added inline Google rating links in bodyContent for the two genuinely rateable venues: Sexy Fish Miami (4.5/10,958 reviews, place id ChIJdfkR4PC32YgRgxEP4swq1oY) and Abiaka Wood Fire Grill (4.1/360 reviews, place id ChIJ-TfIZ2ip2YgRQ59Q3J9-qDg), both via Google Places API (New) searchText, 28 Nov 2026. No single top-line Google rating applied — this experience covers a seasonal dining phenomenon across multiple venues and annual events, not one rateable place, so inline per-venue links are used instead. MULTI_VENUE_RATINGS entry (venueCount: 2, venueNoun: 'venues', covering the two genuinely rateable restaurants — Sexy Fish and Abiaka — not the two annual events, which get their own official-site links instead of a Google rating) added to app/experience/[slug]/page.tsx 28 Nov 2026, after the founder noticed the top-of-page rating badge was missing entirely; the inline links existed in bodyContent but nothing registered the jump-link badge.";

const [row] = await db
  .select({ id: experiences.id, title: experiences.title })
  .from(experiences)
  .where(eq(experiences.slug, "miami-gp-carbone-beach-dining-mvcm29io"));

if (!row) {
  console.log("Row not found by slug — aborting, no changes made.");
  process.exit(1);
}

console.log("Found:", row.title, "|", row.id);

await db
  .update(experiences)
  .set({ bodyContent, practicalInfo, address, editorialNote, lastVerifiedDate: "2026-11-28" })
  .where(eq(experiences.id, row.id));

console.log("Updated bodyContent (added inline rating/website links), practicalInfo.website (corrected 3 of 4 URLs), editorialNote.");
await client.end();
process.exit(0);
