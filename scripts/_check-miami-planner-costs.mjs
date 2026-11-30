import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import {
  plannerFlightCost,
  plannerHotelTierCost,
  plannerTicketTierCost,
  plannerDestinationBands,
  sportingEvents,
} from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";

const [event] = await db
  .select({ id: sportingEvents.id, name: sportingEvents.name, slug: sportingEvents.slug, packStatus: sportingEvents.packStatus, isHidden: sportingEvents.isHidden })
  .from(sportingEvents)
  .where(eq(sportingEvents.id, EVENT_ID));

console.log("Event:", event);

const flights = await db.select().from(plannerFlightCost).where(eq(plannerFlightCost.destinationId, DESTINATION_ID));
console.log("\nplanner_flight_cost rows:", flights.length);
if (flights.length) console.log(flights.slice(0, 5));

const hotels = await db.select().from(plannerHotelTierCost).where(eq(plannerHotelTierCost.destinationId, DESTINATION_ID));
console.log("\nplanner_hotel_tier_cost rows:", hotels.length);
if (hotels.length) console.log(hotels.slice(0, 5));

const tickets = await db.select().from(plannerTicketTierCost).where(eq(plannerTicketTierCost.sportingEventId, EVENT_ID));
console.log("\nplanner_ticket_tier_cost rows:", tickets.length);
if (tickets.length) console.log(tickets.slice(0, 5));

const bands = await db.select().from(plannerDestinationBands).where(eq(plannerDestinationBands.destinationId, DESTINATION_ID));
console.log("\nplanner_destination_bands rows:", bands.length);
if (bands.length) console.log(bands.slice(0, 3));

await client.end();
process.exit(0);
