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

const ITEMS = [
  {
    slug: "duel-in-the-desert-hamilton-rosberg-2014-bahrain",
    localFile: "Images/Bahrain Blog - Rosberg Hamilton 2016.jpg",
    r2Key: "blog-articles/hero/duel-in-the-desert-hamilton-rosberg.jpg",
    alt: "Nico Rosberg and Lewis Hamilton as Mercedes team-mates, 2016 Malaysian Grand Prix",
    credit: "Morio, CC BY-SA 4.0",
    note: "Representative image — Mercedes team-mates Hamilton and Rosberg, 2016 Malaysian GP (Sepang), not the 2014 Bahrain race itself. Used as representative per founder decision, 4 Dec 2026 — no genuine CC-licensed photo of the actual 2014 Bahrain duel was sourced.",
  },
  {
    slug: "67-gs-and-the-halo-grosjean-bahrain-crash",
    localFile: "Images/Bahrain Blog - Grosjean Haas Remains.jpg",
    r2Key: "blog-articles/hero/grosjean-halo-bahrain-crash.jpg",
    alt: "The burned remains of Romain Grosjean's Haas VF-20 from the 2020 Bahrain Grand Prix crash, on display at the Formula 1 Exhibition, London",
    credit: "Hullian111, CC BY-SA 4.0",
    note: "Real artifact from the actual crash — the car's surviving wreckage, displayed in the Formula 1 Exhibition's \"Survival\" section.",
  },
  {
    slug: "round-one-reinvented-bahrain-2027-sprint-opener",
    r2Url: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/bahrain-grand-prix.jpg",
    alt: "Bahrain International Circuit at Sakhir",
    credit: null,
    note: "Reuses the Bahrain GP 2027 event pack's own hero image (sportingEvents.heroImageUrl) rather than a separate upload — founder confirmed this is the event pack's real hero image, 4 Dec 2026. No stored credit on the source row.",
  },
];

for (const item of ITEMS) {
  let heroImageUrl = item.r2Url;

  if (item.localFile) {
    const file = readFileSync(item.localFile);
    await r2.send(new PutObjectCommand({
      Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
      Key: item.r2Key,
      Body: file,
      ContentType: "image/jpeg",
    }));
    heroImageUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${item.r2Key}`;
    console.log("✓ Uploaded:", item.r2Key);
  }

  const [existing] = await db
    .select({ editorialNote: blogArticles.editorialNote })
    .from(blogArticles)
    .where(eq(blogArticles.slug, item.slug));

  const [row] = await db
    .update(blogArticles)
    .set({
      heroImageUrl,
      heroImageAlt: item.alt,
      heroImageCredit: item.credit,
      editorialNote: `${existing.editorialNote} Hero image: ${item.note}`,
    })
    .where(eq(blogArticles.slug, item.slug))
    .returning({ title: blogArticles.title, heroImageUrl: blogArticles.heroImageUrl });

  console.log("✓ Updated:", row.title, "→", row.heroImageUrl);
}

await client.end();
