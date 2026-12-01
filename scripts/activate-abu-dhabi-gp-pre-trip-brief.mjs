import { config } from "dotenv";
config({ path: ".env.local" });

import postgres from "postgres";

const sql = postgres(process.env.DIRECT_URL);

const EVENT_SLUG = "abu-dhabi-grand-prix";

const [row] = await sql`
  UPDATE sporting_events
  SET pre_trip_brief_live_at = now()
  WHERE slug = ${EVENT_SLUG}
  RETURNING id, slug, pre_trip_brief_live_at
`;

console.log(JSON.stringify(row, null, 2));
await sql.end();
