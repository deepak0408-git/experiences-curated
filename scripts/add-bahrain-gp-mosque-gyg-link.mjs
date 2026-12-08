import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });

// Real GetYourGuide affiliate link, provided directly by the founder 8 Dec
// 2026. Never constructed by Claude, per feedback_affiliate_link_generation.
// Replaces the general Manama city-tour link on this experience specifically
// (founder confirmed via AskUserQuestion) — a dedicated Al Fateh Grand
// Mosque tour is a sharper match than the general city tour. The city-tour
// link stays as-is on Manama Souq and Bahrain Fort.
const GYG_URL =
  "https://www.getyourguide.com/manama-l151830/manama-al-fateh-mosque-guided-tour-t1457961/?partner_id=HCNITTS&utm_medium=online_publisher";
const LABEL = "Al Fateh Mosque Guided Tour";
const SLUG = "al-fateh-grand-mosque-mx6eezlk";

const [current] = await sql`SELECT booking_links FROM experiences WHERE slug = ${SLUG}`;
if (!current) {
  console.log("NOT FOUND:", SLUG);
  process.exit(1);
}

const merged = [{ platform: "getyourguide.com", label: LABEL, url: GYG_URL }];
await sql`UPDATE experiences SET booking_links = ${sql.json(merged)} WHERE slug = ${SLUG}`;

const [row] = await sql`SELECT title, booking_links FROM experiences WHERE slug = ${SLUG}`;
console.log("Updated:", row.title);
console.log(JSON.stringify(row.booking_links, null, 2));

await sql.end();
