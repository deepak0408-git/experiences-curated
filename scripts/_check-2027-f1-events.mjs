import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });

const events = await sql`
  SELECT id, name, slug, start_date, end_date, is_hidden, pack_status, pack_format
  FROM sporting_events
  WHERE sport = 'formula_one' AND start_date >= '2027-01-01' AND start_date < '2028-01-01'
  ORDER BY start_date
`;
console.log(JSON.stringify(events, null, 2));

await sql.end();
