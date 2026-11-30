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

async function setHeroByTitle(title, heroImageUrl, heroImageAlt, heroImageCredit) {
  const rows = await db.update(experiences)
    .set({ heroImageUrl, heroImageAlt, heroImageCredit: heroImageCredit ?? null })
    .where(and(eq(experiences.title, title), eq(experiences.sportingEventId, EVENT_ID)))
    .returning({ id: experiences.id, slug: experiences.slug });

  if (rows.length === 0) {
    console.error(`✗ No experience found with title "${title}" for Miami GP event`);
  } else {
    console.log(`✓ ${title} → ${heroImageUrl} (${rows[0].slug})`);
  }
}

// #1 Miami International Airport to the Circuit
{
  const url = await uploadLocal("Images/Miami GP - Airport Car Arrival Harrison Keely CC BY 4.0.jpg", "experiences/hero/miami-gp-airport-to-circuit.jpg");
  await setHeroByTitle("Miami International Airport to the Circuit", url, "Rideshare pickup at a Miami-area airport", "Harrison Keely, CC BY 4.0");
}

// #2 Getting to Hard Rock Stadium — The Real Routes
{
  const url = await uploadLocal("Images/Miami GP - Shuttle Bus Arrival Ed Webster CC BY 2.0.jpg", "experiences/hero/miami-gp-getting-there.jpg");
  await setHeroByTitle("Getting to Hard Rock Stadium — The Real Routes", url, "Shuttle bus arrival near a stadium", "Ed Webster, CC BY 2.0");
}

// #3 Start/Finish Grandstand — Lights Out at Miami
{
  const url = await uploadLocal("Images/Miami GP - Start Finish Grandstand Bassfish22 CC BY 4.0.jpg", "experiences/hero/miami-gp-start-finish-grandstand.jpg");
  await setHeroByTitle("Start/Finish Grandstand — Lights Out at Miami", url, "Start/finish straight grandstand at Miami International Autodrome", "Bassfish22, CC BY 4.0");
}

// #4 Brickell & Downtown — The Quieter Base
{
  const url = await uploadLocal("Images/Miami GP - Brickbell Christensen.png", "experiences/hero/miami-gp-brickell-stay.jpg");
  await setHeroByTitle("Brickell & Downtown — The Quieter Base", url, "Brickell skyline, Miami", "Christensen");
}

// #5 Key Biscayne — The Oceanfront Escape
{
  const url = await uploadLocal("Images/Miami GP - Key Biscayne Map Ken Bosma CC BY 2.0.png", "experiences/hero/miami-gp-key-biscayne-stay.jpg");
  await setHeroByTitle("Key Biscayne — The Oceanfront Escape", url, "Key Biscayne, Miami", "Ken Bosma, CC BY 2.0");
}

// #6 South Beach — Race Week's Main Address
{
  const url = await uploadLocal("Images/Miami GP - South Beach Hotel Sharon Hahn Darlin CC BY 4.0.png", "experiences/hero/miami-gp-south-beach-stay.jpg");
  await setHeroByTitle("South Beach — Race Week's Main Address", url, "South Beach hotel, Miami", "Sharon Hahn Darlin, CC BY 4.0");
}

// #7 South Beach & Ocean Drive — Art Deco by Day
{
  const url = await uploadLocal("Images/Miami GP - South Miami Beach Indranil Chakraborty Flickr License.png", "experiences/hero/miami-gp-ocean-drive-art-deco.jpg");
  await setHeroByTitle("South Beach & Ocean Drive — Art Deco by Day", url, "South Miami Beach, Ocean Drive", "Indranil Chakraborty, Flickr Licence");
}

// #8 Little Havana's Calle Ocho — Cuban Coffee & Cigars
{
  const url = await uploadLocal("Images/Miami GP - Calle Ocho Little Havana Phillip Pessar CC BY 2.0.png", "experiences/hero/miami-gp-little-havana-calle-ocho.jpg");
  await setHeroByTitle("Little Havana's Calle Ocho — Cuban Coffee & Cigars", url, "Calle Ocho, Little Havana", "Phillip Pessar, CC BY 2.0");
}

// #9 Little Havana — Beyond Calle Ocho
{
  const url = await uploadLocal("Images/Miami GP - Little Havana Sharon Hahn Darlin CC BY 3.0.png", "experiences/hero/miami-gp-little-havana-beyond-calle-ocho.jpg");
  await setHeroByTitle("Little Havana — Beyond Calle Ocho", url, "Little Havana, Miami", "Sharon Hahn Darlin, CC BY 3.0");
}

// #10 Joe's Stone Crab — Miami's Seafood Institution
{
  const url = await uploadLocal("Images/Miami GP - Joe's Stone Crab Cullen328 CC BY 3.0.jpg", "experiences/hero/miami-gp-joes-stone-crab.jpg");
  await setHeroByTitle("Joe's Stone Crab — Miami's Seafood Institution", url, "Joe's Stone Crab, Miami Beach", "Cullen328, CC BY 3.0");
}

// #11 Everglades National Park — One Hour Out
{
  const url = await uploadLocal("Images/Miami GP - Everglades Daniel Kraft CC BY 3.0.jpg", "experiences/hero/miami-gp-everglades.jpg");
  await setHeroByTitle("Everglades National Park — One Hour Out", url, "Everglades National Park", "Daniel Kraft, CC BY 3.0");
}

// #12 Wynwood Walls & the Arts District
{
  const url = await uploadLocal("Images/Miami GP - Wynwood Walls Dan Lundberg Flickr License.jpg", "experiences/hero/miami-gp-wynwood-walls.jpg");
  await setHeroByTitle("Wynwood Walls & the Arts District", url, "Wynwood Walls street art, Miami", "Dan Lundberg, Flickr Licence");
}

console.log("\nAll Miami GP hero image updates complete.");
await client.end();
