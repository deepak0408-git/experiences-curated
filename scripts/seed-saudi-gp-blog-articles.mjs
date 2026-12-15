import postgres from "postgres";
import fs from "fs";

const env = fs.readFileSync("C:/Users/HP/.claude/projects/ExperienceCurator/.env.local", "utf8");
const url = env.match(/^DATABASE_URL=(.*)$/m)[1].trim().replace(/^"|"$/g, "");
const sql = postgres(url);

const SAUDI_GP_EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40";

function readMinutes(body) {
  const wordCount = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(wordCount / 225));
}

const articles = [
  {
    slug: "built-in-eight-months-f1-fastest-street-circuit",
    title: "Built in Eight Months: The Record Behind F1's Fastest Street Circuit",
    excerpt:
      "Jeddah Corniche Circuit went from empty coastline to FIA-approved grid in under a year, and still carries the title of the fastest street track Formula 1 has ever raced.",
    contentCategory: "history",
    body: `## A deadline that didn't move

Formula 1 put a Saudi Arabian Grand Prix on the calendar for December 2021 before a single barrier existed along Jeddah's Corniche waterfront. Hermann Tilke's design firm, which has built or reshaped most of the sport's modern circuits, broke ground on the 6.174 km, 27-corner layout only months earlier. Accounts of exactly how long the build took vary: the Saudi Arabian GP's own account puts it at seven months, Saudipedia says eight, and Honda's official F1 circuit guide rounds it up to roughly a year. Even the longest of those figures is short for a street circuit built from open coastline. Tilke's firm called it a new company record. It had built plenty of large F1 tracks before. It had never built one this fast.

There was no slack in that schedule to absorb delays. The race date was fixed, broadcast slots were sold against it, and the FIA still had to inspect and homologate the finished track before a car could turn a wheel on it. That sign-off came through, but only with a sliver of runway left before the first free practice session of race week.

## Why it still carries the "fastest" title

What those crews actually delivered was unusual for a street circuit. Jeddah has almost none of the stop-start character that defines most city tracks. F1's own pre-event simulations put its average lap speed at 252.8 km/h, well clear of Albert Park's 237.2 km/h, and at the time beaten only by Monza, the calendar's dedicated speed bowl. The FIA went further than the simulations, calling Jeddah the fastest street circuit Formula 1 had ever raced.

The lap record still belongs to the car that set it in the circuit's debut season: Lewis Hamilton, 1:30.734, Mercedes W12, 2021. Nobody has beaten that time since, which says as much about how unforgiving the track still is to get exactly right as it does about the car that set it.

Most record-breaking circuit builds get remembered for the deadline alone, and the finished product is the compromise. Jeddah is one of the rarer cases where the thing built in a rush is also the thing the sport now points to as its fastest.`,
    editorialNote:
      "Sourced 15 Dec 2026. Build timeline: saudiarabiangp.com official account (7 months, https://saudiarabiangp.com/en/news-detail/we-wanted-to-achieve-something-formula-1), Saudipedia (8 months, https://saudipedia.com/en/jeddah-corniche-circuit), Honda F1 circuit guide (~12 months, https://global.honda/en/F1/circuit/jeddah-corniche-circuit/). Tilke 'new company record' quote and build-start timing: Gulf Construction (https://gulfconstructiononline.com/Article/384913/Revved_up!). Circuit specs (6.174 km, 27 corners): Wikipedia (https://wikipedia.com/wiki/Jeddah_Street_Circuit). Average-speed simulation (252.8 km/h vs Albert Park 237.2 km/h) and 'fastest street circuit' FIA framing: Formula1.com (https://www.formula1.com/en/latest/article/first-look-fastest-ever-f1-street-circuit-revealed-for-saudi-arabian-grand.3DlnO9gJaDmaGJtpWnBLHR). Lap record (Hamilton, 1:30.734, Mercedes W12, 2021): Honda F1 circuit guide. All figures stated with their source range rather than picked to the most dramatic single number.",
  },
  {
    slug: "level-on-points-hamilton-verstappen-saudi-arabian-gp-2021",
    title: "Level on Points: Hamilton and Verstappen's Two Red Flags at F1's First Saudi Arabian GP",
    excerpt:
      "F1's first race at Jeddah needed two red flags just to finish, and left the sport's two closest title rivals dead level on points with one race left to run.",
    contentCategory: "rivalry",
    body: `## Two stoppages before the title fight even got started

The inaugural Saudi Arabian Grand Prix, run on 5 December 2021, landed as the penultimate round of the tightest title fight Formula 1 had seen in years. Lewis Hamilton and Max Verstappen arrived at Jeddah separated by eight points. By the time the chequered flag fell, they were dead level.

Getting there took two red flags, and neither one had anything to do with the title fight itself. The first came when Mick Schumacher's Haas crashed hard into the barriers, doing enough damage that a safety car wasn't enough on its own; race control stopped the field outright so the wall could be repaired. The race had barely restarted when it happened again: a clash involving Sergio Perez and Charles Leclerc also collected George Russell and Nikita Mazepin, taking four cars out of contention in one move and forcing a second full stoppage.

## The brake-test radio call that defined the rest of the race

The moment people actually remember came after both restarts. On lap 37, Verstappen had been ordered to hand the lead back to Hamilton after passing him off-track at Turn 1, standard procedure for that kind of move. He slowed sharply ahead of Turn 27 to do it, and Hamilton ran into the back of his car. Hamilton told his team over the radio that Verstappen had "brake-tested" him. The stewards opened a post-race investigation, found Verstappen's braking "erratic," and ruled him predominantly at fault: a 10-second penalty and two licence points. He'd still finished more than 20 seconds clear of third place, so he lost no position for it.

Hamilton went on to win from pole, Verstappen held on to second, Valtteri Bottas finished third. The points told the real story. Hamilton's win was worth 26 points to Verstappen's 18 for second, exactly enough to erase the eight-point gap they'd started the weekend with. Both drivers left Jeddah on 369.5 points apiece, a genuine dead heat heading into the season finale the following week.

Jeddah's debut race rarely gets top billing when people talk about the 2021 title fight. The following week's finale absorbed most of that attention. But the race that actually leveled the scoreboard, through two red flags and a penalty that still gets argued about, happened under Jeddah's lights first.`,
    editorialNote:
      "Sourced 15 Dec 2026. Race result, points gap (8 points in, level at 369.5 each after), and Hamilton/Verstappen/Bottas finishing order: Formula1.com race report (https://www.formula1.com/en/latest/article/5tXuSymwVOwoVCU4LYBHNl.5tXuSymwVOwoVCU4LYBHNl.5tXuSymwVOwoVCU4LYBHNl). First red flag (Schumacher crash) and second red flag (Perez/Leclerc incident collecting Russell/Mazepin): The Race (https://www.the-race.com/formula-1/saudi-arabian-gp-interrupted-by-two-red-flags.md) and Motorsport.com (https://www.motorsport.com/f1/news/saudi-arabian-gp-red-flagged-after-schumacher-crash/6854139/). Lap-37 incident detail (Turn 1 pass, order to give the place back, slowing before Turn 27, Hamilton's 'brake-tested' radio call, stewards' 'erratic' finding, 10s penalty + 2 licence points, no position lost): ESPN (https://africa.espn.com/f1/story/_/id/32798451/max-verstappen-gets-penalty-keeps-2nd-position), Sky Sports (https://www.skysports.com/f1/news/12040/12488012/saudi-arabian-gp-max-verstappen-penalised-for-causing-lewis-hamilton-collision-but-stays-second), and Formula1.com's penalty confirmation. Exact lap/corner numbers for the two red flags varied slightly across outlets; stated the commonly corroborated version.",
  },
  {
    slug: "grand-prix-that-almost-didnt-happen-2022-jeddah-attack",
    title: "The Grand Prix That Almost Didn't Happen: Inside F1's 2022 Jeddah Attack",
    excerpt:
      "A missile strike on an oil depot near the circuit, a visible smoke plume, and a 4-hour closed-door drivers' meeting: the real story behind whether the 2022 Saudi Arabian GP would even go ahead.",
    contentCategory: "history",
    body: `## Smoke on the horizon during first practice

Free Practice 1 at the 2022 Saudi Arabian Grand Prix was still underway on Friday, 25 March, when a Houthi missile strike hit a Saudi Aramco oil depot near Jeddah. Reports on the exact distance from the circuit vary, from under seven miles to closer to ten, but the smoke plume it sent up was visible from the track, and drivers could see it from their cockpits mid-session.

F1 delayed the start of second practice by 15 minutes while F1 CEO Stefano Domenicali and FIA president Mohammed Ben Sulayem called an emergency meeting with team principals. That meeting led directly into a second one: a closed-door gathering of all 20 drivers, without team management present, to decide as a group whether the race weekend should continue at all. It ran for more than four hours.

## Four and a half hours behind closed doors

What was actually discussed in that room has never been fully made public. F1 restricted what drivers could say about it afterward. What's known is the outcome: every driver ultimately agreed to continue with the weekend. The fire at the depot took more than 24 hours to bring fully under control, and was reportedly still smouldering into Saturday evening as qualifying got underway.

Qualifying went ahead as scheduled, though not without incident of its own. Mick Schumacher suffered a heavy crash that ruled him out of Sunday's race entirely, a separate story from the attack but one more problem added to an already difficult build-up to the grand prix. The Saudi Motorsport Company said at the time that it was aware of the strike and remained in contact with national security authorities as well as F1 and the FIA.

The race itself went ahead on Sunday as planned. It's not a story the sport tends to revisit, for understandable reasons. But it remains one of the clearest instances of Formula 1 having to make a real, live decision about whether to race through genuine geopolitical danger, with no hypothetical version of events to fall back on.`,
    editorialNote:
      "Sourced 15 Dec 2026. Attack timing (FP1, Friday 25 March 2022), FP2 delay, and driver-meeting length: The Race (https://www.the-race.com/formula-1/saudi-gp-practice-delayed-after-missile-strike-near-track.md) and ESPN Africa (https://africa.espn.com/f1/story/_/id/33594563/f1-saudi-arabian-gp-go-ahead-attack-nearby-jeddah-oil-depot). Distance-from-circuit range (under 7 miles to ~10 miles / 16km) reflects genuine disagreement across sources, stated as a range rather than a single picked figure. Domenicali/Ben Sulayem meeting and drivers'-only follow-up: The Race (https://the-race.com/formula-1/f1-continuing-with-saudi-gp-as-planned-after-missile-attack/) and Crash.net (https://www.crash.net/f1/news/999418/1/ongoing-driver-meeting-exceeds-25-hours-f1-team-bosses-return). Fire duration and Saturday qualifying smoke: ESPN Africa. Schumacher's qualifying crash: corroborated across race-weekend reporting from the same window. Background: Wikipedia, '2022 Jeddah missile attack' (https://wikipedia.com/wiki/2022_Jeddah_missile_attack). No editorializing on the underlying geopolitical conflict itself; article stays scoped to F1's own decision and timeline.",
  },
  {
    slug: "youll-need-balls-for-it-jeddah-scariest-track",
    title: "\"You'll Need Balls For It\": Why Drivers Call Jeddah the Scariest Track on the Calendar",
    excerpt:
      "Blind, high-speed corners and concrete walls with almost no run-off: in their own words, why F1 drivers still talk about Jeddah differently than any other circuit on the calendar.",
    contentCategory: "bucket_list",
    body: `## A street circuit that doesn't act like one

Most street circuits slow drivers down: tight 90-degree corners, concrete walls a car-width away, barely any room to carry speed through a city block. Jeddah Corniche Circuit took the walls and kept the speed. When drivers first saw the finished track ahead of its 2021 debut, the reaction wasn't relief that a new circuit had come together on schedule. It was something closer to alarm.

Carlos Sainz called it "an experiment," a high-speed layout and unforgiving walls in one package the sport hadn't fully tried before, and said flatly that drivers would "need balls for it." Oscar Piastri, describing it years later, put it more bluntly still: "Silverstone with concrete walls." Valtteri Bottas called the track "hardcore," adding that running "pretty full throttle and close to the walls" was, in his words, the actual appeal of the place rather than a flaw in it. Daniel Ricciardo was more cautious, pointing out that at that speed, right next to concrete, there's "no room for mistakes."

## The corner drivers singled out by name

Not every driver framed the danger as a thrill. Zhou Guanyu specifically called out one stretch of the track, the exit kerb around Turn 10, as "dangerous" and "brutal," a section where a car arrives too fast to recover from even a small error. Judging exactly how close the wall actually is becomes genuinely difficult at Jeddah, because nearly the entire lap runs at a speed where there's almost no slow section to recalibrate against.

Blind, high-speed corners. Minimal run-off. Walls that don't forgive a car that gets it slightly wrong. That combination is exactly why Jeddah has never settled into being just another street circuit on the calendar. Drivers don't talk about it the way they talk about Monaco or Singapore. They talk about it the way people talk about a genuinely difficult thing they're glad to have gotten through, with real respect mixed into the relief.

For a spectator, that's exactly what makes it worth seeing in person. A circuit drivers openly admit still unsettles them, even a few seasons into racing it, isn't a subtle thing to watch trackside. The danger here isn't a marketing line. It's something every driver on the grid will tell you, unprompted, to your face.`,
    editorialNote:
      "Sourced 15 Dec 2026. Driver quotes: Sainz ('an experiment', 'need balls for it') and Bottas ('hardcore', 'full throttle and close to the walls') and Ricciardo ('no room for mistakes') via Crash.net (https://crash.net/f1/feature/994033/1/why-f1s-drivers-are-raving-about-hardcore-crazy-jeddah-track) and Racer.com (https://racer.com/2021/12/03/drivers-approve-jeddah-track-but-admit-danger-zone-of-closing-speeds). Piastri 'Silverstone with concrete walls': Motorsport.com (https://www.motorsport.com/all/news/piastri-labels-jeddah-circuit-silverstone-with-concrete-walls/6846855/), a later-season comment, flagged in-article as from after the 2021 debut quotes. Zhou Guanyu's Turn 10 comments ('dangerous', 'brutal'): SI/F1Briefings (https://www.si.com/fannation/racing/f1briefings/news/f1-news-driver-dreads-dangerous-and-brutal-section-of-jeddah-corniche-street-circuit-sj4). All quotes attributed by name to a specific driver and source, none generalized to 'drivers say' without a named attribution.",
  },
];

for (const a of articles) {
  const minutes = readMinutes(a.body);
  const result = await sql`
    INSERT INTO blog_articles (
      slug, title, sport, sporting_event_id, content_category,
      excerpt, body_content, read_minutes, status, editorial_note
    ) VALUES (
      ${a.slug}, ${a.title}, ARRAY['formula_one']::sport[], ${SAUDI_GP_EVENT_ID}, ${a.contentCategory},
      ${a.excerpt}, ${a.body}, ${minutes}, 'in_review', ${a.editorialNote}
    )
    ON CONFLICT (slug) DO NOTHING
    RETURNING slug, read_minutes
  `;
  console.log(result);
}

await sql.end();
