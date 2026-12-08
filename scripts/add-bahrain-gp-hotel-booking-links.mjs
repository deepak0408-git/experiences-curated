import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";

const sql = postgres(process.env.DIRECT_URL);

// Real Booking.com affiliate links (CJ redirects: dpbolvw.net, anrdoezrs.net,
// kqzyfj.com, jdoqocy.com), provided directly by the founder 7 Dec 2026.
// Never constructed by Claude, per feedback_affiliate_link_generation.

const CIRCUIT_RESORTS_SLUG = "staying-at-circuit-resorts-bahrain-gp-mx6e4wo1";
const MANAMA_SLUG = "staying-in-manama-city-base-bahrain-gp-mx6e74zh";
const BUDGET_SLUG = "budget-stay-ibis-seef-manama-bahrain-gp-mx6e8m89";

const RAFFLES_URL =
  "https://www.dpbolvw.net/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fbh%2Fraffles-al-areen-palace-bahrain-amp-spa.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-2881abe2-707a-486f-acc1-6e4e07385e4f%26sid%3D10739545d173fb9cf268f24fa0055875%26checkin%3D2027-03-12%26checkout%3D2027-03-15%26dest_id%3D72668%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26hpos%3D1%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26soh%3D1%26sr_order%3Dpopularity%26srepoch%3D1796645748%26srpvid%3D6e451ef26f967791ae5b8deb1546e202%26type%3Dtotal%26ucfs%3D1%26#no_availability_msg";

const SOFITEL_URL =
  "https://www.anrdoezrs.net/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fbh%2Fsofitel-bahrain-zallaq-thalassa-sea-spa.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-2881abe2-707a-486f-acc1-6e4e07385e4f%26sid%3D10739545d173fb9cf268f24fa0055875%26checkin%3D2027-03-12%26checkout%3D2027-03-15%26dest_id%3D268001%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26hpos%3D1%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26soh%3D1%26sr_order%3Dpopularity%26srepoch%3D1796645776%26srpvid%3D606f5a67a6c0f46a161a8ba8cc3b46f7%26type%3Dtotal%26ucfs%3D1%26#no_availability_msg";

const FOUR_SEASONS_URL =
  "https://www.kqzyfj.com/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fbh%2Ffour-seasons-bahrain.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-2881abe2-707a-486f-acc1-6e4e07385e4f%26sid%3D10739545d173fb9cf268f24fa0055875%26checkin%3D2027-03-12%26checkout%3D2027-03-15%26dest_id%3D1304357%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26hpos%3D1%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26soh%3D1%26sr_order%3Dpopularity%26srepoch%3D1796645798%26srpvid%3D7ec89a67b5fb13db516a6feff3dbfd58%26type%3Dtotal%26ucfs%3D1%26#no_availability_msg";

const RITZ_URL =
  "https://www.jdoqocy.com/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fbh%2Fthe-ritz-carlton-bahrain-spa.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-2881abe2-707a-486f-acc1-6e4e07385e4f%26sid%3D10739545d173fb9cf268f24fa0055875%26checkin%3D2027-03-12%26checkout%3D2027-03-15%26dest_id%3D173479%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26hpos%3D1%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26soh%3D1%26sr_order%3Dpopularity%26srepoch%3D1796645854%26srpvid%3De330a22d8823aab161d894391bba32ea%26type%3Dtotal%26ucfs%3D1%26#no_availability_msg";

const IBIS_SEEF_URL =
  "https://www.jdoqocy.com/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fbh%2Fibis-seef-manama.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-2881abe2-707a-486f-acc1-6e4e07385e4f%26sid%3D10739545d173fb9cf268f24fa0055875%26all_sr_blocks%3D124256004_94585301_2_2_0_1454750%26checkin%3D2027-03-12%26checkout%3D2027-03-15%26dest_id%3D1242560%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26highlighted_blocks%3D124256004_94585301_2_2_0_1454750%26hpos%3D1%26matching_block_id%3D124256004_94585301_2_2_0_1454750%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26sr_order%3Dpopularity%26sr_pri_blocks%3D124256004_94585301_2_2_0_1454750_22000%26srepoch%3D1796646125%26srpvid%3D5b38117c56e7e462ecd10c6585c7aed1%26type%3Dtotal%26ucfs%3D1%26";

async function setLinks(slug, links) {
  const [current] = await sql`SELECT booking_links FROM experiences WHERE slug = ${slug}`;
  if (!current) {
    console.log("NOT FOUND:", slug);
    return;
  }
  const existing = current.booking_links ?? [];
  const keepLabels = new Set(links.map((l) => l.label));
  const merged = [...existing.filter((l) => !keepLabels.has(l.label)), ...links];
  await sql`UPDATE experiences SET booking_links = ${sql.json(merged)} WHERE slug = ${slug}`;
  const [row] = await sql`SELECT title, booking_links FROM experiences WHERE slug = ${slug}`;
  console.log("Updated:", row.title);
  console.log(JSON.stringify(row.booking_links, null, 2));
}

await setLinks(CIRCUIT_RESORTS_SLUG, [
  { platform: "booking.com", label: "Raffles Al Areen Palace Bahrain", url: RAFFLES_URL },
  { platform: "booking.com", label: "Sofitel Bahrain Zallaq Thalassa Sea & Spa", url: SOFITEL_URL },
]);

await setLinks(MANAMA_SLUG, [
  { platform: "booking.com", label: "Four Seasons Hotel Bahrain Bay", url: FOUR_SEASONS_URL },
  { platform: "booking.com", label: "The Ritz-Carlton Bahrain", url: RITZ_URL },
]);

await setLinks(BUDGET_SLUG, [
  { platform: "booking.com", label: "ibis Seef Manama", url: IBIS_SEEF_URL },
]);

await sql.end();
