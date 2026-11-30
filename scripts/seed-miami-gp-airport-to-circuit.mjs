import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-airport-to-circuit-" + Date.now().toString(36);

const bodyContent = `Miami International Airport sits roughly 17 miles south of Hard Rock Stadium, a drive that takes about 20-35 minutes under normal traffic along I-95 North, exiting at NW 199th Street. The honest number to plan around is the race-weekend one, not the normal one: expect 45-60 minutes or more once you factor in Grand Prix traffic volume, particularly on Friday afternoon as the weekend's crowds start arriving and especially on Sunday as everyone leaves at once after the chequered flag.

If you're flying in specifically for race weekend, the decision that matters most is whether you actually need a rental car at all. Given the circuit's own transport guidance steers attendees toward Brightline-plus-shuttle rather than driving (see the Getting to Hard Rock Stadium experience elsewhere in this pack), a rental car makes most sense if your hotel is well outside the rail network's reach, or if you're planning day trips beyond the race itself — the Everglades, Key Biscayne, or further south toward the Keys all genuinely benefit from having your own car.

If you do rent, MIA's rental facilities are consolidated in a dedicated rental car center connected to the terminals, so the pickup process itself is straightforward regardless of which company you book with — the complexity is entirely in what happens after you leave the airport, not the airport process itself. Toll roads are common on this route (I-95 has express toll lanes), so confirm whether your rental includes a toll transponder or you'll need to handle tolls separately.

For anyone not renting a car, airport-based rideshare pickup is a far simpler proposition than a stadium pickup on race day — MIA has a standard, well-marked rideshare pickup zone, unlike the circuit's off-site-only policy during the event itself. A direct rideshare from the airport to your hotel, followed by Brightline-plus-shuttle for the actual race days, is the combination most fans report as the smoothest overall approach.`;

const whyItsSpecial = `The airport-to-circuit leg of a Miami GP trip is deceptively simple on paper — it's a straightforward highway drive on a normal day — and deceptively complicated the moment race weekend traffic actually hits. Most first-time visitors budget the easy, non-event drive time and get caught by the real one.

Understanding the gap between "normal Tuesday drive" and "Sunday afternoon after the race" numbers before you land is what actually prevents a missed flight or a stressful scramble. It's a small, specific piece of planning that pays off disproportionately given how much worse the alternative — discovering the real time pressure live, mid-trip — actually is.`;

const insiderTips = [
  "Budget race-weekend drive times, not normal ones — the airport-to-stadium leg can roughly double or triple from its normal 20-35 minutes once Grand Prix traffic is factored in, especially Friday afternoon arrivals and Sunday post-race departures.",
  "If you're not planning day trips beyond the race itself, skip the rental car entirely — a rideshare from the airport to your hotel, then Brightline-plus-shuttle for the race days, avoids both airport-car logistics and the circuit's off-site-only rideshare policy during the event.",
];

const whatToAvoid = `Don't book a flight departure time assuming the normal 20-35 minute drive back to MIA after the race — Sunday afternoon's post-chequered-flag exit traffic is some of the heaviest of the entire weekend, and a tight connection booked against the non-event drive time is a real risk of missing your flight. And don't assume every rental company at MIA includes a toll transponder by default — confirm this specifically if your route includes I-95's express toll lanes, since getting billed after the fact for untracked tolls is a common, avoidable surprise.`;

const practicalInfo = {
  hours: "Airport operates 24/7; rental car center and rideshare pickup available at all hours",
  costRange: "Rideshare from MIA to Miami Gardens area typically $35-60 depending on time of day; rental car rates vary by company and race-weekend demand",
  bookingMethod: "Standard airport rideshare pickup zone or rental car center at MIA — no advance booking required beyond your own rideshare app or rental reservation.",
  website: "https://www.miami-airport.com",
};

const gettingThere = "I-95 North from MIA, exit NW 199th Street, roughly 17 miles / 20-35 minutes under normal traffic, 45-60+ minutes during race weekend congestion.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Miami International Airport to the Circuit",
      subtitle: "17 miles, 20 minutes on a normal day — closer to an hour once race traffic hits",
      slug,
      experienceType: "transit",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Miami Gardens",
      address: "Miami International Airport, 2100 NW 42nd Ave, Miami, FL 33126",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Distance (~17 miles), normal drive time (20-35 min), and route (I-95 North, NW 199th St exit) cross-checked across multiple travel-guide sources, 17 Oct 2026 — treated as approximate given minor source disagreement on exact mileage. Race-weekend traffic multiplier (45-60+ min) sourced from mysportstourist.com's stadium travel guide, which explicitly distinguishes normal vs. event-day timing.",
      sport: ["formula_one"],
      moodTags: ["practical"],
      interestCategories: ["sport"],
      pace: "moderate",
      physicalIntensity: 1,
      budgetTier: "budget",
      budgetCurrency: "USD",
      bestSeasons: ["apr", "may"],
      advanceBookingRequired: false,
      availability: "perennial",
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
