import { config } from "dotenv";
config({ path: ".env.local" });

import { readFileSync } from "fs";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { blogArticles } from "../schema/database.ts";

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

// Hero images chosen directly by the founder, 15 Dec 2026, from Images/ (not
// picked unilaterally). Three are founder-supplied local files credited
// "Representative Image" per explicit founder instruction (matches the
// credit style already used across this event's seeded experiences).
// The Hamilton/Verstappen article uses a real, licensed Wikimedia Commons
// photo (not Jeddah-specific — no free-licensed Jeddah race photo exists —
// but directly on-topic for the rivalry itself) sourced and downloaded
// locally first per the hard image-upload gate.
const items = [
  {
    slug: "built-in-eight-months-f1-fastest-street-circuit",
    localFile: "Images/Saudi Arabia - Corniche Circuit.jpg",
    r2Key: "blog-articles/hero/saudi-gp-corniche-circuit.jpg",
    alt: "Jeddah Corniche Circuit",
    credit: "Representative Image",
  },
  {
    slug: "level-on-points-hamilton-verstappen-saudi-arabian-gp-2021",
    localFile: "Images/Saudi Arabia - Verstappen Hamilton 2017 (Morio, Wikimedia).jpg",
    r2Key: "blog-articles/hero/verstappen-hamilton-overtake.jpg",
    alt: "Max Verstappen overtaking Lewis Hamilton",
    credit: "Morio, CC BY-SA 4.0",
  },
  {
    slug: "grand-prix-that-almost-didnt-happen-2022-jeddah-attack",
    localFile: "Images/Saudi Arabia - Attack.jpg",
    r2Key: "blog-articles/hero/saudi-gp-attack.jpg",
    alt: "Jeddah at night during the 2022 Saudi Arabian Grand Prix weekend",
    credit: "Representative Image",
  },
  {
    slug: "youll-need-balls-for-it-jeddah-scariest-track",
    localFile: "Images/Saudi Arabia - Central Grandstand.jpg",
    r2Key: "blog-articles/hero/saudi-gp-central-grandstand-blog.jpg",
    alt: "Jeddah Corniche Circuit's high-speed central sequence",
    credit: "Representative Image",
  },
];

for (const item of items) {
  const file = readFileSync(item.localFile);
  await r2.send(
    new PutObjectCommand({
      Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
      Key: item.r2Key,
      Body: file,
      ContentType: "image/jpeg",
    })
  );
  const heroImageUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${item.r2Key}`;

  const [existing] = await db
    .select({ editorialNote: blogArticles.editorialNote })
    .from(blogArticles)
    .where(eq(blogArticles.slug, item.slug));

  const [row] = await db
    .update(blogArticles)
    .set({
      heroImageUrl,
      heroImageAlt: item.alt,
      heroImageCredit: item.credit,
      editorialNote: `${existing.editorialNote} Hero image chosen by founder, 15 Dec 2026, credit: ${item.credit}.`,
    })
    .where(eq(blogArticles.slug, item.slug))
    .returning({ title: blogArticles.title, heroImageUrl: blogArticles.heroImageUrl });

  console.log("Set hero image:", row.title, "->", row.heroImageUrl);
}

await client.end();
