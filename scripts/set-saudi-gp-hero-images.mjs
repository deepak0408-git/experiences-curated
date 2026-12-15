import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const R2_BASE = process.env.NEXT_PUBLIC_R2_PUBLIC_URL;

const UPDATES = [
  {
    slug: "saudi-gp-main-grandstand-a-mxgfz327",
    heroImageUrl: `${R2_BASE}/experiences/hero/saudi-gp-main-grandstand-a.jpg`,
    heroImageAlt: "Main Grandstand A at Jeddah Corniche Circuit at night, overlooking the pit lane and start/finish straight with F1 cars on track",
    heroImageCredit: "Representative Image",
  },
  {
    slug: "saudi-gp-main-grandstand-b-mxgg0gtg",
    heroImageUrl: `${R2_BASE}/experiences/hero/saudi-gp-main-grandstand-b.jpg`,
    heroImageAlt: "View from Main Grandstand B at Jeddah Corniche Circuit at dusk, overlooking the main straight and pit building",
    heroImageCredit: "Representative Image",
  },
  {
    slug: "saudi-gp-central-grandstand-mxgg1hjk",
    heroImageUrl: `${R2_BASE}/experiences/hero/saudi-gp-central-grandstand.jpg`,
    heroImageAlt: "Night view of the Jeddah Corniche Circuit's high-speed section, floodlit with the Jeddah skyline in the background",
    heroImageCredit: "Representative Image",
  },
  {
    slug: "saudi-gp-general-admission-mxgg2umh",
    heroImageUrl: `${R2_BASE}/experiences/hero/saudi-gp-general-admission.jpg`,
    heroImageAlt: "Fireworks over the F1 fan zone entrance at a Saudi Arabian Grand Prix race weekend at night",
    heroImageCredit: "Representative Image",
  },
  {
    slug: "saudi-gp-premium-hospitality-mxgg5tby",
    heroImageUrl: `${R2_BASE}/experiences/hero/saudi-gp-premium-hospitality.jpg`,
    heroImageAlt: "Interior of a premium hospitality lounge with guests seated at trackside tables",
    heroImageCredit: "Representative Image",
  },
  {
    slug: "saudi-gp-paddock-club-mxgg46sr",
    heroImageUrl: `${R2_BASE}/sporting-events/hero/brazilian-grand-prix-paddock-club.jpg`,
    heroImageAlt: "F1 Paddock Club hospitality suite interior, reused representative image from the Brazilian GP Paddock Club experience",
    heroImageCredit: "Jason Puddephatt, CC BY 4.0",
  },
];

for (const u of UPDATES) {
  const [result] = await db
    .update(experiences)
    .set({
      heroImageUrl: u.heroImageUrl,
      heroImageAlt: u.heroImageAlt,
      heroImageCredit: u.heroImageCredit,
    })
    .where(eq(experiences.slug, u.slug))
    .returning({ title: experiences.title, slug: experiences.slug });

  console.log(result ? `✓ ${result.title}` : `✗ No match for slug ${u.slug}`);
}

await client.end();
