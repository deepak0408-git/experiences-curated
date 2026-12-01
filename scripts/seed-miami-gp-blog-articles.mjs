// Miami GP 2027 — 4 net-new blog articles, researched and approved 1 Dec
// 2026 per the blog-article-researcher skill. All seeded status:in_review
// (never published directly — curator publishes from /curator/blog).
// Hero images deliberately NOT set yet — proposed in a separate step after
// seeding, per explicit founder sequencing this session.

import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { blogArticles } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const MIAMI_GP_EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";

const ARTICLES = [
  {
    slug: "miami-gp-fake-marina-most-talked-about-feature",
    title: "The Fake Marina That Became Miami GP's Most-Talked-About Feature",
    sport: ["formula_one"],
    sportingEventId: MIAMI_GP_EVENT_ID,
    contentCategory: "history",
    excerpt: "Miami's first Grand Prix built a marina with no water and no ocean nearby — ten real yachts floating on 25,000 square feet of vinyl. The internet never let it go, and the organizers kept it anyway.",
    bodyContent: `## A harbor with no water

When the Miami Grand Prix launched in May 2022, its most memorable image had nothing to do with racing. Between Turns 4 and 6 of the new Miami International Autodrome, organizers built a marina — complete with ten yachts moored at a dock, surrounded by what looked, from a camera angle, like open water.

It wasn't water. It was roughly 25,000 square feet of vinyl, dyed and lit to read as a harbor on television. The circuit itself sits in the parking lots around Hard Rock Stadium in Miami Gardens, nowhere near the coast — South Beach is a 40-minute drive away. Organizers had originally hoped to run a downtown, waterfront circuit closer to Monaco's actual harbor-side glamour. When that fell through, they built the harbor instead.

## The internet noticed immediately

Race weekend coverage turned into marina coverage. Clips of yachts sitting on visibly flat, static "water" spread fast, and so did the jokes — fans and reporters compared the scene to a trade-show display more than a Grand Prix. Sky Sports reporter Craig Slater did a playful backstroke across it on camera, which he later said set off a round of calls from event organizers trying to figure out how to respond.

Tom Garfinkel, the Miami Dolphins executive who also served as the race's managing partner, didn't shy away from the attention. The organizers' position was that the marina had always been built as an entertainment backdrop, not a serious attempt to fool anyone into thinking Miami Gardens had a coastline — a stage prop for a weekend-long party, not a waterfront.

## It came back anyway

By October 2022, Miami GP president Tyler Epp confirmed the marina, the Hard Rock Beach Club, and the surrounding fan zone would all return for 2023. The decision doubled down on exactly the detail that had drawn the most ridicule, on the apparent theory that a circuit nobody's talking about is a bigger problem than a circuit everyone's making fun of.

It's a strange origin story for any sporting venue. The single most shared image from a Grand Prix's debut weekend wasn't a car, a driver, or a result. It was a fake harbor built in a football stadium's parking lot — and organizers decided the joke was good advertising.`,
    readMinutes: 2,
    editorialNote: "Sources: Bloomberg, \"Fake Marina With Fake Water Steals Show At Miami Grand Prix\" (7 May 2022); Motorsport.com, \"Why Miami GP is having the last laugh over fake marina memes\"; SI.com, \"F1 Miami GP's fake water in its marina becomes talk of the town\"; SI.com, \"F1 Miami Grand Prix makes decision on its fake marina for 2023\" (1 Oct 2022). All facts (yacht count, square footage, 2023 renewal) sourced to these; the characterization of organizers' motive is the outlet's own editorial framing, not a direct quote.",
  },
  {
    slug: "miami-gp-circuit-built-inside-nfl-stadium",
    title: "The Grand Prix Built Entirely Inside an NFL Stadium's Parking Lot",
    sport: ["formula_one"],
    sportingEventId: MIAMI_GP_EVENT_ID,
    contentCategory: "bucket_list",
    excerpt: "No street closures, no city blocks — Miami's circuit lives entirely inside Hard Rock Stadium's own grounds, assembled and torn down around an NFL team's home field every single year.",
    bodyContent: `## Built around what was already there

Most Formula 1 street circuits borrow a city — closing real roads and routing around real buildings that have nothing to do with racing. Miami did the opposite. The Miami International Autodrome was designed entirely within the grounds of Hard Rock Stadium, home of the NFL's Miami Dolphins, using the stadium's own parking lots as the circuit's footprint.

Apex Circuit Design drew roughly 45 different versions of the layout before settling on the 5.412-kilometer, 19-turn track that debuted in 2022. The designers didn't start with a blank map. They started with a list of things that couldn't move: the stadium itself, the tennis complex used for the Miami Open, an aerial cable car, a network of highway access ramps, and the lighting towers and power infrastructure already serving the site. One organizer described the process as "a complex Rubik's cube" — not because the track itself was hard to draw, but because every version had to work around a stadium that still had football games, concerts, and a tennis tournament booked around it.

## A circuit that disappears

Because the track lives inside the stadium's own property rather than on public streets, it isn't a permanent fixture of the city the way Monza or Spa are. A few weeks before each race weekend, crews assemble the barriers, grandstands, and surface markings from scratch. A few weeks after, it's gone, and Hard Rock Stadium goes back to being exactly what it is the rest of the year — an NFL venue with nineteen fewer corners.

## The one seat that sees everything

That stadium-first design creates a genuinely unusual vantage point. Because the track wraps around the stadium bowl rather than threading through a city, spectators on Hard Rock Stadium's upper deck can see most of the circuit from a single seat — something close to impossible at a traditional street circuit, where buildings and elevation changes block the view between corners. It's the strongest argument for buying a stadium-side grandstand ticket over a single-corner seat: at Miami, height buys you the whole race, not just one slice of it.

Nowhere else on the F1 calendar builds and dismantles an entire circuit around an NFL stadium every year. It's a strange, temporary kind of permanence — a track that exists for one weekend, then spends the other fifty-one as parking lot 51.`,
    readMinutes: 2,
    editorialNote: "Sources: Formula1.com, \"F1 Explains: The making of the Miami Grand Prix\"; Formula1.com circuit guide (length, turns, lap count); CBS News Miami, \"Hard Rock Stadium Transforms For F1 Race\"; Wikipedia / Red Bull Racing circuit profile (cross-checked for the 5.412km/19-turn figures). The claim that stadium-deck seating offers a wider sightline than a typical street circuit is the outlet's own editorial judgment, built on the sourced fact that the layout wraps the stadium bowl rather than threading through unrelated city blocks.",
  },
  {
    slug: "miami-gp-3-786-seconds-decided-first-grand-prix",
    title: "The 3.786 Seconds That Decided Miami's First Grand Prix",
    sport: ["formula_one"],
    sportingEventId: MIAMI_GP_EVENT_ID,
    contentCategory: "rivalry",
    excerpt: "Charles Leclerc lost the lead on lap 7, found it again in the closing laps, and still finished 3.786 seconds short. Miami's debut race turned into one of 2022's tightest finishes — and reshaped that year's title fight.",
    bodyContent: `## A rocky start to the season

Max Verstappen didn't arrive in Miami as the dominant force he'd end up looking like by the end of 2022. He'd retired from the season-opening Bahrain Grand Prix in March with a fuel-system fault that left both Red Bulls without fuel pressure, and failed to finish in Australia as well. Two DNFs in the first three races is not how a defending champion wants to start a title defense, and it meant Leclerc, who'd won twice already, arrived in Florida with real momentum behind him.

## Pole position, gone by lap 7

Charles Leclerc arrived at the inaugural Miami Grand Prix in May 2022 leading the championship, and started the race from pole position. He didn't keep the lead long. Max Verstappen, starting third, moved past him within the first seven laps — an early sign that Red Bull's race pace, not Ferrari's strong start to the season, was going to define how the rest of the weekend went.

For most of the race, that looked like the whole story: Verstappen out front, Leclerc unable to find a way back past.

## A late safety car changes everything

Formula 1 races are rarely decided in the closing laps unless something goes wrong for someone, and with laps running out at Miami, something did. Lando Norris crashed, triggering a late Safety Car, with Kevin Magnussen and Lance Stroll also making contact in the same closing-stages scramble. The timing compressed what had been a comfortable Verstappen lead into a single-lap sprint to the finish, with Leclerc suddenly back on his rear wing.

## 3.786 seconds

Verstappen crossed the line first, 3.786 seconds ahead of Leclerc, with Carlos Sainz completing the podium for Ferrari and Sergio Perez close behind in fourth. It was Verstappen's third win of the season, and it cut Leclerc's championship lead from a comfortable buffer down to 19 points — a swing that mattered more in hindsight than it looked at the time. Verstappen went on to win the 2022 title, and Miami's inaugural race was one of the points where that turnaround actually started.

It's a strange thing for a brand-new circuit's first-ever race to produce: not a runaway win, not a procession, but a genuine late-race battle between the sport's two championship contenders, decided by less time than it takes to read this sentence aloud. Miami's debut didn't need manufactured drama. The racing supplied its own.`,
    readMinutes: 2,
    editorialNote: "Sources: Formula1.com, \"Verstappen wins inaugural Miami Grand Prix over Leclerc after late Safety Car drama\"; ESPN race report (id 600014131); Motorsport.com / F1.com reporting on Red Bull's Bahrain fuel-system DNF (March 2022). The framing of this as a turning point in the 2022 title race is the outlet's editorial read on the championship-points swing, which is itself a sourced fact (19-point gap after Miami).",
  },
  {
    slug: "miami-gardens-fought-grand-prix-in-court",
    title: "Miami Gardens Didn't Want This Race — and Fought It in Court",
    sport: ["formula_one"],
    sportingEventId: MIAMI_GP_EVENT_ID,
    contentCategory: "history",
    excerpt: "Before a single car turned a wheel at Hard Rock Stadium, Miami Gardens residents sued twice to stop it — first over racial discrimination, then over noise. Neither lawsuit succeeded, but both left a mark on how the race is remembered locally.",
    bodyContent: `## A race before the race

Formula 1's arrival in Miami Gardens wasn't a clean, celebrated rollout. Years before the first car turned a wheel at Hard Rock Stadium, residents of the surrounding community were in court trying to stop it.

## The discrimination suit

In October 2020, a group of Miami Gardens residents filed a federal civil rights lawsuit against Miami-Dade County, arguing that the Grand Prix plan had been pushed through a community that is roughly 70% Black without adequate input, and that the decision reflected racial bias in how the county had weighed the project. The case, Ferguson et al. v. Miami Dolphins et al., filed in the Southern District of Florida, sought to block the race from going ahead at Hard Rock Stadium.

A federal judge dismissed the case in July 2021. Judge Robert Scola ruled that the residents had failed to establish discriminatory intent on the county's part, and denied a request to amend the lawsuit and try again. The ruling cleared the legal path for the race to proceed as planned.

## The noise suit

A second legal fight followed in early 2022, closer to the race itself. A different group of Miami Gardens residents sued to block the inaugural event over concerns about engine noise, citing an engineering estimate that race-day sound could reach as high as 97 decibels at homes within 2.5 miles of the stadium. A judge declined to grant an injunction, calling claims of hearing damage speculative at that stage, and the race went ahead as scheduled in May 2022.

After the race, the same residents collected their own noise readings — between 55 and 65 decibels at homes to the north, south, and east of the stadium — and dropped the lawsuit. Their own conclusion was blunt: the race had been disruptively loud, but not loud enough, by the standard they'd be measured against, to prove hearing damage in court.

## What's left of it

Neither case stopped the race. Miami Gardens has hosted a Grand Prix every year since 2022, and Hard Rock Stadium's deal with the city runs for a decade. But the legal record is still there: two separate lawsuits, filed by the community living closest to the track, arguing the race had been placed there over their objections. It's not the story most Grand Prix hosts want attached to their launch, and it's rarely the version of Miami's debut that gets told alongside the yacht-filled marina and the late-race battle for the lead. It happened the same weekend, all the same.`,
    readMinutes: 2,
    editorialNote: "Sources: CBS News Miami, \"Miami Gardens Homeowners File Lawsuit To Stop Formula 1 Racing\"; NBC Miami, \"Judge Won't Stop Miami Grand Prix Despite Residents' Pleas\"; Law360, \"Fla. Race Bias Suit Challenging Formula One Event Tossed\"; court docket Ferguson et al. v. Miami Dolphins et al., 1:20-cv-24483 (S.D. Fla.); Local10.com, \"Residents of Miami Gardens drop lawsuit\"; Yahoo News, \"Miami Gardens residents drop F-1 suit. Race was loud but won't cause hearing loss.\" No editorial opinion beyond framing — this piece is close to straight reporting, with the closing paragraph's observation about which version of the story gets told being the one clearly-marked outlet take.",
  },
];

const inserted = await db
  .insert(blogArticles)
  .values(
    ARTICLES.map((a) => ({
      slug: a.slug,
      title: a.title,
      sport: a.sport,
      sportingEventId: a.sportingEventId,
      contentCategory: a.contentCategory,
      excerpt: a.excerpt,
      bodyContent: a.bodyContent,
      readMinutes: a.readMinutes,
      status: "in_review",
      editorialNote: a.editorialNote,
    }))
  )
  .onConflictDoNothing()
  .returning();

console.log(`Inserted ${inserted.length} / ${ARTICLES.length} blog_articles rows for Miami GP 2027:`);
inserted.forEach((r) => console.log(`  [${r.contentCategory}] ${r.title} -> /blog/${r.slug}`));

await client.end();
