import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "day-trips";

// 4 real, seeded day-trip/cultural experiences: Al-Balad (UNESCO old town),
// Red Sea Diving, the Floating Mosque, and the Sculpture Museum & Art
// Promenade. No real GetYourGuide/tour-booking affiliate links exist yet
// for any of these — per CLAUDE.md's affiliate-link rule, none constructed;
// each experience's own practicalInfo/website carries the real booking path
// instead. Built 13 Dec 2026.
export default async function DayTripsSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;

  const alBalad = linkedExperiences.find((e) => e.slug.includes("saudi-gp-al-balad-unesco-old-town-"));
  const diving = linkedExperiences.find((e) => e.slug.includes("saudi-gp-red-sea-diving-"));
  const mosque = linkedExperiences.find((e) => e.slug.includes("saudi-gp-floating-mosque-"));
  const sculpture = linkedExperiences.find((e) => e.slug.includes("saudi-gp-sculpture-museum-art-promenade-"));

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
      h1="A UNESCO old town, Red Sea diving, a floating mosque, or an open-air sculpture park"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      ctaCopy="All four sites are free above. The pack adds the real sequencing — which site's prayer-time or tide window can quietly rule out your planned slot, which pairing actually works along the same stretch of Corniche, and what we'd genuinely skip if time is tight — plus this same level of tactical detail across all 12 guides."
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        A race weekend usually has at least one real gap worth using rather than sitting in a hotel. Jeddah offers
        four genuinely different days out — a historic walkable old town, Red Sea diving and snorkeling, a working
        mosque that genuinely appears to float at high tide, and an open-air sculpture collection along the same
        waterfront corridor as the circuit itself.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {alBalad && <SpokeExperienceCard eventSlug={eventSlug} experience={alBalad} isPro={isPro} />}
        {diving && <SpokeExperienceCard eventSlug={eventSlug} experience={diving} isPro={isPro} />}
        {mosque && <SpokeExperienceCard eventSlug={eventSlug} experience={mosque} isPro={isPro} />}
        {sculpture && <SpokeExperienceCard eventSlug={eventSlug} experience={sculpture} isPro={isPro} />}
      </div>

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">How we&apos;d actually sequence it</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            The Floating Mosque and Sculpture Museum sit on the same Corniche stretch as the circuit itself —
            genuinely walkable to pair in one outing, not a separate trip. The mosque&apos;s floating effect is
            tide-dependent, so check tide timing rather than assuming it&apos;ll look the same at any hour, and
            avoid close viewing during one of the five daily prayer times — step back and give the mosque&apos;s
            active worshippers space during those windows rather than treating it as open sightseeing in the
            moment.
          </p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            Al-Balad is the one to do early morning or just before sunset, not midday — its narrow streets offer
            limited shade, and the district genuinely rewards an early or late visit far more than a hot afternoon
            one. It&apos;s also worth checking opening status before building a visit around one specific building,
            since active restoration work has closed some historic houses to the public at various points.
          </p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            Red Sea Diving is the one that needs the most lead time, not the least — book ahead rather than walking
            up, since demand genuinely spikes alongside the international visitor influx even with fewer operators
            than a destination like Dubai. Check your own certification/recency requirements before booking too;
            some operators require a recent dive within roughly 6 months before allowing a full scuba dive,
            defaulting first-timers or lapsed divers to snorkeling instead. If your trip only has one real free
            morning and the water doesn&apos;t appeal, the Corniche pairing (mosque + sculpture park) is the more
            efficient use of limited time than a half-day diving trip out to Obhur.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}
