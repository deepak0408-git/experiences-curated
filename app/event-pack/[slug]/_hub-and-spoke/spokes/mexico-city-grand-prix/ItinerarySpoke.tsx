import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus, isSpokeUnlocked } from "../../_lib/getSpokeData";
import { getMiniPackPricing } from "@/lib/packPricing";
import SpokeShell from "../../_components/SpokeShell";

const SPOKE_ID = "itinerary";

// Official 2027 session local (track) times confirmed 11 Dec 2026 directly
// from formula1.com/en/racing/2027/mexico's Schedule table (Track time
// toggle): Practice 1 11:30am, Practice 2 starting ~3:00pm (Fri); Practice
// 3 11:30am, Qualifying 3:00pm (Sat); Race 2:00pm (Sun) — these differ by
// about an hour from the 2026 times previously cited inline below; replace
// those references with the confirmed 2027 figures.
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
      eventName="Mexico City Grand Prix"
      status="teaser"
      h1="A race weekend that collides with Día de Muertos, hour by hour"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      miniPackOption={miniPackOption}
      ctaCopy="Buy the Itinerary Guide alone, or the full Event Guide, to unlock the full hour-by-hour itinerary — sequenced against the real session schedule, the Día de Muertos parade route, and a genuine Teotihuacán day trip, not just a generic race-weekend template."
    >
      {/* Free teaser — bare day shape only, no specific activities, no
          parade-route detail, no Teotihuacán logistics. Everything else is
          gated behind isUnlocked (full pack or the Itinerary Guide
          mini-pack). */}
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Mexico City runs a standard 3-day Grand Prix weekend — Friday through Sunday. In recent editions, the city&apos;s
        Día de Muertos Grand Parade has fallen close to or directly inside race weekend, so it&apos;s worth checking
        the current year&apos;s confirmed parade date (announced by the city government, typically in summer) once
        it&apos;s out — if it overlaps, one day specifically needs real planning, not just a generic track-and-dinner
        template.
      </p>

      {!isUnlocked && (
        <div className="flex flex-col gap-3 mb-8">
          <DayCard day="Thursday" summary="Day trip option" />
          <DayCard day="Friday" summary="Practice" />
          <DayCard day="Saturday" summary="Practice, qualifying & a city event" />
          <DayCard day="Sunday" summary="Race" />
          <DayCard day="Monday (optional)" summary="Extra day in the city" />
        </div>
      )}

      {isUnlocked && (
        <div className="flex flex-col gap-3 mb-8">
          <DayCard day="Thursday — Teotihuacán day trip" summary="An early start to beat the heat and crowds, back in the city by evening with time to spare" />
          <DayCard day="Friday — Practice (11:30am & 3:00pm), Zócalo & historic center" summary="Circuit sessions, then the Zócalo/Cathedral/Templo Mayor loop in the afternoon or evening" />
          <DayCard day="Saturday — Practice (11:30am), Qualifying (3:00pm) & possible parade overlap" summary="Practice 3, qualifying, plus catching part of the Día de Muertos parade if the current year's dates overlap — check before you plan this day" />
          <DayCard day="Sunday — Race day (2:00pm)" summary="Arrival timing by grandstand, the race itself, the Foro Sol podium ceremony" />
          <DayCard day="Monday (optional) — More of the city" summary="If your trip extends a day further, Chapultepec, the Frida Kahlo Museum, or Xochimilco round out the sightseeing without competing with track sessions" />
        </div>
      )}

      {isUnlocked && (
        <div className="mt-2 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-4">
            The full itinerary, hour by hour
          </p>

          <ItineraryTable
            day="Thursday — Teotihuacán day trip"
            rows={[
              { time: "Early morning", location: "Terminal de Autobuses del Norte or your hotel", activity: "Take the Autobuses Teotihuacán service (every 15-30 min, 6am-6pm) or a taxi/rideshare — either way, leave early to beat both the midday heat and the busiest crowds at the pyramids." },
              { time: "Late morning to early afternoon", location: "Teotihuacán archaeological site", activity: "Budget 3-4 hours to see the Pyramid of the Sun, Pyramid of the Moon, and the Avenue of the Dead properly — climbing the Pyramid of the Sun is still permitted and the single most memorable part of the visit." },
              { time: "Evening", location: "Back in the city", activity: "Return by bus or taxi — a full round trip including site time runs close to 6 hours, so expect to be back with a real evening still ahead of you." },
            ]}
          />

          <ItineraryTable
            day="Friday — Practice 1 (11:30am) & Practice 2 (3:00pm)"
            rows={[
              { time: "11:30am — Practice 1", location: "Your booked grandstand", activity: "The lowest-pressure viewing of the weekend, worth using to test your seat's sightlines before qualifying and race day." },
              { time: "3:00pm — Practice 2", location: "Your booked grandstand", activity: "The second and final practice session of the weekend." },
              { time: "Evening", location: "The Zócalo, Metropolitan Cathedral & Templo Mayor", activity: "A genuinely walkable half-day loop through the historic center — the cathedral is free, Templo Mayor's museum takes 60-90 minutes." },
            ]}
          />

          <ItineraryTable
            day="Saturday — Practice 3 (11:30am) & Qualifying (3:00pm)"
            rows={[
              { time: "11:30am — Practice 3", location: "Your booked grandstand", activity: "The final tuning session before qualifying." },
              { time: "3:00pm — Qualifying", location: "Your booked grandstand", activity: "Sets Sunday's starting grid." },
              { time: "Evening (if dates overlap)", location: "Along the parade route (Chapultepec to the Zócalo)", activity: "If the confirmed Día de Muertos Grand Parade date falls on this Saturday, head over after qualifying to catch part of it — the stretch between the Angel of Independence and Alameda Central is repeatedly named as where the atmosphere peaks. Confirm the current year's route and date first." },
            ]}
          />

          <ItineraryTable
            day="Sunday — Race day (2:00pm)"
            rows={[
              { time: "Several hours before gates", location: "Your booked grandstand or GA zone", activity: "Race day carries the heaviest Metro and foot traffic of the weekend, and several Metro stations close specifically on race day — head to Velódromo if your usual station is affected." },
              { time: "2:00pm — Race", location: "Your booked grandstand", activity: "Lights out — the Grand Prix itself. Foro Sol grandstands specifically get the podium ceremony at ground level after the checkered flag." },
              { time: "After the race", location: "Foro Sol / around the circuit", activity: "If you're in or near Foro Sol, stay for the podium ceremony — fans remain in their seats as the celebration happens right there, a genuine Mexico City signature no other race replicates." },
            ]}
          />

          <ItineraryTable
            day="Monday (optional) — More of the city"
            rows={[
              { time: "Morning", location: "Chapultepec Park & the National Museum of Anthropology", activity: "A genuine half-day commitment in a green, less-touristed part of the city — worth the day if you didn't fit it in earlier in the weekend." },
              { time: "Early afternoon", location: "Frida Kahlo Museum (Casa Azul), Coyoacán", activity: "Timed-entry, online-only tickets — book well ahead regardless, and earlier still (a month or more out, not the usual 2-4 week window) if the current year's Día de Muertos dates overlap your trip." },
              { time: "Afternoon to evening", location: "Xochimilco & the Trajinera Canals", activity: "A genuine half-to-full-day commitment on its own — better suited to an extra day than squeezed alongside a track session, since rushing it defeats the point." },
            ]}
          />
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
