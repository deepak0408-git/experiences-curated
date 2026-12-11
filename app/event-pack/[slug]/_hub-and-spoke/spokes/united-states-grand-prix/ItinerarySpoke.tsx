import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus, isSpokeUnlocked } from "../../_lib/getSpokeData";
import { getMiniPackPricing } from "@/lib/packPricing";
import SpokeShell from "../../_components/SpokeShell";

const SPOKE_ID = "itinerary";

// Official 2027 session local (track) times confirmed 11 Dec 2026 directly
// from formula1.com/en/racing/2027/united-states's Schedule table (Track
// time toggle): Practice 1 12:30pm, Practice 2 4:00pm (Fri); Practice 3
// 12:30pm, Qualifying 4:00pm (Sat); Race 3:00pm (Sun).
export default async function ItinerarySpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, justPurchasedProductType, purchasedProductTypes } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = isSpokeUnlocked(SPOKE_ID, { hasPurchased, purchasedProductTypes });
  const miniPack = getMiniPackPricing(eventSlug)?.itinerary;
  const miniPackOption = miniPack
    ? { ...miniPack, productType: "itinerary_guide" as const, owned: purchasedProductTypes.has("itinerary_guide") }
    : undefined;

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      justPurchasedProductType={justPurchasedProductType}
      eventName="United States Grand Prix"
      status="teaser"
      h1="A standard weekend, plus a real extra day worth planning for"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      heroImagePosition={spoke.heroImagePosition}
      isUnlocked={isUnlocked}
      miniPackOption={miniPackOption}
      ctaCopy="Buy the Itinerary Guide alone, or the full Event Guide, to unlock the full hour-by-hour itinerary — sequenced against real session times, the Super Stage concert schedule, and a genuine day-trip option, not just a generic race-weekend template."
    >
      {/* Free teaser — bare day shape only, no specific activities, no
          concert lineup, no day-trip detail. Everything else is gated
          behind isUnlocked (full pack or the Itinerary Guide mini-pack). */}
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Austin runs a standard 3-day Grand Prix weekend for 2027 — Friday through Sunday, no Sprint race — plus a
        separately-ticketed fourth day built around F1 Academy track action, same format as 2026. A full trip
        genuinely spans four days if you add the Thursday preview, not the usual three.
      </p>

      {!isUnlocked && (
        <div className="flex flex-col gap-3 mb-8">
          <DayCard day="Thursday" summary="Optional Grand PrixView Thursday" />
          <DayCard day="Friday" summary="Practice" />
          <DayCard day="Saturday" summary="Qualifying" />
          <DayCard day="Sunday" summary="Race" />
          <DayCard day="Optional extra day" summary="A bookend day before or after the core weekend" />
        </div>
      )}

      {isUnlocked && (
        <div className="flex flex-col gap-3 mb-8">
          <DayCard day="Thursday — Optional Grand PrixView Thursday" summary="F1 Academy track action and early Fan Zone access — a separate ticket from the main weekend (2026 pricing started from $20; 2027 not yet released)" />
          <DayCard day="Friday — Practice (12:30pm & 4:00pm)" summary="Circuit sessions in the afternoon, a Super Stage headline set in the evening (2027 line-up not yet announced)" />
          <DayCard day="Saturday — Qualifying (4:00pm)" summary="Practice at 12:30pm, Qualifying at 4:00pm, then the weekend's biggest concert night at the Super Stage" />
          <DayCard day="Sunday — Race (3:00pm)" summary="Arrival timing by grandstand, the race itself, a closing set after the chequered flag" />
          <DayCard day="Optional extra day" summary="Texas Hill Country/Fredericksburg or San Antonio — either works well as a bookend day before or after the core weekend" />
        </div>
      )}

      {isUnlocked && (
        <div className="mt-2 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-4">
            The full itinerary, hour by hour
          </p>

          <ItineraryTable
            day="Thursday — Grand PrixView Thursday (optional)"
            rows={[
              { time: "Morning", location: "Arrival, hotel check-in", activity: "Land, settle in — this day works well as a soft landing before the main weekend's intensity picks up." },
              { time: "Afternoon", location: "Circuit of the Americas", activity: "F1 Academy track action and early Fan Zone access, on a separate ticket from the main race-weekend pass." },
              { time: "Evening", location: "South Congress or Sixth Street", activity: "A relaxed first evening in the city — South Congress for boots and murals, or Sixth Street if you want the nightlife right away." },
            ]}
          />

          <ItineraryTable
            day="Friday — Practice 1 (12:30pm) & Practice 2 (4:00pm)"
            rows={[
              { time: "Morning", location: "Franklin Barbecue", activity: "If the line matters to you, this is the day to do it — Friday's queue is typically shorter than the weekend rush that follows." },
              { time: "12:30pm & 4:00pm", location: "Your booked grandstand", activity: "Practice sessions (FP1 and FP2) — the lowest-pressure viewing of the weekend, worth using to test your seat's sightlines." },
              { time: "Evening", location: "Germania Insurance Super Stage", activity: "Friday's headline act hadn't been announced as of this writing — check circuitoftheamericas.com closer to race week. Included on every ticket tier, GA included." },
            ]}
          />

          <ItineraryTable
            day="Saturday — Practice 3 (12:30pm) & Qualifying (4:00pm)"
            rows={[
              { time: "Morning", location: "Lady Bird Lake or Zilker Park", activity: "A daytime outdoor activity before the afternoon session — kayaking on the lake, or a swim at Barton Springs Pool." },
              { time: "4:00pm — Qualifying", location: "Your booked grandstand", activity: "Qualifying — shorter than the race, and it sets Sunday's grid." },
              { time: "Evening", location: "Germania Insurance Super Stage", activity: "Saturday's headline act hadn't been announced as of this writing — historically the single biggest concert draw of the weekend. Plan your exit route in advance regardless of who's playing." },
            ]}
          />

          <ItineraryTable
            day="Sunday — Race day (3:00pm)"
            rows={[
              { time: "Several hours before gates", location: "Your booked grandstand or GA zone", activity: "Race day carries the heaviest traffic and shuttle demand of the weekend — arrive well ahead of the session, not just before it." },
              { time: "3:00pm — Race", location: "Your booked grandstand", activity: "The race itself." },
              { time: "After the chequered flag", location: "Germania Insurance Super Stage", activity: "Sunday's closing act hadn't been announced as of this writing. Expect the heaviest post-event traffic of the whole trip regardless — build real slack into any same-day flight, and consider the 30-min-early or 45-min-late exit tactic from the Getting There guide." },
            ]}
          />

          <ItineraryTable
            day="Optional extra day"
            rows={[
              { time: "Full day", location: "Texas Hill Country & Fredericksburg", activity: "A 90-minute drive west via US-290 — 3-5 wineries, lunch, and a walk down Fredericksburg's Main Street. Better as a full dedicated day than a squeeze between track sessions." },
              { time: "Full day (alternative)", location: "San Antonio", activity: "80 miles south via I-35 — the Alamo, the River Walk, and (if time allows) San Antonio Missions National Historical Park. Reserve your free Alamo Church timed-entry ticket online before you go." },
            ]}
          />
        </div>
      )}
      {/* Sources: circuitoftheamericas.com, cbsaustin.com, austinmonthly.com. */}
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
