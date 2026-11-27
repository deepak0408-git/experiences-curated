import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-carbone-beach-dining-" + Date.now().toString(36);

const bodyContent = `Carbone Beach is the single most talked-about dining event of Miami race week, and understanding what it actually is clarifies a lot about the wider scene it anchors. It's a supper club on the sand in South Beach, run by Major Food Group (the team behind Carbone) in partnership with American Express, typically running Thursday through Sunday of race weekend. Past editions have drawn LeBron James, David Beckham, Serena and Venus Williams, and performers including Andrea Bocelli and Diana Ross. Dinner has run around $3,000 per person in recent years, and access has historically run through American Express card membership — Platinum and Centurion cardholders get first access, with individual tickets and waitlists opening more broadly afterward.

Carbone Beach is the headline, but it's representative of a much wider pop-up dining phenomenon that takes over Miami for the week. Chefs fly in specifically for the event — Aarón Sánchez has run a multi-day takeover at the Seminole Hard Rock's Abiaka Wood Fire Grill in a past edition, and race week regularly sees one-off collaborations, curated dinners, and festival-style food events (Wynwood's Family Style Food Festival among them) that don't exist on Miami's calendar any other week of the year.

What actually matters for most visitors is less about getting into Carbone Beach itself, which is realistically out of reach without an Amex Centurion card and serious advance planning, and more about understanding that this entire layer of the city's dining scene exists and is worth seeking out even at a more accessible level. Several of Miami's established restaurants add DJ sets, extended hours, and special menus specifically for race week — Sexy Fish has run live DJ programming tied to the weekend, and multiple venues launch "race night" programming in partnership with media brands.

If the full Carbone Beach experience isn't realistic for your trip, the honest move is to treat race week as license to book ambitious dinners generally — reservations at Miami's best restaurants get harder during this stretch precisely because of the Carbone Beach-adjacent crowd in town, so plan further ahead than you normally would for any meal that matters to you.`;

const whyItsSpecial = `Most Grand Prix weekends have some version of elevated hospitality attached to them, but Miami's race week dining scene has become something distinct from that — a genuine cultural moment that the city's restaurant and nightlife industry builds entire programming around, independent of whether you're even attending the race itself.

Carbone Beach is the visible tip of it, the event photographed and written about because of who shows up, but the real story is the breadth underneath it: chefs flying in for one-off takeovers, restaurants extending hours and adding DJ sets, media brands launching branded "race night" partnerships. Understanding that this is a whole parallel event, running alongside the actual racing, is what separates visitors who just watch the race from those who experience the full week Miami has built around it.`;

const insiderTips = [
  "If you're not an American Express Centurion or Platinum cardholder, don't rule out Carbone Beach entirely — individual tickets and waitlist access have opened to the general public in past editions once the cardholder window closes, so check the official Carbone Beach booking channel directly rather than assuming it's card-member-only.",
  "Book dinner reservations at Miami's top restaurants well before race week even if you're not chasing a specific pop-up — the city's regular fine-dining scene gets genuinely harder to book during this stretch purely from the volume of visitors in town for the broader event.",
];

const whatToAvoid = `Don't assume Carbone Beach or similar headline pop-ups are bookable the way a normal restaurant reservation is — access has historically run through a card-membership priority window first, and showing up expecting a walk-in or a last-minute booking will almost certainly fail. And don't treat the celebrity-pop-up dining scene as representative of Miami's everyday food culture — this is a specific, temporary, extremely high-end layer that exists for one week a year, not a sample of what dining in the city normally looks or costs like.`;

const practicalInfo = {
  hours: "Race week pop-up dining typically runs Thursday-Sunday of Grand Prix weekend, varying by specific event",
  costRange: "Carbone Beach has run around US$3,000/person in recent editions; other race-week pop-ups and takeovers vary widely from standard restaurant pricing to significant premiums",
  bookingMethod: "Carbone Beach access has prioritized American Express Platinum/Centurion cardholders, with individual tickets and waitlist access opening afterward via the official Carbone Beach site — book well ahead for any race-week dining regardless of venue.",
  website: "https://www.majorfoodgroup.com",
};

const gettingThere = "South Beach, Miami Beach — various locations depending on specific pop-up; most race-week dining events cluster in South Beach and Brickell.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Carbone Beach & Race-Week Dining",
      subtitle: "The $3,000 supper club on the sand, and the whole pop-up dining scene built around race week",
      slug,
      experienceType: "dining",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "South Beach",
      address: "South Beach, Miami Beach, FL",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Carbone Beach format (Major Food Group x American Express, Thursday-Sunday, ~$3,000/person, Amex Platinum/Centurion priority access, past celebrity attendance) sourced from fashionweekdaily.com, boardroom.tv, graziamagazine.com, and themiamiguide.com, cross-checked 17 Oct 2026 — based on 2022-2023 editions, no 2027 confirmation found, flagged as historical pattern not confirmed future programming. Wider race-week dining scene (Aarón Sánchez/Abiaka pop-up, Sexy Fish DJ programming, Family Style Food Festival) sourced from local10.com and browardpalmbeach.com's 2026 coverage. No single-venue Google rating applied — this experience covers a seasonal dining phenomenon across multiple venues, not one rateable place.",
      sport: ["formula_one"],
      moodTags: ["luxury", "nightlife"],
      interestCategories: ["food", "nightlife"],
      pace: "slow",
      physicalIntensity: 1,
      budgetTier: "luxury",
      budgetCurrency: "USD",
      bestSeasons: ["apr", "may"],
      advanceBookingRequired: true,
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
