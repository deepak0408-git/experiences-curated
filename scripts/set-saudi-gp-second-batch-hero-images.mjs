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
    slug: "saudi-gp-first-timers-guide-mxlicwy2",
    heroImageUrl: `${R2_BASE}/experiences/hero/saudi-gp-first-timers-guide.png`,
    heroImageAlt: "Aerial satellite view of Jeddah Corniche Circuit",
    heroImageCredit: "GéoFr11, CC0 Public Domain",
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
