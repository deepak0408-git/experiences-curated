// Miami GP 2027 South Beach & Ocean Drive — replace hero image with
// founder-supplied representative image, per founder request 28 Nov 2026.

import { config } from "dotenv";
config({ path: ".env.local" });
import { readFileSync } from "fs";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { experiences } from "../schema/database.ts";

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

const file = readFileSync("Images/Miami GP - Ocean Drive Representative.jpg");
const r2Key = "experiences/hero/miami-gp-ocean-drive-art-deco.jpg";

await r2.send(new PutObjectCommand({
  Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
  Key: r2Key,
  Body: file,
  ContentType: "image/jpeg",
}));

const heroImageUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${r2Key}`;

const rows = await db.update(experiences)
  .set({
    heroImageUrl,
    heroImageAlt: "Ocean Drive, South Beach, Miami",
    heroImageCredit: "Representative Image",
  })
  .where(eq(experiences.slug, "miami-gp-ocean-drive-art-deco-mvcm73dy"))
  .returning({ id: experiences.id, slug: experiences.slug });

if (rows.length === 0) {
  console.error("No experience found with that slug");
} else {
  console.log("Updated hero image for", rows[0].slug, "->", heroImageUrl);
}

await client.end();
