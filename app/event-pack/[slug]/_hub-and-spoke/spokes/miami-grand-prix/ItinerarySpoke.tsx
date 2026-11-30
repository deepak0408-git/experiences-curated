import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";

const SPOKE_ID = "itinerary";

// Standard (non-Sprint) race weekend format: Friday 2 practice sessions,
// Saturday practice + qualifying, Sunday the race — confirmed structurally
// via research, 17 Oct 2026. Exact 2027 clock times are NOT yet published
// and could not be confirmed with the founder during this unattended build
// (the skill's own §0 BLOCKER on real session times) — stated honestly
// below per skill §2a-3/§2a-5, not invented. Revisit and add real clock
// times once formula1.com/en/racing/2027/miami publishes them.
export default async function ItinerarySpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;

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
      h1="A standard 3-day weekend, with a parallel entertainment schedule running the whole time"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      ctaCopy="The weekend shape above is free. The pack adds the full hour-by-hour itinerary from arrival day to departure — real sequencing between circuit sessions and the city's dining/nightlife scene, which day to save for the Everglades, and the one combination that genuinely doesn't fit in a single day."
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-4">
        Miami runs a standard 3-day Grand Prix weekend structure: Friday brings two practice sessions, Saturday adds
        a third practice session plus qualifying, and Sunday is the race itself. Exact 2027 session clock times
        haven&apos;t been published yet — check formula1.com/en/racing/2027/miami closer to race week for the
        confirmed schedule.
      </p>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Event rhythm</p>
      <div className="flex flex-col gap-2 mb-8">
        <DayRow day="Thursday" detail="Arrival day. Settle into your base, confirm your gate/campus assignment for the weekend, and consider an evening at Fan Fest if it's already running." />
        <DayRow day="Friday" detail="Two practice sessions. The lighter track day of the weekend — a good day for Little Havana or Wynwood if you want city time between sessions rather than after them." />
        <DayRow day="Saturday" detail="Final practice plus qualifying, which sets Sunday's grid. Genuinely worth prioritizing if who starts where matters to you." />
        <DayRow day="Sunday" detail="Race day. Arrive well before lights-out — the grid formation and pre-race ceremony are part of the real experience, not just filler before the start." />
      </div>

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">How we&apos;d sequence it</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            Use Friday&apos;s lighter track schedule for a half-day in Little Havana or Wynwood rather than saving
            all your city time for after the race — Sunday evening after the chequered flag is genuinely the
            worst time to try to fit in a neighborhood visit, between exit traffic and general exhaustion. If
            you&apos;re staying an extra day beyond the race itself, that&apos;s the day to give to the Everglades
            — it deserves a real half-day, not a rushed morning squeezed between circuit sessions.
          </p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            One combination that genuinely doesn&apos;t fit: don&apos;t plan a Carbone Beach or major race-week
            concert the same night as a full circuit day — between the heat, the standing, and a full day at Hard
            Rock Stadium, arriving at a late supper club or concert already exhausted undercuts both experiences.
            Give the big race-week nightlife nights their own, lighter track days.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}

function DayRow({ day, detail }: { day: string; detail: string }) {
  return (
    <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] px-4 py-3">
      <p className="text-sm font-bold text-white mb-0.5">{day}</p>
      <p className="text-sm text-[#A3A3A3] leading-6">{detail}</p>
    </div>
  );
}
