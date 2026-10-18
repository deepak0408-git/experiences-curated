import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "hotels";

// 3 real, seeded accommodation experiences cover Miami's actual choice:
// South Beach (race week's main address, furthest from circuit), Brickell &
// Downtown (calmer base, similar distance), Key Biscayne (oceanfront
// retreat, single-causeway access). 17 Oct 2026.
export default async function HotelsSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;

  const southBeach = linkedExperiences.find((e) => e.slug.includes("miami-gp-south-beach-stay-"));
  const brickell = linkedExperiences.find((e) => e.slug.includes("miami-gp-brickell-stay-"));
  const keyBiscayne = linkedExperiences.find((e) => e.slug.includes("miami-gp-key-biscayne-stay-"));

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      eventName="Miami Grand Prix"
      status="teaser"
      h1="South Beach's energy, Brickell's calm, or Key Biscayne's retreat — none of them close to the circuit"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      ctaCopy="All three real neighborhood picks are free above. The pack adds our direct verdict on which specific hotel to book within each one, the real self-catered/Airbnb pockets worth considering on a tighter budget, and the one booking-window detail that matters most this year — South Beach race-week rates and availability tighten noticeably earlier than the other two."
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Miami's circuit sits in Miami Gardens, a part of the city with limited evening life of its own — so unlike
        most Grand Prix weekends, "where to stay" here isn't really a proximity question. Every genuine base is a
        real drive from the track, and the real decision is which neighborhood&apos;s character and commute
        tradeoff suits your trip. South Beach, Brickell, and Key Biscayne each answer that differently.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {southBeach && <SpokeExperienceCard eventSlug={eventSlug} experience={southBeach} isPro={isPro} />}
        {brickell && <SpokeExperienceCard eventSlug={eventSlug} experience={brickell} isPro={isPro} />}
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {keyBiscayne && <SpokeExperienceCard eventSlug={eventSlug} experience={keyBiscayne} isPro={isPro} />}
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Self-catered and Airbnb options</p>
      <p className="text-sm text-[#A3A3A3] leading-7 mb-4">
        Hotel rates across all three neighborhoods run well above normal Miami pricing during race week, which
        makes a self-catered or Airbnb stay genuinely worth considering, not just a fallback.
      </p>
      <div className="flex flex-col gap-3 mb-8">
        <NeighborhoodNote
          name="Aventura"
          detail="Roughly 30 minutes from the circuit and close to the beach — a genuinely livelier area than its name might suggest, with its own shopping and dining scene, and it's also the Brightline station most race-week shuttle connections route through (see Getting There)."
        />
        <NeighborhoodNote
          name="North Miami / Sunny Isles Beach"
          detail="A quieter, more residential stretch north of South Beach proper, with a real cluster of short-term rental condos directly on or near the beach — typically a real price step down from South Beach's hotel rates for a similar oceanfront setting."
        />
        <NeighborhoodNote
          name="Fort Lauderdale"
          detail="Under 30 minutes from the circuit by car, and home to the Seminole Hard Rock Hotel & Casino, which has hosted official Miami GP after-parties in past years — a genuinely viable, often cheaper alternative base if South Beach's rates don't work for your budget."
        />
      </div>

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Which base we&apos;d actually pick</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            For a first Miami GP trip that wants the full race-week experience — Fan Fest, the dining scene, the
            energy — South Beach is worth the extra commute time, specifically at Loews Miami Beach Hotel for a
            full-service resort base, or The Betsy Hotel if a smaller, more distinctive boutique stay matters more
            to you than scale. If a calmer trip matters more, Brickell&apos;s Mandarin Oriental on Brickell Key is
            the stronger luxury pick of the two Brickell options we cover, with EAST Miami as the better-value,
            more social alternative built right into Brickell City Centre.
          </p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            Book 4-6 months ahead if South Beach specifically matters to you — race-week rates and availability
            tighten noticeably earlier there than in Brickell or Key Biscayne, since it's where most out-of-town
            fans default to first.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}

function NeighborhoodNote({ name, detail }: { name: string; detail: string }) {
  return (
    <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4">
      <p className="text-sm font-bold text-white mb-1.5">{name}</p>
      <p className="text-sm text-[#A3A3A3] leading-6">{detail}</p>
    </div>
  );
}
