import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

// Founder caught both multi-venue dining experiences in this batch had ZERO
// inline Google rating links and no MULTI_VENUE_RATINGS registry entry,
// despite ratings being researched and recorded in editorialNote all along
// — the actual surfacing mechanism (inline [See live rating...] links +
// registry entry) was simply never added. Fixed 13 Dec 2026.

const SEAFOOD_SLUG = "saudi-gp-corniche-seafood-dining-mxli5fdq";
const seafoodBody = `Jeddah's Corniche carries one of the Gulf's strongest seafood dining scenes, with three very different restaurants worth naming specifically for a race-weekend visit.

**Twina Seafood — Corniche Alhamra** is the casual, local favourite of the three — a genuine neighbourhood seafood spot just off the Corniche with waterfront views. The format is pick-your-own: choose your fish or shellfish straight from the display, then choose how it's cooked. Hammour and najel are the two local catches most worth ordering, done charcoal-grilled with rice in the Hejazi sayadiya style; stuffed lobster and a shrimp béchamel also turn up repeatedly in local recommendations. It's a relaxed, unpretentious room rather than a formal dining experience, and ordering this way is part of the appeal. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=17993259328387864665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

**Fish Market at InterContinental Jeddah** sits at the other end of the formality scale — a proper fine-dining room on the hotel's mezzanine floor with live cooking stations, and genuinely useful for race weekend specifically: its indoor and outdoor seating overlooks both the Red Sea and the Jeddah Corniche Circuit itself, making it one of the few restaurants in the city where you can watch the track from your table. The format is similar to Twina's — select your catch of the day, shrimp, or shellfish and choose poached, grilled, or stir-fried — but the standout dishes here run more composed: hammour baked in banana leaf, grilled sea bream, and grilled tiger prawns are the three most frequently singled out by regulars, alongside a fish soup worth ordering as a starter and a live sushi station running alongside the seafood counter. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=331237701227070829&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

**Alieia**, at the Mövenpick Jeddah Al Nawras, is a different proposition again — a Greek and Mediterranean seafood restaurant that flies in fresh fish from Greece twice a week (sea bream, sea bass, Dover sole alongside grilled octopus), set directly on the Red Sea with a reputation for standout sunset views. It reads as a hidden Greek island restaurant transplanted to Ash Shati rather than a typical Jeddah seafood house. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=5621934768749461866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

Reservations matter at all three during race week — demand across Jeddah's dining scene spikes noticeably with the influx of international visitors.`;

const CHEF_SLUG = "saudi-gp-chef-driven-dining-mxli6otv";
const chefBody = `Beyond the Corniche's seafood scene, Jeddah has developed a genuinely serious chef-driven dining circuit, anchored by three restaurants in very different registers.

**Kuuru**, on Al Malik Road in Al Khalidiyyah (inside the Leylaty restaurant complex), is the standout here — a Nikkei (Japanese-Peruvian) restaurant from chefs Eddie Castro and Kenji Sarco that ranked No.6 on the Middle East & North Africa's 50 Best Restaurants list, a genuinely significant regional credential rather than a hotel-brochure claim. Start with the three-ceviche Nikkei platter, then move to the nigiri tasting — a five-piece sequence presented by the Itamae chef, built around standouts like truffle-finished nigiri and langostino. The Wagyu Tartare and the Kuuru Slider (wagyu elevated with ají amarillo truffle sauce) are the two most-recommended mains, and the signature vanilla cheesecake is the dessert worth saving room for. It's the kind of destination restaurant that would justify a trip on its own merits in any city, race weekend or not. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=7366460134265548057&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

**Rasoi by Vineet**, at 8749 Hail Street in Al Andalus (inside the Mövenpick Hotel Tahlia Jeddah), is an upscale Indian restaurant whose menu leans into genuine fusion rather than a standard Indian-restaurant menu transplanted abroad. The Malai Lobster is the restaurant's own highest-priced starter and its clearest signature; Raan Cigar Keema and Chicken Habibi (a tikka built with zaatar and black olives, explicitly blending Indian and Saudi technique) are the two dishes most consistently singled out by regulars. Nawabi Chops — lamb crusted in pistachio and rose petal over saffron mash — and the Chocomosa (chocolate samosas) round out the kitchen's reputation for genuinely distinctive, not-quite-traditional Indian cooking. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=12344056514710072847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

**Habsburg**, inside Rosewood Jeddah on Corniche Street, is the longest-established of the three — an institution among Jeddah's fine-dining scene, favoured by locals for special occasions rather than purely a visitor spot. It's renowned specifically for traditional lamb dishes and European-style game, including paper-thin, air-dried and cured venison — a genuinely unusual menu register for the city, and a useful signal for anyone wanting a sense of how Jeddah's own residents dine at the top end. Its exact offerings shift with seasonal and themed menus (Ramadan, Eid, occasional guest chef nights), so treat the lamb/game core as the constant and ask what's currently running. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=7168746914808401878&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

All three sit well outside the typical "hotel restaurant for tourists" category and reward booking ahead, especially given the citywide dining demand spike during race week.`;

const editorialNoteAppend =
  " Inline Google rating links added 13 Dec 2026 — founder caught this multi-venue experience had zero inline rating links and no MULTI_VENUE_RATINGS registry entry despite ratings being recorded in this editorialNote all along; the actual surfacing mechanism was never added. cids re-confirmed fresh via Places API 13 Dec 2026, matching previously recorded ratings.";

async function applyFix(slug, bodyContent) {
  const [existing] = await db
    .select({ editorialNote: experiences.editorialNote })
    .from(experiences)
    .where(eq(experiences.slug, slug));

  if (!existing) {
    console.error("No experience found with slug:", slug);
    return;
  }

  const [result] = await db
    .update(experiences)
    .set({
      bodyContent,
      editorialNote: (existing.editorialNote || "") + editorialNoteAppend,
      lastVerifiedDate: "2026-12-13",
    })
    .where(eq(experiences.slug, slug))
    .returning({ title: experiences.title });

  console.log("✓ Updated:", result.title);
}

try {
  await applyFix(SEAFOOD_SLUG, seafoodBody);
  await applyFix(CHEF_SLUG, chefBody);
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
