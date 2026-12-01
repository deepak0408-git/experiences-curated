import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "first-timer-guide";

// Expanded 30 Nov 2026 with real, sourced first-timer gotchas (past-edition
// attendee reports and F1/motorsport press guides) beyond the original
// 2-section version — the heat-exhaustion risk, scouting your grandstand
// entrance on the lighter Friday schedule, the walk-away rideshare trick,
// and Miami's genuine celebrity/entertainment-crossover character, which is
// specific to this race and not generic F1-weekend advice.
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
        to different grandstands and gates, so your ticket type determines which entrance you&apos;ll use. Here&apos;s
        what genuinely trips up a first-time visitor.
      </p>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">The heat is the real story, not a footnote</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-6">
        <p className="text-sm text-[#A3A3A3] leading-6">
          Multiple first-timer accounts flag Miami heat as the single biggest thing people underestimate — not just
          direct sun, but the walk between drop-off points and the gates, and between campus zones once you&apos;re
          inside. Uncovered grandstand rows and the Campus Pass general admission zones are the most exposed; build
          in water and sun protection as part of the plan, not an afterthought (full detail in the Weather guide).
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Use Friday to scout your actual seat</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-6">
        <p className="text-sm text-[#A3A3A3] leading-6">
          More than one first-timer has reported that finding their actual grandstand entrance wasn&apos;t as
          simple as following a single sign once inside a large campus zone. Friday, with its lighter two-practice
          schedule, is genuinely the best day to arrive a little early and physically locate your entrance, your
          section, and the nearest food options — before Saturday and Sunday&apos;s bigger crowds make the same
          walk slower and more confusing.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">The rideshare walk-away trick</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-6">
        <p className="text-sm text-[#A3A3A3] leading-6">
          Every rideshare pickup happens off-site, and surge pricing right at the gates after a session is real —
          one attendee reported paying roughly double right at the exit. Walking several blocks away from the
          immediate gate crowd before requesting a ride is a genuine, reported way to cut both the wait and the
          surge multiplier, since you&apos;re no longer competing with everyone leaving at the exact same moment
          from the exact same spot.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">It's as much an entertainment event as a race</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-6">
        <p className="text-sm text-[#A3A3A3] leading-6">
          Miami&apos;s race week genuinely crosses over with music, fashion, and celebrity culture in a way most
          other Grands Prix don&apos;t — past editions have drawn musicians and actors spotted trackside near the
          garages, and the Marina/Beach zone in particular gets loud and social even through slower sections of the
          lap. If you came purely for the on-track racing, the atmosphere is still worth tuning into rather than
          tuning out.
        </p>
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
    </SpokeShell>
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
