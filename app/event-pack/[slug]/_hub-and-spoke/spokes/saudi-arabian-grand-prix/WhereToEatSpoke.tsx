import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "where-to-eat";

// 2 real, seeded dining experiences cover Jeddah's two directions: Corniche
// seafood (Twina, Fish Market, Alieia) and chef-driven dining (Kuuru, Rasoi
// by Vineet, Habsburg). Signature dishes for all 6 restaurants sourced and
// verified earlier this session (see project_saudi_arabian_gp_2027_remaining_
// experiences memory). Alcohol section states Saudi Arabia's nationwide dry
// status plainly — genuinely different from Bahrain/Qatar's licensed-venue
// model, never softened or implied otherwise.
// "Eating inside the circuit" and "Cheap eats" added 14 Dec 2026 — the
// gated section previously only covered the two fine/chef-driven dining
// experiences and missed both race-day circuit food and budget options
// entirely. In-circuit facts (two fan villages, food-truck/stall mix,
// SAR 40-80/USD 10-20 per meal, no outside food allowed, non-alcoholic only)
// sourced to houseofsaud.com/travel/saudi-f1-guide/ and
// gpdestinations.com/trackside-saudi-arabian-grand-prix/ (both read directly,
// 14 Dec 2026) — no official F1/circuit vendor list exists, so no specific
// stall names are claimed, only the general food-truck/stall categories both
// sources independently confirm. Cheap-eats picks (Al Baik, Al-Balad mandi,
// roadside foul/falafel, Palm Beach shawarma) sourced to
// listmag.com/en/eat-drink/casual/best-budget-places-to-eat-in-jeddah (read
// directly, 14 Dec 2026) — prices given only where that source states them;
// not fabricated or estimated elsewhere. Built 13 Dec 2026.
export default async function WhereToEatSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;
  const corniche = linkedExperiences.find((e) => e.slug.includes("saudi-gp-corniche-seafood-dining-"));
  const chefDriven = linkedExperiences.find((e) => e.slug.includes("saudi-gp-chef-driven-dining-"));

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      eventName="Saudi Arabian Grand Prix"
      status="teaser"
      h1="Corniche seafood, or Jeddah's chef-driven dining scene"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      ctaCopy="Both real directions are free above. Buy the full Event Guide to unlock each restaurant's actual signature dish — not just the name — plus what's genuinely available to eat inside the circuit itself on race day, real budget/cheap-eats picks for the rest of the trip, and our direct verdict on how to split six real restaurants across a race weekend."
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Jeddah&apos;s dining scene splits cleanly into two directions worth knowing before you book anything:
        Corniche waterfront seafood, from a genuine local pick-your-own-fish spot to a fine-dining room with a
        literal view of the circuit, and a genuinely serious chef-driven scene one step beyond that — including a
        MENA 50 Best-ranked restaurant.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {corniche && <SpokeExperienceCard eventSlug={eventSlug} experience={corniche} isPro={isPro} />}
        {chefDriven && <SpokeExperienceCard eventSlug={eventSlug} experience={chefDriven} isPro={isPro} />}
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Alcohol — there isn&apos;t any</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-sm text-[#A3A3A3] leading-6">
          Unlike Bahrain or Qatar, Saudi Arabia is a dry country nationwide — a prohibition with no race-weekend
          exception, covering restaurants, hotels, and hospitality suites including Paddock Club alike. There&apos;s
          no licensed-venue workaround to look for here; reset expectations around this specifically if you&apos;re
          used to F1&apos;s usual hospitality culture elsewhere on the calendar.
        </p>
      </div>

      {isUnlocked && (
        <div className="mt-2">
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            Of the six real restaurants across both experiences, here&apos;s the one dish worth ordering at each —
            not just the restaurant name, the actual thing to point at on the menu.
          </p>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Corniche seafood</p>
          <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-4">
            <p className="text-sm font-bold text-white mb-1">Twina Seafood</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Pick hammour or najel straight from the display, charcoal-grilled with rice in the Hejazi sayadiya
              style — the local-catch order that defines this spot.
            </p>
          </div>
          <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-4">
            <p className="text-sm font-bold text-white mb-1">Fish Market at InterContinental Jeddah</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Hammour baked in banana leaf, or the grilled tiger prawns — order the fish soup as a starter while you
              wait, and ask for a table with the circuit view if you&apos;re here on race weekend specifically.
            </p>
          </div>
          <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
            <p className="text-sm font-bold text-white mb-1">Alieia</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Greek and Mediterranean, not generic Red Sea seafood — the fish is flown in from Greece twice weekly.
              Book a window table and arrive at least an hour before sunset if the view is the point of going.
            </p>
          </div>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Chef-driven dining</p>
          <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-4">
            <p className="text-sm font-bold text-white mb-1">Kuuru</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Start with the three-ceviche Nikkei platter, then the five-piece nigiri tasting — the Wagyu Tartare and
              vanilla cheesecake are the two most-recommended closers. Book 2-4 weeks out; this is a genuinely
              hard-to-get table.
            </p>
          </div>
          <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-4">
            <p className="text-sm font-bold text-white mb-1">Rasoi by Vineet</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Malai Lobster — the restaurant&apos;s own highest-priced starter and clearest signature. Chicken Habibi
              (a tikka blending Indian and Saudi technique) and the Chocomosa dessert are the two other dishes
              regulars return for.
            </p>
          </div>
          <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
            <p className="text-sm font-bold text-white mb-1">Habsburg</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Renowned specifically for traditional lamb dishes and European-style game, including paper-thin,
              air-dried cured venison — an institution among Jeddah&apos;s fine-dining scene, favoured by locals for
              special occasions. Ask what&apos;s currently running; its exact offerings shift with seasonal menus.
            </p>
          </div>

          <div className="pt-10 border-t border-[#2A2A2A] mb-8">
            <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Eating inside the circuit</p>
            <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5">
              <p className="text-sm text-[#A3A3A3] leading-6">
                No outside food or drink is allowed in (baby food excepted), so on race day you&apos;re eating from
                the circuit&apos;s own two fan villages — one behind the Main Grandstand opposite the pits, the
                other near the Central Grandstands around Turns 7-10. Both run a genuine mix of food trucks and
                stalls: Saudi street food (shawarma, falafel, mandi rice) alongside international options (burgers,
                pizza, Asian noodles). Expect to pay roughly SAR 40-80 (US$10-20) a meal — circuit pricing, not
                city pricing. Every drink on offer is non-alcoholic, same as everywhere else in the country; water is
                genuinely essential given the afternoon heat before the night session. Gates open 3-4 hours before
                the first session, which is the real window to eat before a grandstand seat without missing track
                action.
              </p>
            </div>
          </div>

          <div className="pt-10 border-t border-[#2A2A2A] mb-8">
            <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Cheap eats</p>
            <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5">
              <p className="text-sm text-[#A3A3A3] leading-6">
                For the rest of the trip, Jeddah&apos;s budget scene is genuinely good, not just a fallback.{" "}
                <strong className="text-white font-bold">Al Baik</strong> — the Kingdom&apos;s own fried-chicken
                chain, with branches across the city including on the Corniche — is the easy, reliably cheap pick
                most locals grew up on. <strong className="text-white font-bold">Al-Balad&apos;s</strong> old town
                is the better find: genuinely great-value, old-style restaurants doing mandi (Al Shadwi slow-cooks
                meat in an underground pit; Baeissa does goat-head mandi), plus kabsa, falafel wraps, hummus, and
                ful medames at prices the fine-dining side of this guide simply doesn&apos;t touch. For a quick
                shawarma between stops, <strong className="text-white font-bold">Palm Beach</strong> runs several
                branches open roughly 7am-2am — cheap, cheerful, and reliably good. The{" "}
                <strong className="text-white font-bold">Central Fish Market</strong> is the budget seafood route
                too: pick your own catch at prices typically lower than a supermarket, then pay roughly SAR 15/kg
                to have it cooked on-site.
              </p>
            </div>
          </div>

          <div className="pt-10 border-t border-[#2A2A2A]">
            <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What we&apos;d actually do</p>
            <p className="text-sm text-[#A3A3A3] leading-7">
              Book Kuuru the moment your race-weekend dates are confirmed — its booking difficulty is rated
              near-impossible by local diners, and 2-4 weeks is a floor, not a ceiling. Fish Market is the one to
              book specifically for a race-weekend evening if a circuit view with your meal appeals — request
              outdoor seating, since the sightline depends on which section you&apos;re seated in.
            </p>
          </div>
        </div>
      )}
    </SpokeShell>
  );
}
