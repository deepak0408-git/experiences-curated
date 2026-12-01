import { config } from "dotenv";
config({ path: ".env.local" });

import postgres from "postgres";

const sql = postgres(process.env.DIRECT_URL);
const eventId = "048d7693-b616-4747-ab3c-49b3de61a025";

const tickets = await sql`SELECT tier, cost_low, cost_high FROM planner_ticket_tier_cost WHERE sporting_event_id = ${eventId}`;
console.log(tickets);

await sql.end();
