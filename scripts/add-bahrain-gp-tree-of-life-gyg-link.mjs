import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });

// Real GetYourGuide affiliate link, provided directly by the founder 8 Dec
// 2026. Never constructed by Claude, per feedback_affiliate_link_generation.
// Founder confirmed via AskUserQuestion: attach to The Tree of Life only
// (not also to Manama Souq/Bahrain Fort, which already carry their own
// general city-tour link) — this is a full-day Manama + Tree of Life
// combined tour, placed here as the Tree of Life's dedicated tour since it
// was the one day-trip experience with no GYG link yet.
const GYG_URL =
  "https://www.getyourguide.com/manama-l151830/bahrain-full-day-highlights-tour-manama-desert-tree-of-l-t879741/?partner_id=HCNITTS&utm_medium=online_publisher";
const LABEL = "Bahrain Full-Day Highlights Tour (Manama + Tree of Life)";
const SLUG = "tree-of-life-bahrain-mx6ei3oq";

const [current] = await sql`SELECT booking_links FROM experiences WHERE slug = ${SLUG}`;
if (!current) {
  console.log("NOT FOUND:", SLUG);
  process.exit(1);
}

const existing = current.booking_links ?? [];
const merged = [...existing.filter((l) => l.label !== LABEL), { platform: "getyourguide.com", label: LABEL, url: GYG_URL }];
await sql`UPDATE experiences SET booking_links = ${sql.json(merged)} WHERE slug = ${SLUG}`;

const [row] = await sql`SELECT title, booking_links FROM experiences WHERE slug = ${SLUG}`;
console.log("Updated:", row.title);
console.log(JSON.stringify(row.booking_links, null, 2));

await sql.end();
