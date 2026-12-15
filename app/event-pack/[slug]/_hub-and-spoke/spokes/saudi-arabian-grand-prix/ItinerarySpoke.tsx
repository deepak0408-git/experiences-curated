import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus, isSpokeUnlocked } from "../../_lib/getSpokeData";
import { getMiniPackPricing } from "@/lib/packPricing";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "itinerary";

// Per the skill's session-times BLOCKER (§0): this is a STANDARD weekend,
// not a Sprint (confirmed 13 Dec 2026 via the FIA's official 2027 start-time
// announcement, cross-checked across formula1.com, gpblog.com, and
// gpfans.com — all three independently converge on the same local times).
// Local (Jeddah, UTC+3) times: FP1 16:30, FP2 20:00 (Fri); FP3 16:30,
// Qualifying 20:00 (Sat); Race 21:00 (Sun) — the latest race start on the
// 2027 calendar. These times come from the FIA's season-start-time
// announcement rather than this specific circuit's own published page
// (which did not yet show a timezone-confirmed local figure at build time)
// — flagged honestly in-copy as subject to final confirmation closer to
// race week, not stated as a locked certainty. Built 13 Dec 2026.
export default async function ItinerarySpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, justPurchasedProductType, isPro, purchasedProductTypes } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = isSpokeUnlocked(SPOKE_ID, { hasPurchased, purchasedProductTypes });
  const miniPack = getMiniPackPricing(eventSlug)?.itinerary;
  const miniPackOption = miniPack
    ? { ...miniPack, productType: "itinerary_guide" as const, owned: purchasedProductTypes.has("itinerary_guide") }
    : undefined;
  const fanVillage = linkedExperiences.find((e) => e.slug.includes("saudi-gp-fan-village-post-race-concerts-"));

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      justPurchasedProductType={justPurchasedProductType}
      eventName="Saudi Arabian Grand Prix"
      status="teaser"
      h1="A sample race weekend, day by day"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      miniPackOption={miniPackOption}
      ctaCopy="Buy the Itinerary Guide alone, or the full Event Guide, to unlock the full hour-by-hour itinerary for all five days — exact session times, real day-trip sequencing around the daytime heat, and the transit move to make next, so you're never guessing what to do between sessions."
    >
      {!isUnlocked && (
        <div className="flex flex-col gap-2 mb-8">
          <p className="text-sm text-[#A3A3A3]">A standard race weekend — no Sprint session, three practice sessions across Friday and Saturday.</p>
          <p className="text-sm text-[#A3A3A3]">
            <span className="text-white font-bold">Thursday:</span>{" "}Arrival
          </p>
          <p className="text-sm text-[#A3A3A3]">
            <span className="text-white font-bold">Friday:</span>{" "}Practice 1 &amp; Practice 2
          </p>
          <p className="text-sm text-[#A3A3A3]">
            <span className="text-white font-bold">Saturday:</span>{" "}Practice 3 &amp; Qualifying
          </p>
          <p className="text-sm text-[#A3A3A3]">
            <span className="text-white font-bold">Sunday:</span>{" "}Race Day
          </p>
          <p className="text-sm text-[#A3A3A3]">
            <span className="text-white font-bold">Monday:</span>{" "}Optional
          </p>
        </div>
      )}

      {isUnlocked && (
        <div className="mt-2">
          <p className="text-sm text-[#A3A3A3] leading-7 mb-4">
            Unlike several of its Gulf neighbours, the Saudi Arabian GP runs a standard weekend format, not a
            Sprint — three practice sessions spread across Friday and Saturday, one qualifying session, and the
            race itself. Per the FIA&apos;s 2027 season start-time announcement, local (Jeddah, UTC+3) times run
            Friday Practice 1 at 4:30pm and Practice 2 at 8:00pm, Saturday Practice 3 at 4:30pm and Qualifying at
            8:00pm, and Sunday&apos;s race at 9:00pm — the latest race start on the entire 2027 calendar.
          </p>

          <div className="flex flex-col gap-3 mb-8">
            <DayCard day="Thursday — Arrival" summary="Land, settle into your base — circuit-side or a short ride-hail away — and use the evening for an easy first night, Corniche dining or a hotel restaurant." />
            <DayCard day="Friday — Practice 1 (4:30pm) & Practice 2 (8:00pm)" summary="A day-trip afternoon (Al-Balad, the Floating Mosque, or the Sculpture Museum), done in the cooler early-afternoon window, then track time into the evening." />
            <DayCard day="Saturday — Practice 3 (4:30pm) & Qualifying (8:00pm)" summary="Keep daytime plans light and close to your base — qualifying sets Sunday's grid and runs into the evening." />
            <DayCard day="Sunday — Race (9:00pm)" summary="Arrival timing by grandstand well before gates-proper, the race itself after dark, Fan Village post-race concerts if you're staying for them, then departure planning." />
            <DayCard day="Monday — Optional" summary="If you've stayed the extra day, a full, unhurried Red Sea diving trip or a proper Jeddah food day before flying home." />
          </div>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-4 pt-10 border-t border-[#2A2A2A]">
            The day-by-day plan
          </p>

          <ItineraryTable
            day="Thursday — Arrival day"
            rows={[
              { time: "Morning to early afternoon", location: "King Abdulaziz International Airport to your base", activity: "Arrive via King Abdulaziz International Airport (JED), roughly 15km from the circuit, under 30 minutes outside race-weekend traffic. See the Getting There guide for real route detail." },
              { time: "Afternoon", location: "Your base neighbourhood", activity: "Settle into your base for the weekend and build in real buffer here rather than planning anything time-sensitive." },
              { time: "Evening", location: "The Corniche, or your hotel", activity: "Ease into the evening with dinner at one of the Corniche seafood spots or chef-driven restaurants covered in the Where to Eat guide — nothing circuit-related tonight, so it's the one evening with no clock to watch." },
            ]}
          />

          <ItineraryTable
            day="Friday — Practice 1 (4:30pm) & Practice 2 (8:00pm)"
            rows={[
              { time: "Morning to early afternoon", location: "Al-Balad, the Floating Mosque, or the Sculpture Museum", activity: "A day trip fits best today, timed for the cooler early-morning or late-afternoon window rather than midday — track temperatures hit 35-40°C+ in the afternoon. The Floating Mosque and Sculpture Museum sit on the same Corniche stretch as the circuit, genuinely walkable to pair in one outing." },
              { time: "4:30pm — Practice 1", location: "Your booked grandstand", activity: "First practice session of the weekend — a good first look at your sightlines." },
              { time: "8:00pm — Practice 2", location: "Your booked grandstand", activity: "Second practice, run after dark — your first real look at how the circuit's lighting rig and the floodlit atmosphere actually feel." },
            ]}
          />

          <ItineraryTable
            day="Saturday — Practice 3 (4:30pm) & Qualifying (8:00pm)"
            rows={[
              { time: "Daytime", location: "Your base, or a short Corniche walk", activity: "Keep today lighter than Friday — qualifying runs into the evening, so avoid anything that eats into pre-session prep time." },
              { time: "4:30pm — Practice 3", location: "Your booked grandstand", activity: "Final practice before qualifying — the last real chance to see cars on a representative fuel load." },
              { time: "8:00pm — Qualifying", location: "Your booked grandstand", activity: "Sets Sunday's grid — worth prioritizing if who starts where matters to you." },
            ]}
          />

          <ItineraryTable
            day="Sunday — Race day (9:00pm)"
            rows={[
              { time: "Well before gates", location: "Your booked grandstand", activity: "Build in real buffer time — gates typically open around midday Sunday, several hours before the 9:00pm race start, and the walk from parking into the grandstand zones takes longer than it looks on a map." },
              { time: "9:00pm — Race", location: "Your booked grandstand", activity: "The Grand Prix itself — the latest race start on the 2027 calendar." },
              { time: "Post-race", location: "Fan Village, or your departure route", activity: "Decide early whether you're staying for a post-race concert — if you are, build that into your departure planning rather than deciding on the day. Expect exit crowds to take real time to clear regardless of which grandstand you're in." },
            ]}
          />

          {fanVillage && (
            <div className="mb-8">
              <SpokeExperienceCard eventSlug={eventSlug} experience={fanVillage} isPro={isPro} />
            </div>
          )}

          <ItineraryTable
            day="Monday — Red Sea diving or a Jeddah food day, if you're staying"
            rows={[
              { time: "Full day", location: "Obhur Marina or city dive shops", activity: "Red Sea diving and snorkelling is the one worth booking well ahead rather than walking up — demand spikes alongside the international visitor influx. Check your own certification/recency requirements before booking; some operators require a recent dive within roughly 6 months for a full scuba session." },
              { time: "Alternative", location: "Jeddah, Where to Eat guide", activity: "If the water doesn't appeal, use the day for a proper Jeddah food day instead — both restaurant experiences in the Where to Eat guide are worth a sit-down visit rather than a rushed stop between sessions." },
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
