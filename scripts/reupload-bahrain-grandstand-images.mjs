import { config } from "dotenv";
config({ path: ".env.local" });
import { readFileSync } from "fs";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

// Re-uploads the 5 Bahrain grandstand hero images after the founder cropped
// the local files in Images/ (1 Dec 2026). Same deterministic R2 keys as
// the original seed scripts — no DB change needed, since hero_image_url is
// already stored and unaffected by the underlying file content changing.

const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.CLOUDFLARE_R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY,
  },
});

const IMAGES = [
  { local: "Images/Bahrain - Main Grandstand Representative Image.jpg", key: "experiences/hero/Bahrain-Main-Grandstand.jpg" },
  { local: "Images/Bahrain - Turn One Grandstand Representative Image.jpg", key: "experiences/hero/Bahrain-Turn-One-Grandstand.jpg" },
  { local: "Images/Bahrain - University Grandstand Representative Image.jpg", key: "experiences/hero/Bahrain-University-Grandstand.jpg" },
  { local: "Images/Bahrain - Beyon Grandstand Representative Image.jpg", key: "experiences/hero/Bahrain-Beyon-Grandstand.jpg" },
  { local: "Images/Bahrain - Victory Grandstand Representative Image.jpg", key: "experiences/hero/Bahrain-Victory-Grandstand.jpg" },
];

for (const img of IMAGES) {
  const file = readFileSync(img.local);
  await r2.send(new PutObjectCommand({
    Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
    Key: img.key,
    Body: file,
    ContentType: "image/jpeg",
  }));
  console.log(`✓ Re-uploaded: ${img.key}`);
}
