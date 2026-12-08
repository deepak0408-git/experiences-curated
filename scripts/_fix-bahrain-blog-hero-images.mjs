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

// Fixes a mix-up from the previous hero-image pass (4 Dec 2026): the event
// pack's own hero image and the real 2014 Bahrain GP photo were assigned
// to the wrong articles. Correct assignment, per founder's explicit
// 3rd-time correction:
// - "Round One, Reinvented" (2027 Sprint opener) gets the real 2014 Bahrain
//   GP photo (Habeed Hameed, CC BY-SA 2.0) — not the event pack hero image.
// - "The Desert Gamble" (2004 origin story) gets the Bahrain GP event
//   pack's own hero image.

const [sprintArticle] = await db
  .select({ editorialNote: blogArticles.editorialNote })
  .from(blogArticles)
  .where(eq(blogArticles.slug, "round-one-reinvented-bahrain-2027-sprint-opener"));

const file = readFileSync("Images/Bahrain Blog - 2014 Bahrain GP.jpg");
const r2Key = "blog-articles/hero/2014-bahrain-gp-race.jpg";
await r2.send(new PutObjectCommand({
  Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
  Key: r2Key,
  Body: file,
  ContentType: "image/jpeg",
}));
const sprintHeroUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${r2Key}`;

const [row1] = await db
  .update(blogArticles)
  .set({
    heroImageUrl: sprintHeroUrl,
    heroImageAlt: "The 2014 Formula 1 Gulf Air Bahrain Grand Prix",
    heroImageCredit: "Habeed Hameed, CC BY-SA 2.0",
    editorialNote: `${sprintArticle.editorialNote.split(" Hero image:")[0]} Hero image: Real photo from the 2014 Bahrain Grand Prix weekend (6 Apr 2014, per EXIF), sourced from Flickr via Wikimedia Commons, CC BY-SA 2.0, credit Habeed Hameed. Corrected 4 Dec 2026 after an initial mix-up assigned this slot the event pack's own hero image instead.`,
  })
  .where(eq(blogArticles.slug, "round-one-reinvented-bahrain-2027-sprint-opener"))
  .returning({ title: blogArticles.title, heroImageUrl: blogArticles.heroImageUrl });
console.log("✓ Fixed:", row1.title, "→", row1.heroImageUrl);

const [gambleArticle] = await db
  .select({ editorialNote: blogArticles.editorialNote })
  .from(blogArticles)
  .where(eq(blogArticles.slug, "the-desert-gamble-how-bahrain-proved-f1-could-leave-europe"));

const [row2] = await db
  .update(blogArticles)
  .set({
    heroImageUrl: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/bahrain-grand-prix.jpg",
    heroImageAlt: "Bahrain International Circuit at Sakhir",
    heroImageCredit: null,
    editorialNote: `${gambleArticle.editorialNote} Hero image: Reuses the Bahrain GP 2027 event pack's own hero image (sportingEvents.heroImageUrl), per founder instruction, 4 Dec 2026. No stored credit on the source row.`,
  })
  .where(eq(blogArticles.slug, "the-desert-gamble-how-bahrain-proved-f1-could-leave-europe"))
  .returning({ title: blogArticles.title, heroImageUrl: blogArticles.heroImageUrl });
console.log("✓ Fixed:", row2.title, "→", row2.heroImageUrl);

await client.end();
