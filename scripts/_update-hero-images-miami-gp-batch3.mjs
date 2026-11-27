import { config } from "dotenv";
config({ path: ".env.local" });

import { readFileSync } from "fs";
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

async function setHeroByTitle(title, heroImageUrl, heroImageAlt) {
  const rows = await db.update(experiences)
    .set({ heroImageUrl, heroImageAlt, heroImageCredit: "Representative Image" })
    .where(and(eq(experiences.title, title), eq(experiences.sportingEventId, EVENT_ID)))
    .returning({ id: experiences.id, slug: experiences.slug });

  if (rows.length === 0) {
    console.error(`✗ No experience found with title "${title}" for Miami GP event`);
  } else {
    console.log(`✓ ${title} → ${heroImageUrl} (${rows[0].slug})`);
  }
}

// Miami International Autodrome — Inside the Circuit
{
  const url = await uploadLocal("Images/Miami GP - Miami International Aerodrome Representative Image.jpg", "experiences/hero/miami-gp-autodrome-circuit.jpg");
  await setHeroByTitle("Miami International Autodrome — Inside the Circuit", url, "Aerial view of the Miami International Autodrome circuit around Hard Rock Stadium");
}

// South Beach Grandstand — Trackside on the Water
{
  const url = await uploadLocal("Images/Miami GP - South Beach Grandstand Representative Image.jpg", "experiences/hero/miami-gp-south-beach-grandstand.jpg");
  await setHeroByTitle("South Beach Grandstand — Trackside on the Water", url, "Grandstand crowd watching trackside action at the Miami Grand Prix");
}

// Campus Pass — Miami's General Admission
{
  const url = await uploadLocal("Images/Miami GP - Campus Pass Representative Image.jpg", "experiences/hero/miami-gp-campus-pass.jpg");
  await setHeroByTitle("Campus Pass — Miami's General Admission", url, "General admission crowd on a trackside hillside during race weekend");
}

// The Grandstand Pass — One Ticket, Three Views
{
  const url = await uploadLocal("Images/Miami GP - The Grandstand Pass Representative Image.jpg", "experiences/hero/miami-gp-grandstand-pass.jpg");
  await setHeroByTitle("The Grandstand Pass — One Ticket, Three Views", url, "Start/Finish grandstand with palm trees at the Miami International Autodrome");
}

// Turn 1 North Grandstand — First-Corner Chaos
{
  const url = await uploadLocal("Images/Miami GP - Turn 1 North Grandstand Representative Image.jpg", "experiences/hero/miami-gp-turn1-grandstand.jpg");
  await setHeroByTitle("Turn 1 North Grandstand — First-Corner Chaos", url, "Turn 1 North Grandstand overlooking the opening corner of the Miami circuit");
}

// Turn 18 Grandstand — The Last Big Pass
{
  const url = await uploadLocal("Images/Miami GP - Turn 18 Grandstand Representative Image.jpg", "experiences/hero/miami-gp-turn18-grandstand.jpg");
  await setHeroByTitle("Turn 18 Grandstand — The Last Big Pass", url, "Grandstand overlooking the final-corner section of the Miami circuit");
}

// Carbone Beach & Race-Week Dining
{
  const url = await uploadLocal("Images/Miami GP - Carbone Beach & Race-Week Dining Representative Image.jpg", "experiences/hero/miami-gp-carbone-beach-dining.jpg");
  await setHeroByTitle("Carbone Beach & Race-Week Dining", url, "Plated Italian-American dish with wine on a beachfront dining table at sunset");
}

// Miami GP Fan Fest — Lummus Park Beachfront Festival
{
  const url = await uploadLocal("Images/Miami GP - Lummus Park Beachfront Festival Representative Image.jpg", "experiences/hero/miami-gp-fan-fest.jpg");
  await setHeroByTitle("Miami GP Fan Fest — Lummus Park Beachfront Festival", url, "Crowd gathered under palm trees at a beachfront race-week fan festival");
}

// First-Timer's Guide to the Miami Grand Prix
{
  const url = await uploadLocal("Images/Miami GP - First Timer Representative Image.jpg", "experiences/hero/miami-gp-first-timer-guide.jpg");
  await setHeroByTitle("First-Timer's Guide to the Miami Grand Prix", url, "Cars racing through a sunlit corner of the Miami International Autodrome");
}

console.log("\nMiami GP hero image batch 3 complete.");
await client.end();
