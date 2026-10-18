import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "getting-there";

// 2 real, seeded transit experiences: Getting to Hard Rock Stadium (the real
// routes — Brightline/Aventura, Tri-Rail/Golden Glades, rideshare reality)
// and Miami International Airport to the Circuit. 17 Oct 2026.
export default async function GettingThereSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;

  const gettingThere = linkedExperiences.find((e) => e.slug.includes("miami-gp-getting-there-"));
  const airportToCircuit = linkedExperiences.find((e) => e.slug.includes("miami-gp-airport-to-circuit-"));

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
      h1="Brightline to Aventura plus a free shuttle beats fighting race-weekend traffic"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Driving yourself to Hard Rock Stadium and parking on-site is the slowest, least reliable route during race
        weekend — the circuit&apos;s own transport guidance is built around getting people onto trains and shuttles
        instead. The single most recommended route is Brightline&apos;s Aventura station, which runs a free shuttle
        directly to a drop-off point inside the circuit grounds near Gate 3.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {gettingThere && <SpokeExperienceCard eventSlug={eventSlug} experience={gettingThere} isPro={isPro} />}
        {airportToCircuit && <SpokeExperienceCard eventSlug={eventSlug} experience={airportToCircuit} isPro={isPro} />}
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Essential app</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-sm font-bold text-white mb-1.5">Brightline</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          Download the Brightline app before race weekend to book your train and check real-time departure times —
          it&apos;s the backbone of the recommended route to the circuit, and checking it the morning of each
          session saves a wasted trip if a departure has shifted.
        </p>
      </div>

      <div className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-5 mb-4">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Rideshare reality check</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          Every rideshare pickup and drop-off at the circuit happens at off-site lots, not at the gates themselves —
          expect real surge pricing and long waits on race days. One workaround: have your driver drop you at the
          Aventura Brightline station instead, then finish the journey on the free shuttle.
        </p>
      </div>
    </SpokeShell>
  );
}
