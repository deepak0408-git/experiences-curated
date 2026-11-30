import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-south-beach-stay-" + Date.now().toString(36);

const bodyContent = `South Beach is race week's default address, and it earns that status for reasons that have nothing to do with the circuit itself — it's roughly 30-45 minutes from Hard Rock Stadium depending on traffic, which is not close, but it's where the evening side of Grand Prix weekend actually happens. Fan Fest, beachfront parties, the restaurant pop-ups and celebrity-chef takeovers that define Miami race week culture all cluster here, not in Miami Gardens. If your plan includes race days and genuinely wants the nightlife and energy around them, South Beach is the base that puts you inside that, rather than driving in from elsewhere.

Loews Miami Beach Hotel is the pick for anyone wanting a full-service, oceanfront resort base without needing to leave the property for amenities. It's a large, well-run beachfront hotel directly on Collins Avenue, with multiple pools, a private beach club setup, and the kind of scale that handles race-week demand smoothly rather than straining under it. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=488698211093404342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

The Betsy Hotel is the opposite kind of pick — a 61-room boutique property right on Ocean Drive, across the street from the beach, with a genuinely distinct character (a restored 1942 building with a literary, old-Miami design sensibility) that the larger resort chains don't offer. It's smaller, which means it books out faster for race week, but it rewards anyone who wants a boutique stay with real personality over a bigger hotel's efficient anonymity. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=2565928008351548485&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

Whichever you choose, book early. South Beach hotel rates during race week run well above normal Miami pricing, and the properties with genuine race-week programming — official watch parties, partnered transport, extended happy hours — tend to be the first to sell out, often months ahead of the event itself.`;

const whyItsSpecial = `Choosing where to stay for a Grand Prix usually comes down to proximity to the track. Miami complicates that logic, because the circuit itself sits in a part of the city with limited evening life of its own, while South Beach — a genuine 30-45 minute remove from the actual racing — is where the rest of race week's culture actually happens.

That tradeoff is worth making deliberately rather than by default. South Beach costs you commute time on race days; it gives you the Fan Fest energy, the beachfront parties, and the restaurant scene that a lot of people flying in for Miami GP are actually coming for as much as the race itself. Understanding that this is a genuine choice, not just "the closest good hotels," changes how you weigh it against quieter alternatives like Key Biscayne or Brickell.`;

const insiderTips = [
  "Book 4-6 months ahead if a South Beach stay matters to you — race-week rates and availability tighten noticeably earlier here than in quieter neighbourhoods like Key Biscayne or Brickell, since this is where most out-of-town fans default to first.",
  "If getting to the circuit on time matters more to you than proximity to Fan Fest, check your specific hotel's distance from the nearest Brightline connection (Aventura) rather than assuming all South Beach addresses are equally convenient — the neighbourhood is large, and some pockets add real extra time to the shuttle route.",
];

const whatToAvoid = `Don't book a South Beach hotel assuming it's close to the circuit — it's genuinely 30-45 minutes away even without race traffic, and treating it as a convenient track-side base rather than the nightlife-and-atmosphere base it actually is will leave you frustrated by the commute. And don't wait until a month or two before the race to book here if budget matters — South Beach hotel rates during Grand Prix week are a significant multiple of normal pricing, and waiting means choosing from whatever's left at whatever price remains, not a genuine comparison shop.`;

const practicalInfo = {
  hours: "Standard hotel check-in 3-4pm, check-out 11am-12pm — confirm with your specific property, as race-week policies occasionally shift",
  costRange: "US$400-900+/night during race week depending on property and room type, a significant premium over standard South Beach rates",
  bookingMethod: "Book directly through each hotel's own site for the best cancellation flexibility during a high-demand week, or compare via Booking.com.",
  website: "https://www.loewshotels.com/miami-beach-hotel, https://thebetsyhotel.com",
};

const gettingThere = "30-45 minutes from Hard Rock Stadium by car depending on traffic; no direct Brightline connection from South Beach itself — most guests connect via rideshare to the Aventura shuttle route, see the Getting to Hard Rock Stadium experience elsewhere in this pack.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "South Beach — Race Week's Main Address",
      subtitle: "Furthest from the circuit, closest to everything else race week is actually about",
      slug,
      experienceType: "accommodation",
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
      editorialNote: "Multi-venue experience — Loews Miami Beach Hotel (4.5/10,545 reviews, place id ChIJ31A585q02YgRtlqXCm80yAY) and The Betsy Hotel (4.6/2,387 reviews, place id ChIJq6rYZ5C02YgRRQQFwe0BnCM) ratings via Google Places API (New) searchText, 17 Oct 2026. South Beach as default race-week base, 30-45min circuit distance, and nightlife/Fan Fest clustering sourced from blacklane.com and resident.com's Miami GP guides. Hotel property details from thepointsguy.com, thehotelguru.com, and each hotel's own site. MULTI_VENUE_RATINGS entry required in app/experience/[slug]/page.tsx with venueCount: 2 — pending, see pack-build status.",
      sport: ["formula_one"],
      moodTags: ["luxury", "high-energy"],
      interestCategories: ["sport", "nightlife"],
      pace: "moderate",
      physicalIntensity: 1,
      budgetTier: "splurge",
      budgetCurrency: "USD",
      bestSeasons: ["apr", "may"],
      advanceBookingRequired: true,
      availability: "event_adjacent",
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
