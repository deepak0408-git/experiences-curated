import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { eq } from "drizzle-orm";
import { sportingEvents } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);
const QATAR_GP_ID = "8ab4460a-122e-4c1b-bcfe-81f93359c899";

const [updated] = await db
  .update(sportingEvents)
  .set({ ticketingUrl: "https://www.formula1.com/en/racing/2027/qatar", updatedAt: new Date() })
  .where(eq(sportingEvents.id, QATAR_GP_ID))
  .returning({ ticketingUrl: sportingEvents.ticketingUrl });

console.log("✓ ticketingUrl updated:", updated);
await client.end();
