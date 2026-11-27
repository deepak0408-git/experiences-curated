import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "first-timer-guide";

export default async function FirstTimerGuideSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;

  const firstTimer = linkedExperiences.find((e) => e.slug.includes("miami-gp-first-timer-guide-"));
  const fanFest = linkedExperiences.find((e) => e.slug.includes("miami-gp-fan-fest-"));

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
      h1="The weekend's real rhythm, the cashless setup, and where to actually find shade"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        A Miami Grand Prix weekend runs Friday (two practice sessions), Saturday (practice + qualifying), and Sunday
        (the race). The circuit is laid out across campuses — North, West, and the Marina/Beach zones — each tied
        to different grandstands and gates, so your ticket type determines which entrance you&apos;ll use. Two
        practical details catch a lot of first-timers off guard: the event is fully cashless, and the heat is a
        real factor across every single hour, not just an occasional concern.
      </p>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Essential apps</p>
      <div className="flex flex-col gap-2 mb-8">
        <AppRow label="F1TV" value="Onboard camera angles and additional data feeds to complement whatever you can see from your seat — especially useful if your grandstand only covers one section of the lap." />
        <AppRow label="Brightline" value="Books your train and shows real-time departures for the recommended route to the circuit (see Getting There)." />
        <AppRow label="A rideshare app (Uber/Lyft)" value="Works for airport transfers and getting around Miami generally, but remember every circuit pickup/drop-off happens at off-site lots during race weekend, not at the gates." />
      </div>

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Practical essentials</p>
        <div className="flex flex-col gap-2">
          <PracticalRow label="Payment" value="Fully cashless — card or mobile payment only, no cash accepted anywhere on-site" />
          <PracticalRow label="Wi-Fi" value="Free Wi-Fi available in parts of the circuit under the #HRSFREEWIFI network" />
          <PracticalRow label="Shade" value="Hard Rock Stadium's own structure and the West Campus area offer the most shade, plus several small air-conditioned shops scattered around the grounds" />
        </div>
      </div>

      {firstTimer && (
        <div className="mb-8">
          <SpokeExperienceCard eventSlug={eventSlug} experience={firstTimer} isPro={isPro} />
        </div>
      )}
      {fanFest && (
        <div className="mb-8">
          <SpokeExperienceCard eventSlug={eventSlug} experience={fanFest} isPro={isPro} />
        </div>
      )}

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What we&apos;d actually do</p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            Confirm your gate and campus assignment against your specific ticket the night before, not on race
            morning — Miami&apos;s campus-based layout means arriving at the wrong entrance on a packed Sunday
            costs real time. If you want a taste of race week without committing to a full day at the circuit, Fan
            Fest at Lummus Park is free and shows every live session on a big screen — a genuinely good complement
            to, not a substitute for, an actual circuit ticket.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}

function AppRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] px-4 py-3">
      <p className="text-sm font-bold text-white mb-0.5">{label}</p>
      <p className="text-sm text-[#A3A3A3] leading-6">{value}</p>
    </div>
  );
}

function PracticalRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-black tracking-widest uppercase text-[#6A6A6A] mb-0.5">{label}</p>
      <p className="text-sm text-[#A3A3A3] leading-6">{value}</p>
    </div>
  );
}
