import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "getting-there";

// 1 real, seeded transit experience: Getting to Sakhir. No public bus route
// serves the circuit at all — it sits alone in the desert, so the real
// choice is free race-week BIC shuttles, taxi/rideshare, or driving.
// Built 3 Dec 2026.
export default async function GettingThereSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;

  const gettingThere = linkedExperiences.find((e) => e.slug.includes("getting-to-sakhir-bahrain-gp-"));

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      eventName="Bahrain Grand Prix"
      status="public"
      h1="No bus route serves the circuit — here's the real way in"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Bahrain International Circuit sits roughly 30km south of central Manama, alone in the desert, and no regular
        city bus line serves it — this isn&apos;t a circuit you can reach on existing public transport the way you
        might catch a metro to a downtown street circuit elsewhere.
      </p>

      <div className="mb-8">{gettingThere && <SpokeExperienceCard eventSlug={eventSlug} experience={gettingThere} isPro={isPro} />}</div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Three real ways in</p>
      <div className="flex flex-col gap-3 mb-8">
        <RouteRow
          name="Free BIC race-week shuttle"
          detail="During race week only, one free shuttle network (roughly every 45 minutes during its running hours) connects the airport, a named list of hotels across Seef, the Diplomatic Area, Adliya, Juffair, and Sakhir itself, and the circuit — even a hotel not on that list can usually ride it just by showing your F1 ticket. Not a year-round service; only runs in the specific window around the race weekend, and the simplest, cheapest option if your hotel sits near a pickup point."
        />
        <RouteRow
          name="Taxi or rideshare"
          detail="Uber and Careem both operate in Bahrain and generally quote a lower fare than a metered street taxi. Manama to the circuit runs roughly 15-20 Bahraini dinar (~US$30-40) outside shuttle hours — always get a live in-app quote rather than relying on an estimate, since both platforms show the fare before you confirm."
        />
        <RouteRow
          name="Driving yourself"
          detail="The route from Manama runs south on Bahrain's main highway network with clear signage toward Sakhir — straightforward outside race weekend, but expect genuine congestion approaching the circuit on race day itself, when traffic concentrates onto the same limited road network all at once."
        />
      </div>

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">From the airport</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          Bahrain International Airport sits a little further from the circuit than central Manama — commonly cited
          at around 35-40km — so a direct airport-to-circuit transfer takes longer than the Manama-to-circuit figure
          above. The free BIC shuttle also connects the airport during race week, which is usually the simplest
          option if you're landing and heading straight to the track.
        </p>
      </div>

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What we&apos;d actually do</p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            If you&apos;re staying in Manama, confirm the free BIC shuttle&apos;s pickup points once published and
            use it — it removes the need to navigate parking or surge pricing entirely, and it&apos;s genuinely the
            simplest option for anyone not driving themselves. If you&apos;re staying at the circuit resorts on the
            Zallaq coast, the drive is short enough that a taxi or rideshare is the easier call outside race-day
            traffic. Either way, get a live in-app quote from Uber or Careem before confirming a ride — the fare can
            shift meaningfully with race-weekend demand.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}

function RouteRow({ name, detail }: { name: string; detail: string }) {
  return (
    <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4">
      <p className="text-sm font-bold text-white mb-1.5">{name}</p>
      <p className="text-sm text-[#A3A3A3] leading-6">{detail}</p>
    </div>
  );
}
