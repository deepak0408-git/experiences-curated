import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { blogArticles } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const slug = "the-desert-gamble-how-bahrain-proved-f1-could-leave-europe";
const EVENT_ID = "07e23597-720b-41e1-b8ff-419e004307ee"; // Bahrain Grand Prix 2027

const bodyContent = `## Before it was a template, it was a gamble

On 4 April 2004, the Bahrain Grand Prix became the first Formula 1 race ever held in the Middle East. It's easy to look at that fact now, two decades and several Gulf circuits later, and assume it was an obvious, low-risk move. At the time, it wasn't. Real doubt surrounded whether the race should happen at all.

The concern that dominated planning wasn't politics or logistics in the usual sense — it was sand. Organizers worried that a circuit built from scratch in open desert would have sand blown onto the racing surface, disrupting grip and potentially making the track genuinely unsafe at Formula 1 speeds. There were also serious concerns the track itself wouldn't be ready in time for the scheduled date. At one point, organizers attempted to have the event cancelled outright.

## Ecclestone said no

Formula 1's commercial head at the time, Bernie Ecclestone, refused the request to cancel. The race went ahead as scheduled. Michael Schumacher and Ferrari dominated the inaugural weekend — a result that, on paper, looks like any other early-2000s Ferrari win, but underneath it was a genuine engineering and organizational experiment that could have gone badly wrong and didn't.

The sand problem never materialized into a race-disrupting issue. The circuit held up. Bahrain International Circuit opened as the region's first purpose-built Formula 1 venue, and the race it hosted ran clean.

## What Bahrain actually proved

A single successful race weekend doesn't sound like much on its own, but what Bahrain 2004 actually demonstrated was structural: that a serious, FIA-grade Grand Prix circuit could be built from nothing in open desert, hold up under real racing conditions, and deliver a genuine Formula 1 weekend without compromise. That wasn't guaranteed going in, and the organizers' own doubts beforehand are the clearest evidence of how real the risk was.

Once Bahrain had answered that question, the rest of the Gulf's Formula 1 expansion followed directly from it. Abu Dhabi's Yas Marina Circuit arrived in 2009. Qatar joined the calendar at Lusail. Saudi Arabia followed with its own Jeddah street circuit. None of those races had to solve the "can this actually work in this part of the world" question from scratch — Bahrain had already answered it, at genuine risk, five years or more before any of them existed.

## Why that history still matters at the circuit today

Bahrain International Circuit isn't just one stop among several similar-looking Gulf races on the modern calendar — it's the one the rest were built to follow. The circuit still uses engineering solutions developed specifically to solve that original sand problem, methods later desert circuits in the region adapted rather than invented independently. Standing at Sakhir for a race weekend means standing at the actual proving ground, not a later imitation of one. The gamble Ecclestone refused to call off is the reason every other Gulf Grand Prix on today's calendar gets to exist at all.`;

const wordCount = bodyContent.split(/\s+/).length;
const readMinutes = Math.max(1, Math.round(wordCount / 225));

const [row] = await db
  .insert(blogArticles)
  .values({
    slug,
    title: "The Desert Gamble: How Bahrain Proved F1 Could Leave Europe",
    sport: ["formula_one"],
    sportingEventId: EVENT_ID,
    contentCategory: "why_go",
    excerpt: "In 2004, organizers feared sand on the track and tried to cancel the race outright. Bernie Ecclestone said no — and Bahrain's gamble is the reason every other Gulf Grand Prix exists today.",
    bodyContent,
    readMinutes,
    status: "in_review",
    heroImageUrl: null,
    heroImageAlt: null,
    heroImageCredit: null,
    editorialNote: "Sources: Wikipedia's 'Bahrain International Circuit' page (2004 debut date, sand/readiness concerns, attempted cancellation, Ecclestone's refusal, Schumacher/Ferrari result); Pirelli's 'Three things to know about the Bahrain GP' (desert-setting context, warm/sandy conditions). Gulf-expansion sequencing (Abu Dhabi 2009, later Qatar and Saudi Arabia additions) cross-checked against general F1 calendar history. Researched 4 Dec 2026, part of a 4-article batch replacing the 2 retired Sepang-relocation articles on Bahrain GP 2027. Hero image pending — to be sourced/applied as a batch alongside the other 3, per founder instruction.",
    publishedAt: new Date("2026-12-04T09:00:00Z"),
  })
  .returning({ id: blogArticles.id, slug: blogArticles.slug, title: blogArticles.title, status: blogArticles.status });

console.log("✓ Blog article seeded");
console.log("  Title: ", row.title);
console.log("  ID:    ", row.id);
console.log("  Words: ", wordCount, "| Read:", readMinutes, "min");

await client.end();
