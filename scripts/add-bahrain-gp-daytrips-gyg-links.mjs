import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });

// Real GetYourGuide affiliate link, provided directly by the founder 8 Dec
// 2026. Never constructed by Claude, per feedback_affiliate_link_generation.
// Covers Manama Souq/Bab Al Bahrain, Bahrain Fort, and Al Fateh Grand
// Mosque — founder confirmed these 3 placements via AskUserQuestion (not
// the Tree of Life, which is further out near the circuit, not part of
// this Manama-city-scoped tour).
const GYG_URL =
  "https://www.getyourguide.com/manama-l151830/manama-private-6-hour-city-tour-with-english-speaking-guide-t1467990/?partner_id=HCNITTS&utm_medium=online_publisher";
const LABEL = "Manama Private 6-Hour City Tour";

const SLUGS = [
  "manama-souq-bab-al-bahrain-day-trip-mx6edera",
  "bahrain-fort-qalat-al-bahrain-mx6egoye",
  "al-fateh-grand-mosque-mx6eezlk",
];

for (const slug of SLUGS) {
  const [current] = await sql`SELECT booking_links FROM experiences WHERE slug = ${slug}`;
  if (!current) {
    console.log("NOT FOUND:", slug);
    continue;
  }
  const existing = current.booking_links ?? [];
  const merged = [...existing.filter((l) => l.label !== LABEL), { platform: "getyourguide.com", label: LABEL, url: GYG_URL }];
  await sql`UPDATE experiences SET booking_links = ${sql.json(merged)} WHERE slug = ${slug}`;
  const [row] = await sql`SELECT title, booking_links FROM experiences WHERE slug = ${slug}`;
  console.log("Updated:", row.title);
  console.log(JSON.stringify(row.booking_links, null, 2));
}

await sql.end();
