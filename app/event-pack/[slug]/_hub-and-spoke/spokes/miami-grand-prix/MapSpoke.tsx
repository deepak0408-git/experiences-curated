import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "map";

// 3 real, seeded neighborhood/cultural experiences: Wynwood Walls, South
// Beach & Ocean Drive Art Deco, Little Havana Beyond Calle Ocho. Miami
// Gardens (the venue) is a suburb of the host city itself — this spoke
// covers the city's own neighborhoods as the day-trip/city-anchor
// requirement, per CLAUDE.md. 17 Oct 2026.
export default async function MapSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;

  const wynwood = linkedExperiences.find((e) => e.slug.includes("miami-gp-wynwood-walls-"));
  const oceanDrive = linkedExperiences.find((e) => e.slug.includes("miami-gp-ocean-drive-art-deco-"));
  const littleHavana = linkedExperiences.find((e) => e.slug.includes("miami-gp-little-havana-beyond-calle-ocho-"));

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      eventName="Miami Grand Prix"
      status="public"
      h1="Three neighborhoods, three different Miamis — murals, 800 Art Deco buildings, and a Cuban exile landmark"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Miami Gardens, where the circuit sits, is a suburb of Miami itself — the real city worth exploring is a
        30-45 minute drive away, and it rewards a genuinely free day more than almost any other F1 host city on the
        calendar. Wynwood, South Beach, and Little Havana each show a completely different side of Miami&apos;s
        identity.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {wynwood && <SpokeExperienceCard eventSlug={eventSlug} experience={wynwood} isPro={isPro} />}
        {oceanDrive && <SpokeExperienceCard eventSlug={eventSlug} experience={oceanDrive} isPro={isPro} />}
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {littleHavana && <SpokeExperienceCard eventSlug={eventSlug} experience={littleHavana} isPro={isPro} />}
      </div>

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What we&apos;d actually do</p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            If you only have one free morning, walk Ocean Drive before 10am — the Art Deco Historic District
            photographs best in soft early light, and the street is genuinely calmer than its nighttime version.
            Save Wynwood for an afternoon when you want a slower wander through murals and local breweries, and
            treat Little Havana as its own half-day rather than a quick stop — a real cafecito at Versailles, the
            Tower Theater, and Cuban Memorial Boulevard together are worth more time than most race-week
            itineraries give them.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}
