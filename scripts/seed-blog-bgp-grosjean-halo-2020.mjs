import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { blogArticles } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const slug = "67-gs-and-the-halo-grosjean-bahrain-crash";
const EVENT_ID = "07e23597-720b-41e1-b8ff-419e004307ee"; // Bahrain Grand Prix 2027

const bodyContent = `## The impact

On the opening lap of the 2020 Bahrain Grand Prix, Romain Grosjean's Haas made contact with Daniil Kvyat's car and was launched into the trackside barrier at Turn 3. The FIA's own post-incident investigation put hard numbers on what happened next: Grosjean's car hit the barrier at 192 kph, at an estimated yaw angle of 22 degrees from the direction of travel — meaning the car was already turning sideways at the moment of impact, not hitting square-on. The resulting peak force was equivalent to 67 Gs, among the most violent impacts ever recorded in the sport.

The car split into two pieces on impact. The barrier itself was torn apart, and the rear section of Grosjean's car ended up roughly 10 metres from where the front section came to rest, now engulfed in fire.

## What held

Two pieces of safety engineering are directly credited with Grosjean walking away. The first is the survival cell — the reinforced monocoque structure surrounding the cockpit — which stayed intact through an impact that tore the rest of the car apart. The second is the halo, the curved titanium structure above the cockpit introduced across F1 only three years earlier, in 2018, and still a genuinely controversial addition at the time it debuted. At Bahrain, the halo's structural integrity held through the barrier impact, and it's widely credited with protecting Grosjean's head and neck as the car was torn in two and set alight.

Grosjean's own fireproof race suit is credited separately with protecting him during the time he spent in the flames before escaping — accounts of exactly how long that was vary by source, with figures ranging from roughly 18 to 28 seconds. What isn't in dispute is that Bahrain's circuit marshals and medical crews reached him fast. Grosjean himself later thanked them directly for, in his words, keeping him alive.

## The outcome

X-rays afterward showed no broken bones. Grosjean suffered burns to his hands — serious, but survivable injuries from a crash that, on the numbers alone, looked like it shouldn't have been survivable at all. He didn't race again that season, but he returned to competitive racing the following year.

## Why this one crash changed how the sport talks about safety

The halo had faced real resistance when F1 introduced it in 2018 — critics argued it changed the visual identity of the cars and some questioned whether it was solving a problem that needed solving. Bahrain 2020 is the moment that argument effectively ended. A car torn in two by a 67G impact, with the cockpit structure and the halo both holding through it, is as direct a real-world vindication as safety engineering gets. It's one of the clearest examples in modern motorsport of a safety case being settled not by a design argument, but by what happened when the moment actually came — and it happened at this circuit, on this track, under conditions the sport's own engineers still study closely today.`;

const wordCount = bodyContent.split(/\s+/).length;
const readMinutes = Math.max(1, Math.round(wordCount / 225));

const [row] = await db
  .insert(blogArticles)
  .values({
    slug,
    title: "67 Gs and the Halo: How Grosjean Survived Bahrain's Worst Crash",
    sport: ["formula_one"],
    sportingEventId: EVENT_ID,
    contentCategory: "history",
    excerpt: "A 192kph impact, a car split in two, and a fireball — the FIA's own numbers on Romain Grosjean's 2020 Bahrain crash, and why the halo's survival is one of the clearest safety vindications in modern motorsport.",
    bodyContent,
    readMinutes,
    status: "in_review",
    heroImageUrl: null,
    heroImageAlt: null,
    heroImageCredit: null,
    editorialNote: "Sources: ESPN ('Five years on: how 2020 F1 Bahrain Grand Prix tech saved Romain Grosjean's life') for the FIA's own investigation figures (192 kph, 22-degree yaw, 67G peak force); Sky Sports (Martin Brundle, 'Grosjean's crash, escape and the miracles of Bahrain') for the survival-cell/halo account and the ~10m rear-section detail; NPR and Yahoo Sports crash-day coverage for the marshal-response and burns/X-ray outcome. Fire-duration estimates vary by source (18s vs 28s) — stated as a range rather than picked as settled fact. Researched 4 Dec 2026, part of a 4-article batch replacing the 2 retired Sepang-relocation articles on Bahrain GP 2027. Hero image pending — to be sourced/applied as a batch alongside the other 3, per founder instruction.",
    publishedAt: new Date("2026-12-04T09:00:00Z"),
  })
  .returning({ id: blogArticles.id, slug: blogArticles.slug, title: blogArticles.title, status: blogArticles.status });

console.log("✓ Blog article seeded");
console.log("  Title: ", row.title);
console.log("  ID:    ", row.id);
console.log("  Words: ", wordCount, "| Read:", readMinutes, "min");

await client.end();
