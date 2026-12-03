import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "5574e929-89a3-49b1-a18e-0c2bd4b1c9c4"; // Sakhir, Bahrain
const EVENT_ID = "07e23597-720b-41e1-b8ff-419e004307ee"; // Bahrain Grand Prix 2027

// Hero image reused from the existing Brazilian GP Paddock Club hero (founder's
// explicit choice, 2 Dec 2026) — already on R2, not re-downloaded/re-uploaded.
const heroImageUrl = "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/brazilian-grand-prix-paddock-club.jpg";

const slug = "f1-hospitality-sakhir-paddock-champions-club-" + Date.now().toString(36);

const bodyContent = `Bahrain International Circuit runs two genuinely different hospitality products above a standard race ticket, and they don't do the same thing. F1 Paddock Club sits directly above the pit lane — the closest hospitality seat in the sport gets to the actual mechanics of a race weekend. Champions Club, sold through F1 Experiences, sits on the opposite side of the circuit entirely, stacked beneath the Beyon Grandstand on the back straight between Turns 10 and 11.

Paddock Club's position is the whole point. Drivers and team personnel walk past at close range during scheduled pit lane walkabouts, and the glass-fronted suite looks straight down onto the garages where cars actually get worked on between sessions. Every Paddock Club pass comes with a grandstand seat included — Main Straight views of the podium and the final corner onto it — so you're not just buying a lounge, you're buying a lounge with a seat attached. Inside: gourmet dining through the day, an open bar, and driver or ambassador appearances that vary by package.

Champions Club trades proximity to the pits for a different kind of seat. It sits beneath the Beyon Grandstand, which spans Turns 7 through 11 — cars come off the tight Turn 10 right into a DRS zone before the fast left-hander that follows, and the grandstand's big screens mean you can follow what's happening elsewhere on the lap rather than just the one corner in front of you. The hospitality package below is all-inclusive for the weekend: food and drink included throughout, an F1 personality or driver Q&A, a guided paddock tour, and a grid walk that comes with a trophy photo.

Both have sold out at Sakhir in recent seasons — BIC's own corporate page has announced sell-outs of its circuit-run lounges and the Champions Club both, in back-to-back years, and Paddock Club pricing for the Bahrain season opener has historically landed near the top of the F1 hospitality calendar given its status as round one. Real seeded 2027 pricing for this race puts the combined Champions Club / Paddock Club tier at roughly US$3,519 to US$7,920 per person for the weekend — a wide range because the two products, and the specific suite or team-branded option within Paddock Club itself, land at genuinely different price points, not one flat hospitality rate.

Neither product currently has 2027 pricing confirmed on the official F1 ticketing hospitality page, which is still running a pre-sale waitlist rather than open sales — F1 Experiences has already listed multiple named 2027 Paddock Club suite options (team-branded suites, a 3-day Club Suite, a Legend Club Suite) without live pricing attached. Treat any number quoted before the official on-sale as a planning guide, not a locked figure.`;

const whyItsSpecial = `A grandstand sells one seat and one view. These two products sell a different kind of Sunday entirely — the Paddock Club version puts you close enough to a real pit lane that the race stops being something you watch and starts being something happening around you; the Champions Club version keeps a genuine grandstand seat underneath the hospitality, so you're not trading the racing itself for the food and the access. The real difference between them isn't "better" and "worse," it's "which part of a Grand Prix weekend actually interests you more" — the mechanics and the paddock, or the racing itself with a proper seat and the hospitality wrapped around it. Bahrain being round one of the season adds something neither Sepang nor a mid-calendar stop can offer: everyone in both rooms is seeing the new cars, the new liveries, and the new grid order for the first time, at the same moment as everyone watching at home.`;

const insiderTips = [
  "Every Paddock Club pass comes bundled with a Main Straight grandstand seat — if you're comparing Paddock Club's real cost against a separate grandstand ticket plus a day pass elsewhere, remember you're not paying for the hospitality on top of a seat you'd otherwise need to buy separately.",
  "Champions Club and Paddock Club sit on opposite sides of the circuit — Champions Club under the Beyon Grandstand covers Turns 7–11 and the run into the back straight, Paddock Club's included seat covers the Main Straight and podium. If the corner you actually want to watch matters more to you than the hospitality itself, let that decide which tier you book, not price alone.",
];

