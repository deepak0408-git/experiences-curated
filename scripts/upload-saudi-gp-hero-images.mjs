import { config } from "dotenv";
config({ path: ".env.local" });
import fs from "node:fs";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

// Uploads 5 founder-supplied hero images for Saudi Arabian GP 2027 experiences
// to R2 (Main Grandstand A/B, Central Grandstand, General Admission, Premium
// Hospitality). Paddock Club reuses the existing Brazilian GP Paddock Club
// image already on R2 — no upload needed for that one, per founder direction
// 9 Dec 2026. All 6 credited "Representative Image" per founder direction
// (founder-supplied, no specific third-party photographer/licence to cite).

const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.CLOUDFLARE_R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY,
  },
});

const UPLOADS = [
  { local: "Images/Saudi Arabia - Main Grandstand A.jpg", key: "experiences/hero/saudi-gp-main-grandstand-a.jpg" },
  { local: "Images/Saudi Arabia - Main Grandstand B.jpg", key: "experiences/hero/saudi-gp-main-grandstand-b.jpg" },
  { local: "Images/Saudi Arabia - Central Grandstand.jpg", key: "experiences/hero/saudi-gp-central-grandstand.jpg" },
  { local: "Images/Saudi Arabia - General Admission.jpg", key: "experiences/hero/saudi-gp-general-admission.jpg" },
  { local: "Images/Saudi Arabia - Premium Hospitality.jpg", key: "experiences/hero/saudi-gp-premium-hospitality.jpg" },
];

for (const { local, key } of UPLOADS) {
  const file = fs.readFileSync(local);
  await r2.send(new PutObjectCommand({
    Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
    Key: key,
    Body: file,
    ContentType: "image/jpeg",
  }));
  const publicUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${key}`;
  console.log("✓ Uploaded:", publicUrl);
}
