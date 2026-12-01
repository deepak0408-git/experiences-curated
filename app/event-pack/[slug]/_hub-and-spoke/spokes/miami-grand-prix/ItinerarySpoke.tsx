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
//
// Gated section rebuilt 30 Nov 2026 to actually deliver the hour-by-hour
// itinerary table the ctaCopy promises (previously just 2 paragraphs of
// general advice) — matches the ItineraryTable pattern used by Italian GP's
// sibling spoke. Activity/location detail is real (sourced from this
// event's own Getting There, Weather, First-Timer, Map, and Day Trips
// spokes); only the specific clock times are marked TBA pending F1's
// official 2027 schedule.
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
      ctaCopy="The weekend shape above is free. The pack adds the full hour-by-hour itinerary from Thursday's arrival to Monday's departure — real sequencing between circuit sessions, the Everglades, and the city's neighborhoods and dining scene, not a generic race-weekend template."
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-4">
        Miami runs a standard 3-day Grand Prix weekend structure: Friday brings two practice sessions, Saturday adds
        a third practice session plus qualifying, and Sunday is the race itself. Exact 2027 session clock times
        haven&apos;t been published yet — check formula1.com/en/racing/2027/miami closer to race week for the
        confirmed schedule.
      </p>

      <div className="flex flex-col gap-2 mb-8">
        <DayCard day="Thursday — Arrival & orientation" summary="Settle into your base, confirm your gate/campus assignment for the weekend, and consider an evening at Fan Fest if it's already running" />
        <DayCard day="Friday — FP1 & FP2" summary="Two practice sessions. The lighter track day of the weekend — a good day for Little Havana or Wynwood if you want city time between sessions rather than after them" />
        <DayCard day="Saturday — FP3 & Qualifying" summary="Final practice plus qualifying, which sets Sunday's grid — genuinely worth prioritizing if who starts where matters to you" />
        <DayCard day="Sunday — Race day" summary="Arrive well before lights-out — the grid formation and pre-race ceremony are part of the real experience, not just filler before the start" />
      </div>

      {isUnlocked && (
        <div className="mt-2 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-4">
            The full itinerary, day by day
          </p>

          <ItineraryTable
            day="Thursday — Arrival day"
            rows={[
              { time: "Morning to early afternoon", location: "Miami International (MIA) or Fort Lauderdale-Hollywood (FLL) to your base", activity: "Land, transfer, and check in — build in real buffer here rather than planning anything time-sensitive." },
              { time: "Afternoon", location: "Your neighborhood, or Fan Fest at Lummus Park if already running", activity: "Settle in, and confirm your campus/gate assignment against your specific ticket for the weekend ahead — North, West, or Marina." },
              { time: "Evening", location: "Your base neighborhood", activity: "An early, easy dinner close to where you're staying — save the Carbone Beach-style nights and big dinners for Friday and Saturday, once you're properly settled." },
            ]}
          />

          <ItineraryTable
            day="Friday — FP1 & FP2 (times TBA)"
            rows={[
              { time: "Morning", location: "Brightline to Aventura, then the free shuttle", activity: "The recommended route to Hard Rock Stadium — avoid driving yourself, parking fills early and traffic backs up for hours on session days." },
              { time: "FP1 (time TBA)", location: "Your booked grandstand or Campus Pass zone", activity: "First practice — a good first look at your sightlines before qualifying and race day." },
              { time: "FP2 (time TBA)", location: "Your booked grandstand or Campus Pass zone", activity: "Second practice — the lighter track day of the weekend overall, with real time left over either side of the two sessions." },
              { time: "Evening", location: "Little Havana or Wynwood", activity: "Use today's lighter schedule for a half-day in one of the two — real cafecito and the Tower Theater in Little Havana, or murals and breweries in Wynwood." },
            ]}
          />

          <ItineraryTable
            day="Saturday — FP3 & Qualifying (times TBA)"
            rows={[
              { time: "FP3 (time TBA)", location: "Your booked grandstand or Campus Pass zone", activity: "Final practice before qualifying sets Sunday's grid." },
              { time: "Qualifying (time TBA)", location: "Your booked grandstand or Campus Pass zone", activity: "Sets the starting order for Sunday's race — worth prioritizing if who starts where matters to you." },
              { time: "Evening", location: "South Beach / Ocean Drive, or a Carbone Beach-style race-week dining night", activity: "Save a bigger night out for Saturday — walking Ocean Drive early the next morning instead of tonight gets you the calmer, better-lit version of the street." },
            ]}
          />

          <ItineraryTable
            day="Sunday — Race day"
            rows={[
              { time: "Well before lights-out", location: "Your booked grandstand or Campus Pass zone", activity: "The grid formation and pre-race ceremony are part of the real experience — arrive with real margin, not just enough to make the start." },
              { time: "Race (time TBA)", location: "Your booked grandstand or Campus Pass zone", activity: "The Grand Prix itself." },
              { time: "Post-race", location: "Brightline / Aventura shuttle route back", activity: "Expect genuine exit congestion — don't plan a tight onward flight or dinner reservation for race evening." },
            ]}
          />

          <ItineraryTable
            day="Monday — the Everglades, if you're staying"
            rows={[
              { time: "Full day", location: "Everglades National Park", activity: "A genuinely different Florida an hour out — sawgrass, alligators, and a $100 nonresident park fee to budget for. Deserves a real half-day of its own, not a rushed morning squeezed between circuit sessions." },
            ]}
          />

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2 mt-10">The one combination that genuinely doesn&apos;t fit</p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            Don&apos;t plan a Carbone Beach or major race-week concert the same night as a full circuit day —
            between the heat, the standing, and a full day at Hard Rock Stadium, arriving at a late supper club or
            concert already exhausted undercuts both experiences. Give the big race-week nightlife nights their own,
            lighter track days, and don&apos;t try to pair a full Everglades day with a same-day circuit session
            either — the round trip alone consumes most of a day&apos;s worth of time.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}

function DayCard({ day, summary }: { day: string; summary: string }) {
  return (
    <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5">
      <p className="text-sm font-bold text-white mb-1">{day}</p>
      <p className="text-sm text-[#A3A3A3] leading-6">{summary}</p>
    </div>
  );
}

function ItineraryTable({
  day,
  rows,
}: {
  day: string;
  rows: { time: string; location: string; activity: string }[];
}) {
  return (
    <div className="mb-10">
      <p className="text-sm font-bold text-white mb-3">{day}</p>

      <div className="hidden md:block overflow-x-auto rounded-sm border border-[#2A2A2A]">
        <table className="w-full text-sm border-collapse table-fixed">
          <thead>
            <tr className="bg-[#1A1A1A] text-left">
              <th className="px-4 py-3 text-xs font-black tracking-widest uppercase text-[#AAFF00] w-1/4">Time</th>
              <th className="px-4 py-3 text-xs font-black tracking-widest uppercase text-[#AAFF00] w-1/4">Location</th>
              <th className="px-4 py-3 text-xs font-black tracking-widest uppercase text-[#AAFF00] w-1/2">Activity</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.time + i} className={i % 2 === 0 ? "bg-[#141414]" : "bg-[#0A0A0A]"}>
                <td className="px-4 py-3 text-white font-semibold align-top break-words">{row.time}</td>
                <td className="px-4 py-3 text-[#A3A3A3] align-top break-words">{row.location}</td>
                <td className="px-4 py-3 text-[#A3A3A3] leading-6 align-top break-words">{row.activity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="md:hidden flex flex-col gap-3">
        {rows.map((row, i) => (
          <div key={row.time + i} className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4">
            <div className="flex items-center justify-between gap-3 mb-2">
              <p className="text-sm font-black text-white">{row.time}</p>
              <p className="text-xs text-[#AAFF00] text-right">{row.location}</p>
            </div>
            <p className="text-sm text-[#A3A3A3] leading-6">{row.activity}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
