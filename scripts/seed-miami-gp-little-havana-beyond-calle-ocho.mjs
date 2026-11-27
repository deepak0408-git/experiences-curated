import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-little-havana-beyond-calle-ocho-" + Date.now().toString(36);

const bodyContent = `Calle Ocho's coffee and cigar shops get the attention, but a few blocks and side streets away sit the landmarks that actually explain why Little Havana carries the weight it does for Miami's Cuban exile community — history you can walk through in an hour that most race-week visitors never see.

The Tower Theater is the clearest starting point. Built in 1926 and remodeled into an Art Deco movie palace in 1931, its steel spire was literally one of the first things Cuban refugees saw when mass migration to the neighbourhood began in 1959 — it became a genuine landmark of arrival. For years afterward, the theater played a specific, practical role in the community: many Cuban exiles learned English by watching American films with Spanish subtitles here, a detail that turns a simple movie house into a real piece of immigrant history. It's now run by Miami Dade College and hosts the Gems Film Festival, keeping it active rather than preserved as a static monument. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=9647224460712442207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

Cuban Memorial Boulevard, running along SW 13th Avenue between 8th Street and Coral Way, is Little Havana's most direct memorial space — a median filled with small sculptures by Tony Lopez, installed in 1972, honoring the Cuban fighters of the 1961 Bay of Pigs Invasion. The surrounding walls carry further tributes to major figures in Cuban history, José Martí and Antonio Maceo among them. This isn't a subtle or implied memorial; it's a direct, deliberately placed tribute in the middle of the neighbourhood's daily foot traffic.

For something lighter, the Paseo de las Estrellas on 8th Street is Little Havana's own version of a Hollywood Walk of Fame, a sidewalk set with stars honoring Cuban and Latin American celebrities — musicians, actors, cultural figures whose names carry real weight in the community even if they're less familiar to visitors from outside it. Combined with the neighbourhood's broader mural scene, which draws directly on Cuban and Latin American pop culture rather than generic street art themes, it rounds out a walk that goes well beyond coffee and dominoes.`;

const whyItsSpecial = `It's easy to visit Little Havana, get a cafecito, watch a few minutes of dominoes, and leave thinking you've seen the neighbourhood. The Tower Theater and Cuban Memorial Boulevard are what's missing from that version — the actual historical weight behind why this specific stretch of Miami became the geographic center of an entire community's exile experience.

A steel-spired movie palace that taught a generation of refugees English through subtitled films, and a median garden of sculptures honoring men who fought and died in a failed 1961 invasion, are not incidental details. They're the difference between visiting a neighbourhood that happens to have good Cuban food and actually understanding why that food, that coffee, and that community exist exactly here, in this specific configuration, rather than anywhere else in Miami.`;

const insiderTips = [
  "Check the Tower Theater's current film and event schedule before you visit — it's an active cultural venue, not a museum, so there's sometimes a genuine screening or Gems Film Festival event worth timing your visit around rather than just viewing the building from outside.",
  "Walk Cuban Memorial Boulevard slowly and read the individual plaques rather than just noting the sculptures from a distance — the specific names and dedications tell a more complete story than the boulevard's general appearance suggests at a glance.",
];

const whatToAvoid = `Don't treat Cuban Memorial Boulevard as a quick photo stop on the way to somewhere else — it's a genuine memorial to people who died in a real historical event, and walking through quickly without engaging with what it actually commemorates misses the entire point of why it's there. And don't assume the Tower Theater is purely a historic facade to photograph from outside — it's a working cultural venue with an active film festival and screening schedule, so check what's actually showing before assuming there's nothing to do there beyond admiring the building.`;

const practicalInfo = {
  hours: "Tower Theater: check current film/event schedule directly. Cuban Memorial Boulevard and Paseo de las Estrellas: outdoor, accessible during daylight hours.",
  costRange: "Free to walk Cuban Memorial Boulevard and Paseo de las Estrellas; Tower Theater screening/event tickets vary by program",
  bookingMethod: "No booking required for the outdoor memorial sites; check Tower Theater's site for current film screenings and festival tickets.",
  website: "https://www.mdc.edu/towertheater, https://www.miamiandbeaches.com/things-to-do/history-and-heritage/12-historic-sites-in-little-havana",
};

const gettingThere = "Tower Theater: 1508 SW 8th St. Cuban Memorial Boulevard: SW 13th Ave between 8th St and Coral Way. Both in Little Havana, roughly 25-35 minutes from Hard Rock Stadium by car.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Little Havana — Beyond Calle Ocho",
      subtitle: "The Tower Theater's steel spire, a Bay of Pigs memorial, and Little Havana's own Walk of Fame",
      slug,
      experienceType: "cultural_site",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Little Havana",
      address: "1508 SW 8th St, Miami, FL 33135",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Multi-venue cultural experience — Tower Theater (4.6/829 reviews via Google Places API (New), 17 Oct 2026, place id ChIJLYpguPC22YgRX3k5qYjT4YU) serves as the single top-level rated anchor venue; Cuban Memorial Boulevard and Paseo de las Estrellas are outdoor public memorial/commemorative spaces without individual commercial ratings, so no MULTI_VENUE_RATINGS registry entry needed — Tower Theater's standard single-venue rating fields apply. History (1926 build, 1931 Art Deco remodel, 1959 Cuban refugee arrival landmark, English-via-subtitled-films role, Miami Dade College/Gems Film Festival), Cuban Memorial Boulevard (1972 Tony Lopez sculptures, 1961 Bay of Pigs dedication, José Martí/Antonio Maceo tributes), and Paseo de las Estrellas sourced from miamiandbeaches.com's '12 Historic Sites in Little Havana' and historicpreservationmiami.com, cross-checked 17 Oct 2026. Deliberately distinct content from the Calle Ocho/Versailles/El Titan de Bronze experience elsewhere in this pack — no overlap in venues or facts.",
      sport: ["formula_one"],
      moodTags: ["cultural"],
      interestCategories: ["culture", "history"],
      pace: "slow",
      physicalIntensity: 2,
      budgetTier: "free",
      budgetCurrency: "USD",
      bestSeasons: ["apr", "may"],
      advanceBookingRequired: false,
      availability: "perennial",
      curationTier: "editorial",
      lastVerifiedDate: "2026-10-17",
      googleMapsRating: "4.6",
      googleMapsReviewCount: 829,
      googleMapsUrl: "https://maps.google.com/?cid=9647224460712442207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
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