const whatToAvoid = `Don't assume 2026 or 2025 pricing will hold for 2027 — Bahrain's status as the new season opener (and Sakhir's return after relocating to Sepang for one year) has historically pushed demand and pricing for round-one hospitality higher than a mid-season race at the same circuit. Don't book Champions Club expecting pit lane proximity — it's a genuinely different physical location from Paddock Club, on the opposite side of the circuit, and the two are sometimes described loosely online as interchangeable "F1 hospitality" when they are not the same seat, view, or walking distance from the garages.`;

const gettingThere = `See the Getting to Sakhir experience — hospitality guests typically use the same shuttle/taxi routes from Manama as standard ticket holders, though some Paddock Club packages include dedicated parking.`;

const practicalInfo = {
  hours: "Circuit gates and hospitality venues open daily across the Sprint weekend (12–14 Mar 2027); exact hours confirmed closer to the event",
  costRange: "US$3,519–US$7,920 per person (3-day Champions Club/Paddock Club tier, 2027)",
  bookingMethod: "Official F1 ticketing hospitality (ticketing.formula1.com/hospitality/bahrain) is on pre-sale waitlist for 2027 — join it for early access once sales open. F1 Experiences already lists named 2027 Paddock Club suite options and the Champions Club/Beyon package without live pricing. Both tiers have sold out in recent Bahrain seasons, so this isn't a wait-until-closer-to-race-weekend purchase.",
  howToBook: "If you're set on Paddock Club specifically, join the official ticketing.formula1.com waitlist now, not closer to the date — Bahrain is the season opener, and BIC's corporate team has confirmed sell-outs of both its own circuit-run lounges and the F1 Experiences Champions Club in back-to-back recent years, which means the realistic window to actually get a seat is the pre-sale period, before the general public sale even opens. For a specific team-branded Paddock Club suite (there are several named options for 2027, not one generic product), go through F1 Experiences directly rather than the general waitlist — they control suite-level allocation, and the named suites sell independently of the standard Paddock Club package.",
  website: "https://ticketing.formula1.com/hospitality/bahrain/, https://f1experiences.com/2027-bahrain-grand-prix",
  reservationsRequired: true,
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "F1 Hospitality at Sakhir — Paddock Club & Champions Club",
      subtitle: "Two real hospitality tiers above a grandstand ticket — one above the garages, one stacked under a grandstand",
      slug,
      experienceType: "fan_experience",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Bahrain International Circuit",
      address: "Bahrain International Circuit, Gulf of Bahrain Avenue, Umm Jidar, Sakhir, Bahrain",
      heroImageUrl,
      heroImageAlt: "F1 Paddock Club hospitality suite overlooking the pit lane at a Grand Prix weekend",
      heroImageCredit: "Reused from Brazilian Grand Prix Paddock Club hero image",
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote:
        "Sources: ticketing.formula1.com/hospitality/bahrain, f1experiences.com/2027-bahrain-grand-prix (Champions Club Beyon + Paddock Club suite listings), bahraingp.com/corporate-sales/race-hospitality, newsofbahrain.com sell-out coverage. Pricing grounded in real seeded planner_ticket_tier_cost row (tier4, edition_year 2027, \"Champions Club, Paddock Club\", US$3,519-US$7,920) — not independently guessed. No Google Maps rating: multi-venue hospitality concept, not one single rateable place. Researched/seeded 2 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["luxury", "exclusive", "social"],
      interestCategories: ["sport"],
      pace: "moderate",
      physicalIntensity: 1,
      budgetTier: "luxury",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: true,
      availability: "event_only",
      curationTier: "editorial",
      lastVerifiedDate: new Date().toISOString().slice(0, 10),
    })
    .returning({ id: experiences.id, slug: experiences.slug, title: experiences.title, status: experiences.status });

  await db
    .insert(sportingEventExperiences)
    .values({ experienceId: result.id, sportingEventId: EVENT_ID, packRank: null })
    .onConflictDoNothing();

  console.log("\n✓ Experience created successfully");
  console.log("  Title: ", result.title);
  console.log("  ID:    ", result.id);
  console.log("  Slug:  ", result.slug);
  console.log("  Status:", result.status);
  console.log("\n→ Ready to review at: http://localhost:3000/curator/review");
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
