import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });

const event = await sql`SELECT id, name, slug, start_date, end_date, is_hidden, pack_status FROM sporting_events WHERE slug ILIKE '%abu-dhabi%'`;
console.log("EVENT:", event);

if (event[0]) {
  const buyers = await sql`SELECT email, price_paid, created_at FROM purchases WHERE sporting_event_id = ${event[0].id}`;
  console.log("BUYERS:", buyers);
}

await sql.end();
