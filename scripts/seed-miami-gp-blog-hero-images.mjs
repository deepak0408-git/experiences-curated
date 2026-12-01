// Miami GP 2027 blog articles — hero images, 1 Dec 2026.
// 3 of 4 are founder-supplied local assets (Images/Temp/) — no credit per
// the standing rule for user-supplied images. 1 is a verified Wikimedia
// Commons CC BY-SA 4.0 photo, downloaded locally before R2 upload per the
// standing image-pipeline rule.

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

async function uploadLocal(localPath, r2Key) {
  const file = readFileSync(localPath);
  await r2.send(new PutObjectCommand({
    Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
    Key: r2Key,
    Body: file,
    ContentType: "image/jpeg",
  }));
  return `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${r2Key}`;
}

async function setHero(slug, localPath, r2Key, alt, credit) {
  const url = await uploadLocal(localPath, r2Key);
  const rows = await db.update(blogArticles)
    .set({ heroImageUrl: url, heroImageAlt: alt, heroImageCredit: credit ?? null })
    .where(eq(blogArticles.slug, slug))
    .returning({ slug: blogArticles.slug });
  if (rows.length === 0) console.error(`✗ No blog article found with slug "${slug}"`);
  else console.log(`✓ ${slug} -> ${url}`);
}

await setHero(
  "miami-gp-fake-marina-most-talked-about-feature",
  "Images/Temp/Fake Marina.jpg",
  "blog/hero/miami-gp-fake-marina.jpg",
  "Aerial view of the Miami Grand Prix's marina — real yachts docked on vinyl \"water\" inside the circuit, with F1 cars racing past on track",
  null
);

await setHero(
  "miami-gp-circuit-built-inside-nfl-stadium",
  "Images/Temp/Miami GP - Miami International Aerodrome Representative Image.jpg",
  "blog/hero/miami-gp-circuit-stadium-aerial.jpg",
  "Aerial view of the Miami International Autodrome circuit wrapped around Hard Rock Stadium, with the Miami skyline in the background",
  null
);

await setHero(
  "miami-gp-3-786-seconds-decided-first-grand-prix",
  "Images/Temp/Miami GP - First Timer Representative Image.jpg",
  "blog/hero/miami-gp-race-action.jpg",
  "F1 cars racing through a corner at the Miami Grand Prix, grandstands and palm trees lining the track",
  null
);

await setHero(
  "miami-gardens-fought-grand-prix-in-court",
  "Images/Miami GP - Hard Rock Stadium Exterior AJ Lipp CC BY-SA 4.0.jpg",
  "blog/hero/miami-gp-hard-rock-stadium-exterior.jpg",
  "Exterior view of Hard Rock Stadium in Miami Gardens, Florida",
  "A.J. Lipp, CC BY-SA 4.0"
);

await client.end();
