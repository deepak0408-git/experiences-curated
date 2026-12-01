import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";

const sql = postgres(process.env.DIRECT_URL);

// Real GetYourGuide affiliate links, provided by the founder 1 Dec 2026.
// Never constructed by Claude, per feedback_affiliate_link_generation.
// One link per experience, identification-only was done on Claude's side
// (search for a real, matching tour concept); the founder supplied the
// actual tracked URL for each.
const ENTRIES = [
  {
    slug: "miami-gp-little-havana-calle-ocho-",
    label: "Miami Little Havana Cuban Food and Culture Walking Tour",
    url: "https://www.getyourguide.com/miami-l176/miami-little-havana-cuban-food-and-culture-walking-tour-t442331/?partner_id=HCNITTS&utm_medium=online_publisher",
  },
  {
    slug: "miami-gp-everglades-",
    label: "Everglades National Park Airboat Tour and Wildlife Show",
    url: "https://www.getyourguide.com/miami-l176/everglades-national-park-airboat-tour-and-wildlife-show-t172401/?partner_id=HCNITTS&utm_medium=online_publisher",
  },
  {
    slug: "miami-gp-ocean-drive-art-deco-",
    label: "Miami South Beach Private 50-Minute Flight Tour",
    url: "https://www.getyourguide.com/miami-l176/miami-south-beach-private-50-minute-private-flight-tour-t446136/?partner_id=HCNITTS&utm_medium=online_publisher",
  },
  {
    slug: "miami-gp-wynwood-walls-",
    label: "Wynwood Walls Food & Street Art Walking Tour",
    url: "https://www.getyourguide.com/miami-l176/wynwood-walls-food-street-art-walking-tour-t438760/?partner_id=HCNITTS&utm_medium=online_publisher",
  },
  {
    slug: "miami-gp-little-havana-beyond-calle-ocho-",
    label: "Miami City Highlights — Unique Stops & Cultural History",
    url: "https://www.getyourguide.com/miami-l176/miami-city-highlights-unique-stops-cultural-history-t656374/?partner_id=HCNITTS&utm_medium=online_publisher",
  },
];

for (const entry of ENTRIES) {
  const [current] = await sql`SELECT title, booking_links FROM experiences WHERE slug LIKE ${entry.slug + "%"}`;
  const existing = current.booking_links ?? [];
  const bookingLinks = [...existing.filter((l) => l.label !== entry.label), { platform: "getyourguide.com", label: entry.label, url: entry.url }];
  await sql`UPDATE experiences SET booking_links = ${sql.json(bookingLinks)} WHERE slug LIKE ${entry.slug + "%"}`;
  console.log(`✓ ${current.title} — GYG link added`);
}

await sql.end();
