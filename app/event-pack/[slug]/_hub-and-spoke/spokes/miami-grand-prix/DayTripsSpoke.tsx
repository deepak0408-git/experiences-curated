import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "day-trips";

// 1 real, seeded day-trip experience: Everglades National Park — the
// genuine out-of-city nature anchor for this pack (Miami's own
// neighborhoods are covered separately in the Venue Map spoke). 17 Oct 2026.
export default async function DayTripsSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;

  const everglades = linkedExperiences.find((e) => e.slug.includes("miami-gp-everglades-"));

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
      h1="An hour out, the landscape changes completely — sawgrass, alligators, and a new fee rule to know about"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      ctaCopy="The real Anhinga Trail and airboat details are free above. The pack adds our direct verdict on which specific tour operator actually runs inside the park versus on private land outside it — a genuinely confusing distinction most visitors never resolve before booking — plus the one timing tip that gets you the best wildlife sightings."
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        If race weekend leaves you a genuinely free day, the Everglades is the one trip that shows you a version of
        Florida with absolutely nothing to do with the circuit, the beach, or the nightlife — an hour from Miami,
        the concrete and traffic give way to sawgrass prairie stretching to the horizon.
      </p>

      {everglades && (
        <div className="mb-8">
          <SpokeExperienceCard eventSlug={eventSlug} experience={everglades} isPro={isPro} />
        </div>
      )}

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What we&apos;d actually do</p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            Confirm directly with whichever airboat operator you&apos;re considering whether their route actually
            enters the national park boundary or stays on adjacent private land — the two are genuinely different
            experiences with different regulatory status, and the distinction isn&apos;t always obvious from a
            tour listing alone. If you&apos;re flying in internationally, budget for the new $100 nonresident fee
            that took effect 1 January 2026, on top of the standard park pass — it&apos;s recent enough that most
            people planning ahead for 2027 won&apos;t have factored it in yet.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}
