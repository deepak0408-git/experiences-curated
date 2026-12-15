import { config } from "dotenv";
config({ path: ".env.local" });
import fs from "node:fs";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

// Uploads the founder-supplied Jeddah Corniche Circuit map
// (Images/Saudi - Corniche_Circuit_F1 Map.png) to R2 for the Ticket
// Intelligence app's circuit map display (ticket-intelligence-researcher
// skill §5). No MapSpoke.tsx/event-pack content exists yet for this event
// (no hub-and-spoke spokes built as of 9 Dec 2026), so this is uploaded
// directly rather than reused from an existing spoke — same situation as
// the Austrian GP / Bahrain GP Ticket Intelligence builds.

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
