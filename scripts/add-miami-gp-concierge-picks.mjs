import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";

const sql = postgres(process.env.DIRECT_URL);

// Adds a real, tactical howToBook field to 5 Miami GP experiences, founder-
// selected 1 Dec 2026, so they carry the "Concierge pick" badge
// (SpokeExperienceCard.tsx) — matching Italian GP's sibling pattern (5
// concierge picks there, 0 in Miami before this). Content researched
// directly (not delegated), sourced from: f1miamigp.com/ticketing.formula1.com
// (2027 grandstand sales opened 24 Sep 2026, hospitality waitlist live),
// Carbone Beach's own 2026 sale pattern (Amex Platinum presale, then
// all-cardmember sale, via Resy) reported by resident.com/Miami New Times,
// Joe's Stone Crab's own reservations page (joesstonecrab.com — Maître D's
// List / OpenTable, phone 305.673.0365), and Hard Rock Live's own show
// announcements (myHRL.com ticketing). No specific 2027 contact for MSC
// Yacht Club/72 Club booking was independently confirmable — stated
// honestly (direct to official channel) rather than invented.
const ENTRIES = [
  {
    slugPrefix: "miami-gp-carbone-beach-dining-",
    howToBook:
      "For a client determined to get into Carbone Beach itself, the real gate is the card, not the money — Amex Platinum/Centurion holders get first access when the sale opens (2026's pattern: Platinum members first, then all cardholders the next day, both in early March), so confirm their card tier before promising anything. If they don't hold the right card, the honest move is to redirect them before they waste time chasing it: book an ambitious dinner at one of the race-week-adjacent venues instead (Sexy Fish's DJ programming, or a chef takeover like Abiaka's), and set the expectation early that these fill up specifically because of Carbone Beach's overflow crowd, so book the moment dates are confirmed, not closer to the date.",
  },
  {
    slugPrefix: "miami-gp-south-beach-grandstand-",
    howToBook:
      "For a client choosing between this and North Beach, the only real differentiator is weather exposure, not the view — confirm whether they value the extra ~3 covered rows enough to make a firm pick, since both stands otherwise sell at the same price and go on sale together. 2027 general grandstand sales opened 24 September 2026 on the official F1 ticketing site; for a client who missed that window, check the hospitality waitlist page first before assuming it's sold out — waitlist entries do get released inventory as it becomes available. Don't recommend aftermarket resale as a first option; direct to ticketing.formula1.com/miami every time.",
  },
  {
    slugPrefix: "miami-gp-hospitality-tier-",
    howToBook:
      "For a client choosing between the five tiers, the real fork is the Yacht Club/72 Club/Turn 18 Club trio versus Paddock Club, not price — the first three are reserved physical venues with a fixed capacity, which means they genuinely do sell out tier-by-tier, while Paddock Club's 2027 expansion to 9,000+ guests across 4 internal venues gives more room to still find availability closer to the date. No confirmed 2027 direct-booking contact exists yet for MSC Yacht Club or 72 Club specifically — don't invent one; send the client to f1miamigp.com/tickets/luxury, which is the live official channel, or f1experiences.com for the Paddock Club package specifically (accommodation/transfers addable). If a client is deciding purely on budget, Hard Rock Beach Club Deck is the one tier without assigned seating — flag that tradeoff explicitly before they book it expecting a fixed seat.",
  },
  {
    slugPrefix: "miami-gp-joes-stone-crab-",
    howToBook:
      "No reservations are taken in the traditional sense — Joe's runs its own Maître D's List (joined up to 14 days ahead via joesstonecrab.com) alongside walk-in seating, and the restaurant's own pages are inconsistent about which is primary, so for a client who wants the best shot, have them join the Maître D's List online AND plan to arrive at opening (bar opens 4:30pm, first seating 5pm) on a weeknight rather than a weekend during race week, when the wait stretches longest. If the list shows nothing, a direct call to the restaurant (305.673.0365) to ask the current wait is a real, working tactic locals use — don't just tell a client to show up cold without that call first during one of the busiest weeks of their year.",
  },
  {
    slugPrefix: "miami-gp-concerts-afterparties-",
    howToBook:
      "For a client chasing a specific headliner, confirm which of the two tracks they're actually on before booking anything — trackside Hard Rock Beach Club performances are bundled into that hospitality tier's own ticket (see Miami's Premium Hospitality Tier in this pack) and aren't sold as standalone concert tickets, while off-site Hard Rock Live shows are ticketed separately through myHRL.com, with past headliner announcements and on-sale dates posted via Hard Rock Live's own newsroom in the weeks before the event. Nightclub takeovers (E11EVEN, LIV, Story) don't publish lineups far in advance — for a client who wants guaranteed access rather than a specific DJ, book a table directly with the venue once race-week dates are locked in, rather than waiting on an announcement that may come only days out.",
  },
];

for (const entry of ENTRIES) {
  const [current] = await sql`SELECT slug, title, practical_info FROM experiences WHERE slug LIKE ${entry.slugPrefix + "%"}`;
  const updatedInfo = { ...current.practical_info, howToBook: entry.howToBook };
  await sql`UPDATE experiences SET practical_info = ${sql.json(updatedInfo)} WHERE slug = ${current.slug}`;
  console.log(`✓ ${current.title} — howToBook added`);
}

await sql.end();
