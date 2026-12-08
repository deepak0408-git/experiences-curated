import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });

// Concierge (Pro-gated) howToBook content added 8 Dec 2026, founder
// instruction — mark these 3 experiences as genuine Concierge picks with
// real, sourced tactical detail (direct contacts, lead-time facts), not
// generic strategy advice. Sources: Raffles' and Sofitel's own Accor
// listings + matching third-party hotel directories (phone/email agree
// across multiple independent sources); Villa Mamas' Al Markh phone number
// (agrees across World's 50 Best, HappyCow, En Primeur); F1 Experiences'
// own 2027 pre-sale/deposit structure (f1experiences.com). No invented
// contact details — where a number/email couldn't be independently
// confirmed for the 2027 cycle specifically (F1 Experiences' own phone
// line), it is deliberately left out rather than guessed.

const UPDATES = [
  {
    slug: "f1-hospitality-sakhir-paddock-champions-club-mx6dtr53",
    howToBook:
      "F1 Experiences runs a real, non-refundable deposit system for 2027 Paddock Club packages — the deposit secures your spot and applies directly to your final package price, but it doesn't lock in a specific suite until the balance is paid, so don't treat the deposit alone as a confirmed booking. Start at f1experiences.com/2027-bahrain-grand-prix/deposit specifically, not the general hospitality page, to get into this flow. One genuine planning gotcha worth knowing before you commit: for both Paddock Club and Champions Club, the exact day and time of your pit lane walk or paddock tour is assigned by F1 Experiences after booking, not chosen by you at purchase — don't plan your weekend's other activities around a specific slot until that assignment actually comes through.",
  },
  {
    slug: "staying-at-circuit-resorts-bahrain-gp-mx6e4wo1",
    howToBook:
      "Call or email each resort directly rather than booking through a third-party site if you want a specific villa or room category confirmed in writing before you pay — Raffles Al Areen Palace: +973 1784 5000 or reservations.bahrain@raffles.com; Sofitel Bahrain Zallaq Thalassa: +973 1763 6363 or H6722@sofitel.com. Both properties have genuinely sold out for race weekend in past editions with only two real circuit-adjacent luxury properties on this coast, so a direct call lets you ask specifically about race-week rate holds or waitlist status in a way a booking site's calendar won't show you.",
  },
  {
    slug: "eating-in-manama-gulf-cuisine-fine-dining-mx6eaad1",
    howToBook:
      "Villa Mamas' Al Markh location takes phone reservations directly at +973 1730 5031 — call rather than relying on Resy's online slots alone for a Thursday or Friday night specifically, since Bahrain's own weekend (not the Western one) is when this kitchen is busiest and a phone call can sometimes surface a table a fully-booked online calendar won't show.",
  },
];

for (const { slug, howToBook } of UPDATES) {
  const [current] = await sql`SELECT practical_info FROM experiences WHERE slug = ${slug}`;
  if (!current) {
    console.log("NOT FOUND:", slug);
    continue;
  }
  const merged = { ...current.practical_info, howToBook };
  await sql`UPDATE experiences SET practical_info = ${sql.json(merged)} WHERE slug = ${slug}`;
  const [row] = await sql`SELECT title, practical_info FROM experiences WHERE slug = ${slug}`;
  console.log("Updated:", row.title);
  console.log(JSON.stringify(row.practical_info, null, 2));
}

await sql.end();
