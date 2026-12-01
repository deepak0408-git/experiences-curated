import { config } from "dotenv";
config({ path: ".env.local" });
import fs from "node:fs";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

// Uploads the founder-supplied Bahrain International Circuit map
// (Images/Bahrain_International_Circuit_F1 Map.png) to R2 for the Ticket
// Intelligence app's circuit map display (ticket-intelligence-researcher
// skill §5). White-background line art with all 5 seeded grandstands
// (Main, Turn 1, University, Beyon, Victory) already labeled directly on
// the map — confirms the seat table's corner/location sourcing. No
// MapSpoke.tsx exists for this event yet (hub-and-spoke spokes are
// deliberately deferred — see project_portuguese_gp... no, this is
// Bahrain's own hub_and_spoke directory, just unbuilt for the Bahrain
// venue), same situation as the Austrian GP Ticket Intelligence build.

const LOCAL_PATH = "C:/Users/HP/.claude/projects/ExperienceCurator/Images/Bahrain_International_Circuit_F1 Map.png";
const R2_KEY = "sporting-events/hero/bahrain-grand-prix-circuit-map.png";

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
