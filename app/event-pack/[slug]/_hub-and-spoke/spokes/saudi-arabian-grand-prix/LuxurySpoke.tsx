import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "luxury";

// Premium Hospitality and Paddock Club moved here from Tickets per founder
// instruction, 13 Dec 2026 — this is now their one real home, matching
// EXPERIENCE_TO_SPOKE_BY_EVENT. Real seeded 2027 tier4 pricing
// (US$3,141-10,579). Premium transit and off-circuit luxury sections
// researched 13 Dec 2026: no Blacklane route to the circuit itself was
// confirmed (unlike Bahrain's circuit-named route), so this is stated
// honestly as a general Jeddah airport/city chauffeur service, not a
// circuit-specific one. Kaia (Shangri-La's seasonal winter rooftop,
// already covered in Hotels) and Soleil Rooftop (Rosewood, also already
// covered in Hotels) are the two real off-circuit luxury venues found.
// 14 Dec 2026: moved "Real pricing" plus every section below it (Premium
// transit, Where a luxury-minded fan goes off-circuit, One new
// luxury-hotel fact, Pairing it with a stay) behind the paywall — only the
// two hospitality experience cards themselves stay free now. ctaCopy
// updated to match what's actually still free vs. gated.
export default async function LuxurySpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;
  const premiumHospitality = linkedExperiences.find((e) => e.slug.includes("saudi-gp-premium-hospitality-"));
  const paddockClub = linkedExperiences.find((e) => e.slug.includes("saudi-gp-paddock-club-"));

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
      h1="Paddock Club above the garages, or Premium Hospitality's local lounge — which tier?"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      ctaCopy="Both real hospitality tiers are free above. Buy the full Event Guide to unlock the real 2027 per-person pricing for each, premium transit options, where a luxury-minded fan actually goes off-circuit, our direct verdict on which tier fits your trip, what we'd skip spending on even at this budget level, and this same level of tactical detail across all 12 guides."
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        A grandstand seat sells one view. Jeddah Corniche Circuit runs two genuinely different hospitality products
        above that — F1 Paddock Club, sitting above the team garages with the closest access to the actual mechanics
        of a race weekend, and Premium Hospitality, a locally-run lounge option in a separate zone near Turns 21-22.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {paddockClub && <SpokeExperienceCard eventSlug={eventSlug} experience={paddockClub} isPro={isPro} />}
        {premiumHospitality && <SpokeExperienceCard eventSlug={eventSlug} experience={premiumHospitality} isPro={isPro} />}
      </div>

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-6">
            <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Real pricing</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Real 2027 pricing puts the combined Premium Hospitality / Paddock Club tier at roughly
              US$3,141-10,579 per person for the weekend — a wide range because the two products, and the specific
              package within Paddock Club itself, land at genuinely different price points, not one flat hospitality
              rate. Neither tier serves alcohol — Saudi Arabia&apos;s nationwide dry-country policy applies identically
              across every hospitality tier, with no exceptions.
            </p>
          </div>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Premium transit</p>
          <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-6">
            <p className="text-sm text-[#A3A3A3] leading-6">
              Blacklane, the international chauffeur service, confirms airport and city chauffeur coverage in Jeddah,
              including flight-tracked pickups at King Abdulaziz International Airport with a complimentary wait window
              — a real, bookable option for arrival and city transfers. No dedicated Blacklane route to the circuit
              itself is confirmed (unlike some other race weekends on the calendar), so request a direct quote for a
              circuit transfer specifically rather than assuming a published route exists. Cross-reference the Getting
              There guide for the general-fan route — a private chauffeur is the premium alternative to that, not a
              replacement for understanding the circuit&apos;s own access patterns.
            </p>
          </div>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Where a luxury-minded fan goes off-circuit</p>
          <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-6">
            <p className="text-sm text-[#A3A3A3] leading-6 mb-3">
              Kaia, Shangri-La Jeddah&apos;s open-air rooftop terrace (already covered in the Hotels guide), runs with a
              genuine panorama of the Jeddah Corniche and the Red Sea — note it&apos;s seasonal, open for the winter
              season only, which should cover a March race weekend but is worth confirming directly before you go.
            </p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Soleil Rooftop at Rosewood Jeddah (also covered in Hotels) is the other real option — a panoramic,
              international-fusion-menu space above the hotel&apos;s all-day Habsburg restaurant, genuinely worth a
              sunset visit independent of staying there.
            </p>
          </div>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">One new luxury-hotel fact</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            Waldorf Astoria Jeddah - Qasr Al Sharq&apos;s top suite, the Qasr Al Sharq Suite (already covered in the
            Hotels guide), runs to 10,764 square feet with its own kitchen and private health club — a genuinely
            different tier of stay from even the hotel&apos;s own standard suites, not just a bigger room with a better
            view.
          </p>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Pairing it with a stay</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            For a trip built entirely around luxury, pair either hospitality tier with one of the three circuit-side
            hotels rather than a city base — no commute at all between a full hospitality day and a genuine five-star
            room. See the{" "}
            <a href={`/event-pack/${eventSlug}/hotels`} className="text-[#AAFF00] hover:text-[#BBFF33] underline">
              Where to Stay guide
            </a>{" "}
            for the full breakdown.
          </p>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Which tier we&apos;d pick</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            If the mechanics and the paddock genuinely interest you more than the racing itself, Paddock Club is the
            right call — it sits directly above the team garages, the closest hospitality seat in the sport gets to
            the actual mechanics of a race weekend. Premium Hospitality is the better fit if you want a genuinely
            local, lower-key lounge experience in a different zone of the circuit, at a real step down in price.
          </p>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What we&apos;d actually skip</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            Don&apos;t book a private chauffeur for every day of the weekend assuming it saves real time — ride-hail
            apps run the Corniche route reliably outside the worst race-day congestion, and a chauffeur mainly buys
            comfort and a fixed price, not a meaningfully faster trip; save it for race-day arrival and departure
            specifically, when traffic and parking are genuinely worth avoiding.
          </p>

          {paddockClub?.practicalInfo?.website && (
            <a
              href={paddockClub.practicalInfo.website.split(",")[0].trim()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 rounded-sm bg-[#AAFF00] text-black text-xs font-black hover:bg-[#BBFF33] transition-colors"
            >
              Official Saudi Arabian GP hospitality →
            </a>
          )}
        </div>
      )}
    </SpokeShell>
  );
}
