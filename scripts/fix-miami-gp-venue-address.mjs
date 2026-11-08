import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { sportingEvents } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";

await db.update(sportingEvents)
  .set({ venueAddress: "347 Don Shula Dr, Miami Gardens, FL 33056" })
  .where(eq(sportingEvents.id, EVENT_ID));

console.log("venueAddress set for Miami Grand Prix 2027");
await client.end();
