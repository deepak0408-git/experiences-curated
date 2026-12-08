import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { blogArticles } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const slug = "duel-in-the-desert-hamilton-rosberg-2014-bahrain";
const EVENT_ID = "07e23597-720b-41e1-b8ff-419e004307ee"; // Bahrain Grand Prix 2027

const bodyContent = `## A night race, and F1's 900th world championship event

The 2014 Bahrain Grand Prix carried two firsts at once: it was the first time Sakhir had raced under floodlights, and it was Formula 1's 900th world championship race. Neither fact would have mattered much if the race itself hadn't delivered — but what happened on track that night became one of the sport's most replayed duels, and the real starting point of one of F1's bitterest rivalries.

Lewis Hamilton and Nico Rosberg were Mercedes team-mates, and going into Bahrain, their relationship was still genuinely collegial. That changed over 57 laps under the lights.

## Zero interference

Mercedes team principal Toto Wolff had made the team's approach explicit before the race: the two drivers would be allowed to race each other, with no team orders imposed to protect one over the other. It was a real gamble — a collision between team-mates would cost Mercedes a maximum result either way — and for most of the race, it looked like the gamble might not be needed. Hamilton controlled the race from the front for long stretches.

Rosberg didn't fade. He stayed in Hamilton's mirrors lap after lap, closing the gap rather than settling for second, and by the closing stages the race had turned into exactly the head-to-head Wolff had said the team would allow.

## The battle to Turn 4

The decisive move came on lap 52 of 57. Rosberg dived up the inside at Turn 1, level with Hamilton into the braking zone — the kind of move that, against a different opponent, often ends the argument there. Hamilton didn't concede the position. He cut back across in front of Rosberg, and the fight carried on through to Turn 4, both cars running side by side with no real margin for error at racing speed.

Hamilton held the position. From there to the chequered flag, Rosberg kept the pressure on rather than backing off, and the gap at the line was razor-thin: Hamilton crossed first in 1:39:42.743, with Rosberg just 1.085 seconds behind — close enough that the margin was decided in the final laps, not settled early.

## Why the tyres decided it, not just the racing

Behind the wheel-to-wheel drama was a quieter factor that explains why Hamilton held on: tyre strategy. Hamilton was running on a used set of medium-compound tyres in the closing laps, while Rosberg had switched to a fresh set of softs — in isolation, the kind of difference that usually favours whoever has the newer, grippier rubber. Rosberg had the materially faster tyre for the fight and still couldn't convert it into the pass. Some analysis after the race argued Rosberg held the stronger hand in that exchange and didn't quite play it to the finish; others pointed to a safety car earlier in the race that had already cost Hamilton the clean-air advantage he'd built. Either way, the margin came down to execution in the final corners, not just equipment.

## What it actually started

Bahrain 2014 is remembered now less as a one-off classic and more as the opening chapter of the Hamilton–Rosberg era — two team-mates who would go on to contest multiple championships against each other, with this race as the moment it became clear neither would simply let the other past. Motorsport Magazine later ranked it among the 75 greatest Grands Prix in the sport's history, and the official F1 site still nicknames it the "duel in the desert." For a floodlit Bahrain race only in its first year of the night format, it's a genuinely strong case for why the switch to racing after dark did more than just change the lighting.`;

const wordCount = bodyContent.split(/\s+/).length;
const readMinutes = Math.max(1, Math.round(wordCount / 225));

const [row] = await db
  .insert(blogArticles)
  .values({
    slug,
    title: "The Duel in the Desert: Hamilton vs. Rosberg, Lights to Flag",
    sport: ["formula_one"],
    sportingEventId: EVENT_ID,
    contentCategory: "rivalry",
    excerpt: "Bahrain's first night race was also F1's 900th world championship event — and it produced a lights-to-flag Mercedes team-mate duel that marked the real start of the Hamilton–Rosberg rivalry.",
    bodyContent,
    readMinutes,
    status: "in_review",
    heroImageUrl: null,
    heroImageAlt: null,
    heroImageCredit: null,
    editorialNote: "Sources: Formula1.com ('Race - Hamilton defeats Rosberg in epic desert duel'), Motorsport Magazine's '75 Greatest Grands Prix' (#14, 2014 Bahrain GP), FIA.com race report, Autosport analysis of the tyre-strategy decision and the lap-52 Turn 1/Turn 4 battle, Wikipedia's 2014 Bahrain Grand Prix page for the official result (Hamilton 1:39:42.743, Rosberg +1.085s, Perez 3rd). Sources differ slightly on how decisively Rosberg held the stronger hand — noted honestly in the body rather than picked as settled fact. Researched 4 Dec 2026, part of a 4-article batch replacing the 2 retired Sepang-relocation articles on Bahrain GP 2027. Hero image pending — to be sourced/applied as a batch alongside the other 3, per founder instruction.",
    publishedAt: new Date("2026-12-04T09:00:00Z"),
  })
  .returning({ id: blogArticles.id, slug: blogArticles.slug, title: blogArticles.title, status: blogArticles.status });

console.log("✓ Blog article seeded");
console.log("  Title: ", row.title);
console.log("  ID:    ", row.id);
console.log("  Words: ", wordCount, "| Read:", readMinutes, "min");

await client.end();
