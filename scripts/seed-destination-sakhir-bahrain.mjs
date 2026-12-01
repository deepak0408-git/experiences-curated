import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { destinations } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const [row] = await db
  .insert(destinations)
  .values({
    name: "Sakhir, Bahrain",
    slug: "sakhir-bahrain",
    countryCode: "BH",
    region: "Southern Governorate",
    destinationType: "region",
    lat: "26.0325",
    lng: "50.5106",
    editorialOverview:
      "Sakhir sits in Bahrain's southern desert, home to the Bahrain International Circuit and the first-ever Formula 1 night race on the current calendar. The track's floating-sand backdrop and the glow of trackside lights after dark are what visitors remember most, even more than the racing itself. Few expect a 400-year-old solitary tree growing in the nearby desert with no visible water source, or how close Manama's souks and skyline are for a day trip.",
    currency: "BHD",
    language: "Arabic",
    timezone: "Asia/Bahrain",
    nearestAirportIata: "BAH",
  })
  .returning({ id: destinations.id });

console.log("Sakhir, Bahrain destination seeded. ID:", row.id);
await client.end();
