import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";

const sql = postgres(process.env.DIRECT_URL);

// Rewrites the 5 howToBook fields added earlier (scripts/add-miami-gp-
// concierge-picks.mjs) — founder caught 1 Dec 2026 that the copy was
// written in "for a client" tour-operator voice, copied uncritically from
// Italian GP's sibling pattern without checking who actually reads it:
// HowToBook renders straight to the paying fan/Pro subscriber via
// SpokeExperienceCard, not to internal concierge staff. Same tactical
// content as before, rewritten in second person, direct to the reader.
const ENTRIES = [
  {
    slugPrefix: "miami-gp-carbone-beach-dining-",
    howToBook:
      "If you're determined to get into Carbone Beach itself, the real gate is the card, not the money — Amex Platinum/Centurion holders get first access when the sale opens (2026's pattern: Platinum members first, then all cardholders the next day, both in early March), so check which Amex tier you hold before you plan around this. If you don't have the right card, don't waste time chasing it — book an ambitious dinner at one of the race-week-adjacent venues instead (Sexy Fish's DJ programming, or a chef takeover like Abiaka's), and book the moment your dates are confirmed, not closer to the date — these fill up specifically because of Carbone Beach's overflow crowd.",
  },
  {
    slugPrefix: "miami-gp-south-beach-grandstand-",
    howToBook:
      "If you're choosing between this and North Beach, the only real differentiator is weather exposure, not the view — decide whether the extra ~3 covered rows are worth it to you, since both stands otherwise sell at the same price and go on sale together. 2027 general grandstand sales opened 24 September 2026 on the official F1 ticketing site; if you missed that window, check the hospitality waitlist page first before assuming it's sold out — waitlist entries do get released inventory as it becomes available. Skip aftermarket resale as a first option; go to ticketing.formula1.com/miami directly.",
  },
  {
    slugPrefix: "miami-gp-hospitality-tier-",
    howToBook:
      "If you're choosing between the five tiers, the real fork is the Yacht Club/72 Club/Turn 18 Club trio versus Paddock Club, not price — the first three are reserved physical venues with a fixed capacity, which means they genuinely do sell out tier-by-tier, while Paddock Club's 2027 expansion to 9,000+ guests across 4 internal venues gives you more room to still find availability closer to the date. There's no confirmed 2027 direct-booking contact yet for MSC Yacht Club or 72 Club specifically — go to f1miamigp.com/tickets/luxury, the live official channel, or f1experiences.com for the Paddock Club package specifically (accommodation/transfers addable). If you're deciding purely on budget, know that Hard Rock Beach Club Deck is the one tier without assigned seating before you book it expecting a fixed seat.",
  },
  {
    slugPrefix: "miami-gp-joes-stone-crab-",
    howToBook:
      "No reservations are taken in the traditional sense — Joe's runs its own Maître D's List (join up to 14 days ahead via joesstonecrab.com) alongside walk-in seating, and the restaurant's own pages are inconsistent about which is primary, so for the best shot, join the Maître D's List online AND plan to arrive at opening (bar opens 4:30pm, first seating 5pm) on a weeknight rather than a weekend during race week, when the wait stretches longest. If the list shows nothing, call the restaurant directly (305.673.0365) and ask the current wait — it's a real, working tactic locals use, and worth doing before you show up cold during one of the busiest weeks of the year.",
  },
  {
    slugPrefix: "miami-gp-concerts-afterparties-",
    howToBook:
      "If you're chasing a specific headliner, work out which of the two tracks they're actually on before you book anything — trackside Hard Rock Beach Club performances are bundled into that hospitality tier's own ticket (see Miami's Premium Hospitality Tier in this pack) and aren't sold as standalone concert tickets, while off-site Hard Rock Live shows are ticketed separately through myHRL.com, with past headliner announcements and on-sale dates posted via Hard Rock Live's own newsroom in the weeks before the event. Nightclub takeovers (E11EVEN, LIV, Story) don't publish lineups far in advance — if you want guaranteed access rather than a specific DJ, book a table directly with the venue once your race-week dates are locked in, rather than waiting on an announcement that may come only days out.",
  },
];

for (const entry of ENTRIES) {
  const [current] = await sql`SELECT slug, title, practical_info FROM experiences WHERE slug LIKE ${entry.slugPrefix + "%"}`;
  const updatedInfo = { ...current.practical_info, howToBook: entry.howToBook };
  await sql`UPDATE experiences SET practical_info = ${sql.json(updatedInfo)} WHERE slug = ${current.slug}`;
  console.log(`✓ ${current.title} — howToBook rewritten in direct-to-reader voice`);
}

await sql.end();
