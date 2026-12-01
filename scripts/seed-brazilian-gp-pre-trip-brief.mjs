import { config } from "dotenv";
config({ path: ".env.local" });

import postgres from "postgres";

const sql = postgres(process.env.DIRECT_URL);

const EVENT_SLUG = "brazilian-grand-prix";

const lines = [
  "Expect warm, humid afternoons in the 24-28°C range. November is the start of São Paulo's rainy season, so afternoon thunderstorms are a real possibility across the weekend, not just a chance. Pack a poncho, not a golf umbrella — grandstands get tight.",
  "Driving to Interlagos is a bad idea on race weekend — traffic backs up for hours. Take Line 9-Esmeralda to Autódromo station, about 500m from the circuit (or Cidade Dutra, slightly closer, reactivated last year for race traffic). The metro runs to midnight Friday and Sunday, 1am Saturday. Check CPTM/ViaMobilidade's site closer to the date for the dedicated GPSP express train schedule and fares.",
  "This is the first Interlagos weekend without a Sprint race since the format launched in 2021 — São Paulo's been dropped from the 2026 sprint calendar. That means a normal single qualifying session on Saturday instead of two days split between sprint and GP sessions, so if you're only going for one day, Saturday's qualifying is now the only qualifying, not a warm-up act.",
];

const arrayLiteral = "{" + lines.map(l => `"${l.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`).join(",") + "}";

const [row] = await sql`
  UPDATE sporting_events
  SET pre_trip_brief_lines = ${arrayLiteral}::text[],
      pre_trip_brief_updated_at = NOW()
  WHERE slug = ${EVENT_SLUG}
  RETURNING slug, pre_trip_brief_lines, pre_trip_brief_live_at, pre_trip_brief_updated_at
`;

if (!row) {
  console.error("✗ No row updated — check event slug:", EVENT_SLUG);
} else {
  console.log("✓ Pre-trip brief lines saved (NOT activated) for:", row.slug);
  console.log("  Lines saved:", row.pre_trip_brief_lines.length);
  console.log("  Live at:", row.pre_trip_brief_live_at, "(still null — activation pending, via email)");
  console.log("  Updated at:", row.pre_trip_brief_updated_at);
}

await sql.end();
