import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { blogArticles } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const slug = "round-one-reinvented-bahrain-2027-sprint-opener";
const EVENT_ID = "07e23597-720b-41e1-b8ff-419e004307ee"; // Bahrain Grand Prix 2027

const bodyContent = `## A genuine first, not a marketing line

Formula 1's 2027 season opens at Bahrain International Circuit on 12-14 March — and for the first time in the sport's history, that opening round is a Sprint weekend. Every previous F1 season, going back to 1950, has started with a standard Grand Prix format: practice, qualifying, race. 2027 is the first time a season has ever begun with a short-format race run before the year's first Grand Prix even starts.

This isn't a Bahrain-specific quirk. F1 confirmed the 2027 calendar expands the Sprint format to ten events, up from six in recent seasons, adding Bahrain, Australia, Japan, Monaco, and the Abu Dhabi season finale to the Sprint roster for the first time. Bahrain's placement as round one makes it the specific race carrying a genuine, dated first: the first Sprint-format season opener Formula 1 has ever run.

## What that actually changes on the ground

Under the Sprint format, Friday carries a single practice session followed by Sprint Qualifying, which sets the grid for Saturday's Sprint — a short race run over roughly 100km, about a third of a full Grand Prix distance, taking around 30 minutes and paying championship points eight deep (8-7-6-5-4-3-2-1). Saturday afternoon then holds the main qualifying session that sets Sunday's Grand Prix grid. That means two genuinely competitive, points-scoring sessions happen before the season's first Grand Prix has even been run — something no previous season opener has offered.

For a season opener specifically, that structure changes the stakes of the whole weekend. A standard season-opening Grand Prix gives teams and drivers one shot at the year's first result. Bahrain 2027 gives them two — a Sprint result on Saturday that counts toward the championship, and the Grand Prix itself on Sunday — both happening before anyone has a full read on how the new season's cars and competitive order actually stack up.

## The debate this created

Not every reaction to the change has been positive. Motorsport Magazine argued directly that a season opener is supposed to function as a big reveal — the first real look at a new season's competitive order — and that compressing a Sprint weekend's extra sessions into that moment dilutes rather than sharpens that reveal. It's a reasonable critique, and one that won't be settled by argument; it'll be settled by how the actual weekend plays out.

## Why that argument is exactly why being there matters

Whichever side of that debate turns out to be right, 2027 is the only season where this specific question gets asked for the first time. If the format works well as a season opener, future seasons may well lean into it further. If it doesn't, F1 may never try it again, or may significantly change how it's structured next time. Either way, the 2027 Bahrain weekend is a genuine, one-off experiment — not a format that gets repeated identically year after year the way a standard Grand Prix weekend does. Being at Sakhir for this specific weekend means watching Formula 1 try something it has never tried before, with no guarantee it tries it the same way again.`;

const wordCount = bodyContent.split(/\s+/).length;
const readMinutes = Math.max(1, Math.round(wordCount / 225));

const [row] = await db
  .insert(blogArticles)
  .values({
    slug,
    title: "Round One, Reinvented: Why 2027's Bahrain Opener Is Genuinely Unrepeatable",
    sport: ["formula_one"],
    sportingEventId: EVENT_ID,
    contentCategory: "bucket_list",
    excerpt: "Every F1 season since 1950 has opened with a standard Grand Prix weekend. 2027 is the first time ever that a season starts with a Sprint — and Bahrain is where it happens first.",
    bodyContent,
    readMinutes,
    status: "in_review",
    heroImageUrl: null,
    heroImageAlt: null,
    heroImageCredit: null,
    editorialNote: "Sources: multiple 2027 calendar-announcement reports (AJC, The National, Motorsport.com, NBC affiliates) confirming the 12-14 Mar 2027 Bahrain dates, the Sprint-count expansion to 10 events, and the explicit framing that this is F1's first-ever Sprint-format season opener. Motorsport Magazine's 'F1 has made a big mistake in starting the 2027 calendar with a sprint race' for the critical counter-argument, included for balance rather than omitted. Sprint format mechanics (Fri practice + Sprint Qualifying, Sat Sprint + GP qualifying, ~100km/30min Sprint distance, 8-7-6-5-4-3-2-1 points) per Formula1.com's 'What's new with the F1 Sprint in 2027?'. Researched 4 Dec 2026, part of a 4-article batch replacing the 2 retired Sepang-relocation articles on Bahrain GP 2027. Hero image pending — to be sourced/applied as a batch alongside the other 3, per founder instruction.",
    publishedAt: new Date("2026-12-04T09:00:00Z"),
  })
  .returning({ id: blogArticles.id, slug: blogArticles.slug, title: blogArticles.title, status: blogArticles.status });

console.log("✓ Blog article seeded");
console.log("  Title: ", row.title);
console.log("  ID:    ", row.id);
console.log("  Words: ", wordCount, "| Read:", readMinutes, "min");

await client.end();
