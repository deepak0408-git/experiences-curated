import { config } from "dotenv";
config({ path: ".env.local" });
import fs from "node:fs";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

// Uploads the founder-supplied Jeddah Corniche Circuit map
// (Images/Saudi - Corniche_Circuit_F1 Map.png) to R2 for the hub-and-spoke
// pack's Map spoke, matching Bahrain GP/Miami GP's ZoomableImage pattern.
// White-background line art with numbered turns (1-27) and all named
// grandstands/hospitality zones already labeled directly on the map: Main
// Grandstand A/B, Central Grandstand A/B/C/D, Premium Hospitality, Paddock
// Club.

const LOCAL_PATH = "C:/Users/HP/.claude/projects/ExperienceCurator/Images/Saudi - Corniche_Circuit_F1 Map.png";
const R2_KEY = "sporting-events/hero/saudi-arabian-grand-prix-circuit-map.png";

const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.CLOUDFLARE_R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY,
  },
});

const file = fs.readFileSync(LOCAL_PATH);
await r2.send(
  new PutObjectCommand({
    Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
    Key: R2_KEY,
    Body: file,
    ContentType: "image/png",
  })
);

const publicUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${R2_KEY}`;
console.log("✓ Uploaded:", publicUrl);
