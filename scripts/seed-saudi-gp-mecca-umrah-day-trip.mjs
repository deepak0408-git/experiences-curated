import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah
const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027
const slug = "saudi-gp-mecca-umrah-day-trip-" + Date.now().toString(36);

const bodyContent = `**This experience is for Muslim travelers only.** Entry to Mecca is governed by an absolute, legally enforced ban on non-Muslims — not a cultural preference or a matter of dress or conduct, but a hard entry restriction checked at road checkpoints surrounding the city. Non-Muslim visitors to the Saudi Arabian Grand Prix cannot, under any circumstances, visit Mecca as part of this trip, and should treat Jeddah's own attractions — Al-Balad, the Corniche, the Floating Mosque, the Sculpture Museum — as the destination itself rather than a staging point for Mecca.

For Muslim travelers attending the Grand Prix, Mecca sits roughly 95km from Jeddah, around an hour's drive — genuinely feasible as a day trip around the race weekend. Performing Umrah (the "minor pilgrimage," distinct from Hajj) at Masjid al-Haram requires a Nusuk app permit regardless of visa type: a digital time-slot booking that must be reserved by the traveler themselves, with a QR code scanned at the mosque's entry gates. Multiple independent sources confirm this permit requirement is standing, not seasonal — it applies outside Hajj season just as it does during it.

On the visa question: reporting from several travel-industry sources indicates that tourist eVisa holders from eligible countries can perform Umrah without a separate Umrah visa, provided they register a verified hotel booking on the Nusuk platform and obtain the Umrah permit through the app. This detail comes from secondary travel-industry coverage rather than a primary Saudi government source confirmed directly for this guide — Muslim travelers planning to combine Umrah with the Grand Prix should verify current eligibility and requirements directly via the official Nusuk platform (nusuk.sa) before travel, since visa and permit rules have changed meaningfully in recent years.

One scheduling note worth flagging for the March 2027 race specifically: some 2026-27 season reporting cites a Kingdom entry deadline in late March for that Umrah season window — close enough to the Grand Prix's own 19-21 March 2027 dates that travelers planning to combine both should check the exact current-season dates on Nusuk well before booking flights, rather than assuming the two trips automatically align.`;

const whyItsSpecial = `For the portion of this event's audience who can actually make this trip, combining the Saudi Arabian Grand Prix with Umrah is a genuinely rare pairing — a motorsport weekend and a pilgrimage to Islam's holiest site, roughly an hour apart by road. That's not a combination available anywhere else on the F1 calendar, and it's worth naming explicitly rather than leaving Muslim travelers to piece it together themselves from generic Hajj/Umrah planning content that has nothing to do with the race.

What makes this piece necessary to write carefully is the other side of that same fact: this isn't a generically "nearby attraction" the way a day trip usually works in this pack. It's a legally restricted site, and getting that boundary stated clearly and early protects every non-Muslim reader from planning around something they cannot do, while still giving Muslim travelers the real, useful logistics they'd otherwise have to find elsewhere.`;

const insiderTips = [
  "Book your Nusuk permit slot yourself, as early as you can confirm your travel dates — nobody else can reserve it on your behalf, and slots can fill during busy periods.",
  "If combining this with the Grand Prix specifically, check the current Umrah season's exact entry/exit deadlines on nusuk.sa before finalizing flights — season windows and deadlines have shifted from year to year.",
];

const whatToAvoid = `Non-Muslim travelers: do not attempt to visit Mecca under any circumstances — this is a legally enforced entry ban checked at checkpoints, not a soft recommendation, and applies regardless of how the trip is framed or who's traveling with you. Don't treat the eVisa-covers-Umrah detail as settled without checking it yourself — it's sourced here from travel-industry reporting, not a primary government source, and visa/permit rules around Umrah have changed significantly in recent seasons.`;

const practicalInfo = {
  address: "Masjid al-Haram, Mecca, Saudi Arabia (~95km / ~1 hour drive from Jeddah)",
  website: "https://www.nusuk.sa",
  bookingMethod: "Nusuk app permit required for all Umrah pilgrims regardless of visa type; book your own time slot directly",
};

const gettingThere = "~95km / approximately 1 hour by car from Jeddah. Muslim travelers only — entry to Mecca is legally restricted to Muslims and enforced at road checkpoints.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Mecca / Umrah Day Trip — For Muslim Travelers Only",
      subtitle: "An hour from Jeddah via Nusuk permit — non-Muslim travelers cannot enter Mecca under any circumstances",
      slug,
      experienceType: "day_trip",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      address: "Mecca, Saudi Arabia",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote:
        "Added 13 Dec 2026 per explicit founder request, with the mandatory non-Muslim entry restriction framed prominently at the top of bodyContent per founder direction — not buried, not a footnote. Non-Muslim entry ban confirmed via multiple sources (Kenyan embassy advisory re-cited in nation.africa coverage; general Saudi travel-advisory coverage) as an absolute, checkpoint-enforced restriction, not a soft recommendation. Nusuk permit requirement and distance/drive-time confirmed via haj.gov.sa's own Umrah Visit Guide PDF plus multiple independent travel-industry sources (blog.wego.com, gulfnews.com). The eVisa-without-separate-Umrah-visa claim is explicitly flagged in-copy as sourced from secondary travel-industry reporting (blog.wego.com, trip.com), not a primary Nusuk/government source — readers are directed to verify directly via nusuk.sa. Season entry/exit deadline dates (cited in some sources as 1 June 2026 Makkah-entry opening, 9 Mar/23 Mar/7 Apr 2027 visa/entry/departure deadlines) are inconsistent across sources and deliberately NOT stated as fixed fact in body copy — flagged only as a reason to check current dates, not presented as settled. Verified 13 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["religious", "pilgrimage"],
      interestCategories: ["culture", "religious"],
      pace: "moderate",
      physicalIntensity: 2,
      budgetTier: "moderate",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: true,
      availability: "perennial",
      curationTier: "editorial",
      lastVerifiedDate: "2026-12-13",
    })
    .returning({ id: experiences.id, slug: experiences.slug, title: experiences.title, status: experiences.status });

  await db.insert(sportingEventExperiences)
    .values({ experienceId: result.id, sportingEventId: EVENT_ID })
    .onConflictDoNothing();

  console.log("\n✓ Experience created successfully");
  console.log("  Title: ", result.title);
  console.log("  ID:    ", result.id);
  console.log("  Slug:  ", result.slug);
  console.log("  Status:", result.status);
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
