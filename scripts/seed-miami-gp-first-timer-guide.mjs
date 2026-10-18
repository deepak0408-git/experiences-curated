import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-first-timer-guide-" + Date.now().toString(36);

const bodyContent = `A Miami Grand Prix weekend runs across three days, and understanding that rhythm before you arrive changes how you plan each one. Friday brings two practice sessions, giving teams their first real look at how the cars behave on this specific circuit under that weekend's conditions — useful to watch if you want to understand strategy, less dramatic than race day itself. Saturday adds a third practice session followed by qualifying, which sets Sunday's starting grid and is genuinely must-watch if you care about who starts where. Sunday is the race itself, the full 57-lap distance, building from the grid formation through to the chequered flag. Exact session times shift year to year, so confirm the published 2027 schedule once it's released rather than assuming a prior year's timetable carries over exactly.

The circuit itself is laid out across campuses — North, West, and the Marina/Beach zones — each tied to different grandstands and gates, so your ticket type determines which entrance and which part of the grounds you'll spend most of your day in. This is genuinely useful to know before race morning: arriving at the wrong campus on a packed Sunday means a long walk around rather than a short one.

Two practical details catch a lot of first-timers off guard. First, Miami Grand Prix is a cashless event — every purchase on-site runs on card or mobile payment, so don't bring cash expecting to use it at food stands or the fan shop. Second, free Wi-Fi is available in parts of the circuit under the #HRSFREEWIFI network, worth connecting to if you want to follow timing data or stay in touch with your group without burning cellular data in a crowd this size.

Heat management matters more here than at most circuits on the calendar. The stadium structure itself and the West Campus area tend to offer the most shade if you need a break from direct sun, and there are several small air-conditioned shops scattered around the grounds — worth knowing as a genuine cooling-off option, not just a shopping stop. Downloading the F1TV app before you arrive gives you onboard camera angles and additional data feeds that complement whatever you can see live from your seat, especially useful if your grandstand only covers one section of the lap.`;

const whyItsSpecial = `First-time attendees at any Grand Prix tend to underestimate two things: how much the weekend's rhythm matters to enjoying it properly, and how physically demanding a full day in Florida heat actually is compared to watching the same race on television. Miami amplifies both of those more than most circuits, because the campus-based layout means logistics genuinely differ by ticket type, and the climate genuinely differs from wherever most international visitors are flying in from.

Getting oriented before race weekend — knowing the schedule rhythm, the cashless setup, where the shade actually is — is the difference between a first Grand Prix that feels overwhelming and one that feels like you knew what you were doing the whole time, even on your first visit.`;

const insiderTips = [
  "Miami Grand Prix runs fully cashless — load a card or mobile payment method before you arrive, since there's no cash fallback anywhere on-site for food, merchandise, or anything else.",
  "Download the F1TV app before race weekend, not once you're already in your seat — circuit Wi-Fi gets heavily loaded on race day, and having the app and any needed login already set up avoids losing time fighting a slow connection when the race is about to start.",
];

const whatToAvoid = `Don't assume you can learn the circuit layout and your gate assignment on the morning of the race — Miami's campus-based structure (North, West, Marina/Beach) means arriving at the wrong entrance on a packed Sunday can cost you a genuinely long walk around the perimeter, so confirm your gate the night before. And don't treat Friday practice as optional just because it lacks race-day stakes — if you're new to understanding race strategy, it's the one session where you can watch teams work through setup changes without the pressure of a competitive result riding on every lap.`;

const practicalInfo = {
  hours: "Friday (2 practice sessions), Saturday (practice + qualifying), Sunday (race) — 30 Apr – 2 May 2027, exact times TBC closer to the event",
  costRange: "No separate cost — this is orientation guidance for whichever ticket type you hold",
  bookingMethod: "No booking required — see individual grandstand/ticket experiences elsewhere in this pack to choose your seat.",
  website: "https://www.formula1.com/en/racing/2027/miami",
};

const gettingThere = "See the Getting to Hard Rock Stadium experience elsewhere in this pack for transport and gate guidance by campus.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "First-Timer's Guide to the Miami Grand Prix",
      subtitle: "The weekend's real rhythm, the cashless setup, and where to actually find shade",
      slug,
      experienceType: "transit",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Miami Gardens",
      address: "Hard Rock Stadium, 347 Don Shula Dr, Miami Gardens, FL 33056",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Weekend session rhythm (Friday 2x practice, Saturday practice+qualifying, Sunday race), cashless-venue policy, #HRSFREEWIFI network, F1TV app recommendation, and shade guidance (stadium structure + West Campus) sourced from fanamp.com's first-timer race weekend guide and saily.com's F1 Miami guide, cross-checked 17 Oct 2026. Exact session times explicitly flagged as TBC since prior-year times don't carry forward reliably year to year, per skill §1's conflict-flagging rule.",
      sport: ["formula_one"],
      moodTags: ["practical"],
      interestCategories: ["sport"],
      pace: "moderate",
      physicalIntensity: 2,
      budgetTier: "free",
      budgetCurrency: "USD",
      bestSeasons: ["apr", "may"],
      advanceBookingRequired: false,
      availability: "event_only",
      curationTier: "editorial",
      lastVerifiedDate: "2026-10-17",
    })
    .returning({ id: experiences.id, slug: experiences.slug, title: experiences.title, status: experiences.status });

  await db.insert(sportingEventExperiences)
    .values({ experienceId: result.id, sportingEventId: EVENT_ID })
    .onConflictDoNothing();

  console.log("Experience seeded:", result.title, "|", result.id, "|", result.slug);
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
