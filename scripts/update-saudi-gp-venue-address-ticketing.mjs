import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });

const result = await sql`
  UPDATE sporting_events
  SET venue_address = 'Corniche Road, Al Hamra, Jeddah 23511, Saudi Arabia',
      ticketing_url = 'https://ticketing.formula1.com/saudi-arabia/'
  WHERE slug = 'saudi-arabian-grand-prix'
  RETURNING slug, venue_name, venue_address, ticketing_url
`;
console.log(result);

await sql.end();
