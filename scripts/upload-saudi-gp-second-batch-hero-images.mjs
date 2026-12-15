import { config } from "dotenv";
config({ path: ".env.local" });
import fs from "node:fs";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

// Uploads 2 hero images for Saudi Arabian GP 2027's second batch of
// experiences: Fan Village & Post-Race Concerts (founder-supplied
// representative image) and the Weather Guide (Wikimedia Commons, Desert
// near Qasr Al-Sarab, by Diego Delso, CC BY-SA 4.0 — not Jeddah-specific,
// used as a representative UAE/Gulf-region desert landscape per founder
// direction 13 Dec 2026).

const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.CLOUDFLARE_R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY,
  },
});

const UPLOADS = [
  { local: "Images/Saudi Arabia - First Timers Guide (Circuit from above, Wikimedia).png", key: "experiences/hero/saudi-gp-first-timers-guide.png" },
];

for (const { local, key } of UPLOADS) {
  const file = fs.readFileSync(local);
  const contentType = key.endsWith(".png") ? "image/png" : "image/jpeg";
  await r2.send(new PutObjectCommand({
    Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
    Key: key,
    Body: file,
    ContentType: contentType,
  }));
  const publicUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${key}`;
  console.log("✓ Uploaded:", publicUrl);
}
