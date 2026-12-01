import { config } from "dotenv";
config({ path: ".env.local" });

import postgres from "postgres";

const sql = postgres(process.env.DIRECT_URL);

// Real, founder-supplied Booking.com affiliate links (CJ network), 1 Dec
// 2026 — identification only was done here; the founder generated the
// actual affiliate URLs, per feedback_affiliate_link_generation.md. Each
// entry carries a distinct `label` (hotel name) per the standing rule,
// since `platform` alone collides when one experience lists multiple
// hotels on the same platform.

await sql`
  UPDATE experiences
  SET booking_links = ${JSON.stringify([
    { platform: "Booking.com", label: "Loews Miami Beach Hotel", url: "https://www.jdoqocy.com/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fus%2Floews-miami-beach.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-5ffa2a45-cbe2-4604-90b1-fb9884c50373%26sid%3D10739545d173fb9cf268f24fa0055875%26all_sr_blocks%3D52285608_298260185_2_2_0_147202%26checkin%3D2027-04-29%26checkout%3D2027-05-03%26dest_id%3D522856%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26highlighted_blocks%3D52285608_298260185_2_2_0_147202%26hpos%3D1%26matching_block_id%3D52285608_298260185_2_2_0_147202%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26sr_order%3Dpopularity%26sr_pri_blocks%3D52285608_298260185_2_2_0_147202_359600%26srepoch%3D1796102944%26srpvid%3D9060abf511da890b4f257c5281ff26b1%26type%3Dtotal%26ucfs%3D1%26" },
    { platform: "Booking.com", label: "The Betsy Hotel", url: "https://www.jdoqocy.com/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fus%2Fthe-betsy.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-5ffa2a45-cbe2-4604-90b1-fb9884c50373%26sid%3D10739545d173fb9cf268f24fa0055875%26all_sr_blocks%3D4436001_236179643_2_0_0_835009%26checkin%3D2027-04-29%26checkout%3D2027-05-03%26dest_id%3D44360%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26highlighted_blocks%3D4436001_236179643_2_0_0_835009%26hpos%3D1%26matching_block_id%3D4436001_236179643_2_0_0_835009%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26sr_order%3Dpopularity%26sr_pri_blocks%3D4436001_236179643_2_0_0_835009_523300%26srepoch%3D1796103166%26srpvid%3De8274dae94d1143c737cb5db1c436d09%26type%3Dtotal%26ucfs%3D1%26" },
  ])}::jsonb
  WHERE slug LIKE 'miami-gp-south-beach-stay-%'
`;

await sql`
  UPDATE experiences
  SET booking_links = ${JSON.stringify([
    { platform: "Booking.com", label: "Brickell Arch, a Luxury Collection Hotel", url: "https://www.dpbolvw.net/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fus%2Fbrickell-arch.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-5ffa2a45-cbe2-4604-90b1-fb9884c50373%26sid%3D10739545d173fb9cf268f24fa0055875%26all_sr_blocks%3D2971650_430107288_0_34_0%26checkin%3D2027-04-29%26checkout%3D2027-05-03%26dest_id%3D29716%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26highlighted_blocks%3D2971650_430107288_0_34_0%26hpos%3D1%26matching_block_id%3D2971650_430107288_0_34_0%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26sr_order%3Dpopularity%26sr_pri_blocks%3D2971650_430107288_0_34_0__234880%26srepoch%3D1796103160%26srpvid%3D3f932c79ee0298244018c9bf0b32d9a6%26type%3Dtotal%26ucfs%3D1%26" },
    { platform: "Booking.com", label: "EAST, Miami", url: "https://www.kqzyfj.com/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fus%2Feast-miami.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-5ffa2a45-cbe2-4604-90b1-fb9884c50373%26sid%3D10739545d173fb9cf268f24fa0055875%26all_sr_blocks%3D146819101_230203891_2_2_0%26checkin%3D2027-04-29%26checkout%3D2027-05-03%26dest_id%3D1468191%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26highlighted_blocks%3D146819101_230203891_2_2_0%26hpos%3D1%26matching_block_id%3D146819101_230203891_2_2_0%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26sr_order%3Dpopularity%26sr_pri_blocks%3D146819101_230203891_2_2_0__312000%26srepoch%3D1796103190%26srpvid%3D4aeca87e89cf2d1469be59cf8ba4e8f1%26type%3Dtotal%26ucfs%3D1%26" },
  ])}::jsonb
  WHERE slug LIKE 'miami-gp-brickell-stay-%'
`;

await sql`
  UPDATE experiences
  SET booking_links = ${JSON.stringify([
    { platform: "Booking.com", label: "The Ritz-Carlton Key Biscayne", url: "https://www.jdoqocy.com/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fus%2Fritz-carlton-key-biscayne.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-5ffa2a45-cbe2-4604-90b1-fb9884c50373%26sid%3D10739545d173fb9cf268f24fa0055875%26all_sr_blocks%3D24957107_411168633_3_1_0%26checkin%3D2027-04-29%26checkout%3D2027-05-03%26dest_id%3D249571%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26highlighted_blocks%3D24957107_411168633_3_1_0%26hpos%3D1%26matching_block_id%3D24957107_411168633_3_1_0%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26sr_order%3Dpopularity%26sr_pri_blocks%3D24957107_411168633_3_1_0__363088%26srepoch%3D1796103263%26srpvid%3D253cc845ade1a17bd3680bd802629c6a%26type%3Dtotal%26ucfs%3D1%26" },
    { platform: "Booking.com", label: "Beach Haus Key Biscayne", url: "https://www.kqzyfj.com/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fus%2Fbeach-haus-key-biscayne-ii.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-5ffa2a45-cbe2-4604-90b1-fb9884c50373%26sid%3D10739545d173fb9cf268f24fa0055875%26all_sr_blocks%3D1506131801_422443301_2_0_0%26checkin%3D2027-04-29%26checkout%3D2027-05-03%26dest_id%3D15061318%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26highlighted_blocks%3D1506131801_422443301_2_0_0%26hpos%3D1%26matching_block_id%3D1506131801_422443301_2_0_0%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26sr_order%3Dpopularity%26sr_pri_blocks%3D1506131801_422443301_2_0_0__138757%26srepoch%3D1796103287%26srpvid%3D12e78a9cc60f12a8916eec7bf8bdacd5%26type%3Dtotal%26ucfs%3D1%26" },
  ])}::jsonb
  WHERE slug LIKE 'miami-gp-key-biscayne-stay-%'
`;

const check = await sql`
  SELECT slug, booking_links FROM experiences
  WHERE slug LIKE 'miami-gp-south-beach-stay-%' OR slug LIKE 'miami-gp-brickell-stay-%' OR slug LIKE 'miami-gp-key-biscayne-stay-%'
`;
for (const r of check) {
  const links = typeof r.booking_links === "string" ? JSON.parse(r.booking_links) : r.booking_links;
  console.log(r.slug, "->", links.map((b) => b.label));
}

await sql.end();
