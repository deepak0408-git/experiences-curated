import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "getting-there";

// 1 real, seeded transit experience: Getting to Jeddah Corniche Circuit.
// Unlike Bahrain's circuit-alone-in-the-desert situation, Jeddah Corniche
// Circuit sits directly inside the city on the Corniche waterfront — the
// real choice is airport transfer, taxi/ride-hail from a city-base hotel, or
// walking from one of the circuit-side hotels. Built 13 Dec 2026.
export default async function GettingThereSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;

  const gettingThere = linkedExperiences.find((e) => e.slug.includes("saudi-gp-getting-there-"));

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      eventName="Saudi Arabian Grand Prix"
      status="public"
      h1="No dedicated public transit line yet — here's the real way in"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Jeddah Corniche Circuit sits directly on the Corniche waterfront in the Al Hamra District, genuinely inside
        the city rather than out in the desert — King Abdulaziz International Airport (JED) is roughly 15km away,
        under 30 minutes outside race-weekend traffic, and several hotels sit close enough to walk.
      </p>

      <div className="mb-8">{gettingThere && <SpokeExperienceCard eventSlug={eventSlug} experience={gettingThere} isPro={isPro} />}</div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Three real ways in</p>
      <div className="flex flex-col gap-3 mb-8">
        <RouteRow
          name="Walk, if you're staying circuit-side"
          detail="The Jeddah EDITION and Shangri-La Jeddah are both genuinely walkable to the gates — the simplest option of all if proximity was why you booked there in the first place."
        />
        <RouteRow
          name="Taxi or rideshare"
          detail="The standard route into the Corniche area from a city-base hotel runs roughly SAR 120-150 (~US$32-40) outside race-day surge pricing — always get a live in-app quote before confirming, since demand and road closures around the circuit can push fares higher on race days themselves."
        />
        <RouteRow
          name="Official race-day shuttle and parking"
          detail="Circuit gates typically open around 1:00pm Friday/Saturday and midday Sunday — confirm exact 2027 times closer to race week. Grandstand and hospitality ticket holders collect a parking pass in advance from the circuit's Visitor Centre (not sold on the day); General Admission uses a free shuttle from Prince Sultan Street parking."
        />
      </div>

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">From the airport</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          King Abdulaziz International Airport operates 24/7, so a late arrival isn&apos;t a problem on the airport
          side — the practical constraint is race-day road closures around the circuit itself, not the airport.
          Budget extra time for any airport transfer scheduled on a race day.
        </p>
      </div>

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What we&apos;d actually do</p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            If you&apos;re staying circuit-side, walk — it genuinely removes the need to think about this at all on
            race day. If you&apos;re based in the city, get a live in-app ride-hail quote rather than relying on the
            standard SAR 120-150 estimate above, since race-day demand and road closures can push the fare and the
            travel time up meaningfully. Collect any parking pass well before race week if you&apos;re driving
            yourself — it isn&apos;t a buy-on-the-day option.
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
