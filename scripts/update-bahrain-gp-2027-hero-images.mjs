// Batch hero-image upload + DB update for the 16 Bahrain GP 2027 experiences
// seeded 2 Dec 2026. Founder chose from a 48-option artifact (3 per
// experience) — this script applies those explicit choices, 2 Dec/3 Dec 2026.
// #1 (Hospitality, Paddock/Champions Club) already has its hero (Brazilian GP
// reuse) and is not touched here.
import { config } from "dotenv";
config({ path: ".env.local" });

import { readFileSync } from "fs";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { experiences } from "../schema/database.ts";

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

async function upload(localFile, r2Key) {
  const file = readFileSync(`Images/${localFile}`);
  await r2.send(new PutObjectCommand({
    Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
    Key: r2Key,
    Body: file,
    ContentType: "image/jpeg",
  }));
  return `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${r2Key}`;
}

// Each entry: experience slug (exact, with Date.now() suffix), local file in
// Images/, R2 key, and the credit line to write to heroImageCredit.
const ITEMS = [
  {
    label: "#2 Sakhir Tower & Oasis Suites",
    slug: "sakhir-tower-oasis-suites-mx6dw19b",
    localFile: "Bahrain - Sakhir Tower Representative Image.jpg",
    r2Key: "experiences/hero/bahrain-sakhir-tower-oasis-suites.jpg",
    credit: "Representative Image",
  },
  {
    label: "#3 Fan Village & Post-Race Concerts",
    slug: "fan-village-post-race-concerts-bahrain-gp-mx6dxbfs",
    localFile: "Bahrain - Fan Village Post-Race Concerts.jpg",
    r2Key: "experiences/hero/bahrain-fan-village-post-race-concerts.jpg",
    credit: "Danny Howe (Unsplash Licence)",
  },
  {
    label: "#4 Weather Guide",
    slug: "weather-guide-march-sakhir-bahrain-gp-mx6dyngj",
    localFile: "Bahrain - Weather Guide Desert Sunset.jpg",
    r2Key: "experiences/hero/bahrain-weather-guide.jpg",
    credit: "Javierblas, CC BY-SA 3.0",
  },
  {
    label: "#5 Bahrain International Circuit — Overview",
    slug: "bahrain-international-circuit-overview-mx6e117a",
    localFile: "Bahrain - Bahrain_International_Circuit credit Derek Morrison CC BY 2.0.jpg",
    r2Key: "experiences/hero/bahrain-international-circuit-overview.jpg",
    credit: "Derek Morrison, CC BY 2.0",
  },
  {
    label: "#6 Getting to Sakhir",
    slug: "getting-to-sakhir-bahrain-gp-mx6e2b9n",
    localFile: "Bahrain - Getting to Sakhir Shuttle Bus.jpg",
    r2Key: "experiences/hero/bahrain-getting-to-sakhir.jpg",
    credit: "Pi.1415926535, CC BY-SA 3.0",
  },
  {
    label: "#7 Staying at the Circuit Resorts",
    slug: "staying-at-circuit-resorts-bahrain-gp-mx6e4wo1",
    localFile: "Bahrain - Raffles Al Areen Palace Representative Image.jpg",
    r2Key: "experiences/hero/bahrain-circuit-resorts.jpg",
    credit: "Representative Image",
  },
  {
    label: "#8 Staying in Manama — City Base",
    slug: "staying-in-manama-city-base-bahrain-gp-mx6e74zh",
    localFile: "Bahrain - Manama credit Zairon CC BY 4.0.jpg",
    r2Key: "experiences/hero/bahrain-staying-in-manama.jpg",
    credit: "Zairon, CC BY 4.0",
  },
  {
    label: "#9 Budget Stay — ibis Seef Manama",
    slug: "budget-stay-ibis-seef-manama-bahrain-gp-mx6e8m89",
    localFile: "Bahrain - Budget Stay ibis Seef Manama.jpg",
    r2Key: "experiences/hero/bahrain-budget-stay-ibis-seef.jpg",
    credit: "Wes Hicks (Unsplash Licence)",
  },
  {
    label: "#10 Eating in Manama",
    slug: "eating-in-manama-gulf-cuisine-fine-dining-mx6eaad1",
    localFile: "Bahrain - Eating in Manama credit Contrapunctus-1 CC BY 1.0.jpg",
    r2Key: "experiences/hero/bahrain-eating-in-manama.jpg",
    credit: "Contrapunctus-1, CC BY 1.0",
  },
  {
    label: "#11 Block 338 — Nightlife District",
    slug: "block-338-nightlife-rooftop-dining-mx6ebv83",
    localFile: "Bahrain - Block 338 Rooftop Bar.jpg",
    r2Key: "experiences/hero/bahrain-block-338-nightlife.jpg",
    credit: "PattayaPatrol, CC BY-SA 4.0",
  },
  {
    label: "#12 Manama Souq & Bab Al Bahrain",
    slug: "manama-souq-bab-al-bahrain-day-trip-mx6edera",
    localFile: "Bahrain - Bab Al Bahrain Souq.jpg",
    r2Key: "experiences/hero/bahrain-manama-souq-bab-al-bahrain.jpg",
    credit: "Diego Delso, delso.photo, License CC BY-SA 4.0",
  },
  {
    label: "#13 Al Fateh Grand Mosque",
    slug: "al-fateh-grand-mosque-mx6eezlk",
    localFile: "Bahrain - AlFatehMosque credit XIDME CC BY 4.0.jpg",
    r2Key: "experiences/hero/bahrain-al-fateh-grand-mosque.jpg",
    credit: "XIDME, CC BY 4.0",
  },
  {
    label: "#14 Bahrain Fort — Qal'at al-Bahrain",
    slug: "bahrain-fort-qalat-al-bahrain-mx6egoye",
    localFile: "Bahrain - Bahrain Fort credit Diego Delso.jpg",
    r2Key: "experiences/hero/bahrain-fort-qalat-al-bahrain.jpg",
    credit: "Diego Delso, delso.photo, License CC BY-SA",
  },
  {
    label: "#15 The Tree of Life",
    slug: "tree-of-life-bahrain-mx6ei3oq",
    localFile: "Bahrain - Tree of Life.jpg",
    r2Key: "experiences/hero/bahrain-tree-of-life.jpg",
    credit: "Yousif I Alawadhi, CC BY-SA 3.0",
  },
  {
    label: "#16 First Timer's Guide to the Bahrain GP",
    slug: "first-timers-guide-bahrain-gp-mx6ejows",
    localFile: "Bahrain - First Timer Guide Circuit.jpg",
    r2Key: "experiences/hero/bahrain-first-timers-guide.jpg",
    credit: "United Autosports / JEP, CC BY-SA 2.0",
  },
];

for (const item of ITEMS) {
  try {
    const url = await upload(item.localFile, item.r2Key);

    const result = await db
      .update(experiences)
      .set({ heroImageUrl: url, heroImageCredit: item.credit, updatedAt: new Date() })
      .where(eq(experiences.slug, item.slug))
      .returning({ id: experiences.id, title: experiences.title });

    if (result.length === 0) {
      console.log(`✗ ${item.label} — NO ROW MATCHED slug ${item.slug}`);
    } else {
      console.log(`✓ ${item.label} → ${url}`);
    }
  } catch (e) {
    console.error(`✗ ${item.label} — ERROR:`, e.message);
  }
}

await client.end();
