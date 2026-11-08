import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { and, eq } from "drizzle-orm";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { experiences } from "../schema/database.ts";

const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";

const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.CLOUDFLARE_R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY,
  },
});

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

async function uploadRemote(url, r2Key) {
  const res = await fetch(url);
  const buf = Buffer.from(await res.arrayBuffer());
  await r2.send(new PutObjectCommand({
    Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
    Key: r2Key,
    Body: buf,
    ContentType: "image/jpeg",
  }));
  return `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${r2Key}`;
}

async function setHeroByTitle(title, heroImageUrl, heroImageAlt, heroImageCredit) {
  const rows = await db.update(experiences)
    .set({ heroImageUrl, heroImageAlt, heroImageCredit: heroImageCredit ?? null })
    .where(and(eq(experiences.title, title), eq(experiences.sportingEventId, EVENT_ID)))
    .returning({ id: experiences.id, slug: experiences.slug });

  if (rows.length === 0) {
    console.error(`✗ No experience found with title "${title}" for Miami GP event`);
  } else {
    console.log(`✓ ${title} → ${heroImageUrl} (${rows[0].slug})`);
  }
}

// Miami GP Weather — Option A: Miami summer thunderstorm rolling in from the Everglades
{
  const url = await uploadRemote(
    "https://upload.wikimedia.org/wikipedia/commons/b/b0/Miamisummershower.png",
    "experiences/hero/miami-gp-weather.jpg"
  );
  await setHeroByTitle(
    "Miami GP Weather — What Race Weekend Really Feels Like",
    url,
    "Typical summer afternoon thunderstorm rolling in from the Everglades, Miami",
    "Marc Averette, CC BY 3.0"
  );
}

// Race-Week Concerts & Afterparties — Option A: Swedish House Mafia on Platform, ULTRA Miami 2018
{
  const url = await uploadRemote(
    "https://upload.wikimedia.org/wikipedia/commons/c/c6/Swedish_House_Mafia_on_Platform_During_ULTRA_Miami_2018.jpg",
    "experiences/hero/miami-gp-concerts-afterparties.jpg"
  );
  await setHeroByTitle(
    "Race-Week Concerts & Afterparties",
    url,
    "Swedish House Mafia performing during Ultra Music Festival, Miami",
    "Adam Weissman, CC BY-SA 4.0"
  );
}

console.log("\nMiami GP hero image batch 2 complete.");
await client.end();
