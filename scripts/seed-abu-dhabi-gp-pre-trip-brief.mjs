import { config } from "dotenv";
config({ path: ".env.local" });

import postgres from "postgres";

const sql = postgres(process.env.DIRECT_URL);

const EVENT_SLUG = "abu-dhabi-grand-prix";

const lines = [
  "Expect warm, dry days around 25-26°C with nights cooling to 15-18°C — short sleeves at the track, a light layer for the evening session. December is one of Abu Dhabi's driest months, so rain is unlikely, but it's also one of the only times of year locals complain about fog rolling in overnight, so don't be surprised if race morning starts hazy before burning off.",
  "Don't drive yourself to Yas Island on race weekend — parking fills early and the roads back up for hours. Ticket holders get free shuttle buses running between multiple Yas Island points and the circuit; there's also usually a park-and-ride option from Shahama for those coming from the city. Etihad Rail now runs to Mohamed Bin Zayed City station, but it isn't a direct line to Yas, so you'd still need a taxi for the last leg — check abudhabigp.com closer to the date for the confirmed 2026 shuttle routes and times.",
  "Kimi Antonelli already clinched the title at the Mexico City GP on 1 November, becoming F1's youngest-ever world champion at 20 — so Abu Dhabi isn't deciding anything this year, it's a victory lap for him and the first Italian champion since Alberto Ascari in 1953. Don't expect title-fight tension in the grandstands; expect a celebratory atmosphere instead, especially if Mercedes brings out anything special for him trackside.",
];

const arrayLiteral = "{" + lines.map(l => `"${l.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`).join(",") + "}";

const [row] = await sql`
  UPDATE sporting_events
  SET pre_trip_brief_lines = ${arrayLiteral}::text[]
  WHERE slug = ${EVENT_SLUG}
  RETURNING id, slug, pre_trip_brief_lines
`;

console.log(JSON.stringify(row, null, 2));
await sql.end();
