import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus, isSpokeUnlocked } from "../../_lib/getSpokeData";
import { getMiniPackPricing } from "@/lib/packPricing";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "hotels";

// 3 real, seeded accommodation experiences cover Jeddah's actual choice: the
// Corniche circuit-side luxury cluster (The Jeddah EDITION, Shangri-La
// Jeddah, Waldorf Astoria Jeddah), the city-base alternative a short
// ride-hail away (Rosewood Jeddah, Radisson Blu Jeddah Corniche), and budget
// (ibis Jeddah Malik Road). No real Booking.com affiliate links exist yet
// for any of these 6 named hotels — per CLAUDE.md's affiliate-link rule,
// Claude never constructs one; each hotel's real official-site link (via
// SpokeExperienceCard's linked experience page, which already carries each
// hotel's real website in practicalInfo) is used instead of a fabricated
// booking link. Built 13 Dec 2026.
export default async function HotelsSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, justPurchasedProductType, isPro, purchasedProductTypes } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = isSpokeUnlocked(SPOKE_ID, { hasPurchased, purchasedProductTypes });
  const miniPack = getMiniPackPricing(eventSlug)?.hotels;
  const miniPackOption = miniPack
    ? { ...miniPack, productType: "hotels_guide" as const, owned: purchasedProductTypes.has("hotels_guide") }
    : undefined;

  const circuitSide = linkedExperiences.find((e) => e.slug.includes("saudi-gp-circuit-side-luxury-stays-"));
  const cityBase = linkedExperiences.find((e) => e.slug.includes("saudi-gp-staying-in-jeddah-city-base-"));
  const budget = linkedExperiences.find((e) => e.slug.includes("saudi-gp-budget-stay-ibis-malik-road-"));

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      justPurchasedProductType={justPurchasedProductType}
      eventName="Saudi Arabian Grand Prix"
      status="teaser"
      h1="Circuit-side luxury, city-base value, or budget — a real choice, not just price"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      miniPackOption={miniPackOption}
      ctaCopy="Buy the Where to Stay Guide alone, or the full Event Guide, to unlock our named hotel picks, real ratings, every hotel's own website, and our actual verdict on which base to pick for a first Saudi Arabian GP."
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Unlike a circuit stuck out in the desert, Jeddah Corniche Circuit sits directly inside the city — so
        "where to stay" here is a genuine choice between walkable proximity, real Red Sea waterfront access a short
        ride away, and budget, not just a commute-vs-cost tradeoff.
      </p>

      {!isUnlocked && (
        <div className="flex flex-col gap-2 mb-8">
          <p className="text-sm text-[#A3A3A3]">
            <span className="text-white font-bold">Circuit-side luxury:</span>{" "}walkable to the gates, genuine luxury, zero transfer logistics
          </p>
          <p className="text-sm text-[#A3A3A3]">
            <span className="text-white font-bold">City base:</span>{" "}real Red Sea waterfront access a short ride-hail away, at a real step down in price
          </p>
          <p className="text-sm text-[#A3A3A3]">
            <span className="text-white font-bold">Budget:</span>{" "}a genuine option that puts the money into tickets instead of the room
          </p>
        </div>
      )}

      {isUnlocked && (
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {circuitSide && <SpokeExperienceCard eventSlug={eventSlug} experience={circuitSide} isPro={isPro} />}
          {cityBase && <SpokeExperienceCard eventSlug={eventSlug} experience={cityBase} isPro={isPro} />}
          {budget && (
            <div className="sm:col-span-2">
              <SpokeExperienceCard eventSlug={eventSlug} experience={budget} isPro={isPro} />
            </div>
          )}
        </div>
      )}

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Which base we&apos;d actually pick</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            For a first Saudi Arabian GP where zero transfer logistics matter most, the circuit-side cluster is the
            right call — The Jeddah EDITION for a boutique, design-led stay inside the Jeddah Yacht Club, Shangri-La
            Jeddah for real scale and a kids&apos; club if you&apos;re travelling with family, or Waldorf Astoria
            Jeddah - Qasr Al Sharq for the most distinctive stay of the three, built around an all-suite layout and
            a genuinely rare women&apos;s-only spa. If you want real Red Sea waterfront access without the full
            circuit-side premium, Rosewood Jeddah (three distinct dining venues) or Radisson Blu Jeddah Corniche
            (the fuller amenity list — pool, gym, sauna, hammam) are both a well under 15-minute taxi or ride-hail
            from the gates outside race-day traffic. If neither tier fits the budget, ibis Jeddah Malik Road is a
            genuinely solid option that puts the money into tickets instead of the room.
          </p>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Book early — this cluster is genuinely small</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
            Circuit-side rooms in this cluster have historically run US$400-1,000+ per night during the Grand Prix,
            and availability tightens noticeably 3-6 months out — there are only three real properties genuinely
            walkable to the gates, so book well ahead if proximity specifically matters to you.
          </p>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Self-catered and neighbourhood options</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-4">
            Jeddah&apos;s short-term rental market is thinner and less internationally listed than a destination like
            Dubai or Singapore — a real gap worth naming rather than pretending otherwise. The Corniche waterfront
            strip itself (Al Hamra/Ash Shati district, where all 5 named hotels above sit) is the practical area to
            search if you want an apartment instead of a hotel room, since it keeps you within the same
            walk-to-ride-hail radius of the circuit as the named picks. Al-Balad, the historic old town, is a
            genuinely different character — narrow heritage streets and a slower pace — but sits far enough from the
            Corniche that a race-day commute from there adds real time; treat it as a place to visit, covered in this
            pack&apos;s{" "}
            <a href={`/event-pack/${eventSlug}/day-trips`} className="text-[#AAFF00] hover:text-[#BBFF33] underline">
              Day Trips guide
            </a>
            , rather than a practical race-weekend base. Always confirm an exact listing&apos;s location against your
            planned transport to the circuit before booking.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}
