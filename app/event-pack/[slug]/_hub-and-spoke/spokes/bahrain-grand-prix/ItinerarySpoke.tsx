import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus, isSpokeUnlocked } from "../../_lib/getSpokeData";
import { getMiniPackPricing } from "@/lib/packPricing";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "itinerary";

// Rebuilt from scratch 3 Dec 2026 — the previous content was entirely stale
// Malaysia (KLIA, Petronas Towers, Batu Caves, Jalan Alor, fabricated 2026
// session clock times for a race that was never actually at Sepang for
// 2027). Per the skill's session-times BLOCKER, no 2027 clock times existed
// at build time (confirmed via WebSearch, 3 Dec 2026 — F1 announced dates
// and Sprint format in Sep 2026, no detailed timetable published) — this
// itinerary used the confirmed Sprint weekend STRUCTURE (Friday Sprint
// Qualifying, Saturday Sprint + Qualifying, Sunday Race) without inventing
// clock times, and routes every day through real Bahrain experiences built
// elsewhere in this pack via links, never a duplicate SpokeExperienceCard.
//
// Gated section rebuilt 8 Dec 2026 into the Time/Location/Activity
// ItineraryTable format (matching Miami GP's sibling spoke) — the previous
// version was 2-3 loose paragraphs per day, not an actual hour-by-hour
// itinerary.
//
// Official 2027 session local (track) times confirmed 11 Dec 2026 directly
// from formula1.com/en/racing/2027/bahrain's Schedule table (Track time
// toggle): Practice 1 14:30, Sprint Qualifying 18:30 (Fri); Sprint 15:00,
// Qualifying 19:00 (Sat); Race 18:00 (Sun).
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
  const fanVillage = linkedExperiences.find((e) => e.slug.includes("fan-village-post-race-concerts-bahrain-gp-"));

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      justPurchasedProductType={justPurchasedProductType}
      eventName="Bahrain Grand Prix"
      status="teaser"
      h1="A sample Sprint weekend, day by day"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      miniPackOption={miniPackOption}
      ctaCopy="Buy the Itinerary Guide alone, or the full Event Guide, to unlock the full hour-by-hour itinerary for all five days — exact session times, real day-trip sequencing, and the transit move to make next, so you're never guessing what to do between sessions."
    >
      {/* Free teaser — the weekend's basic 5-day shape only (day names, no
          specific activities/times). Everything with real planning value
          (the rhythm essay, session times, day-by-day summaries,
          hour-by-hour tables) is gated behind isUnlocked (full pack or the
          Itinerary Guide mini-pack) — same fix as Singapore GP's Itinerary
          spoke; see add-mini-guides-to-existing-event-pack skill §3. */}
      {!isUnlocked && (
        <div className="flex flex-col gap-2 mb-8">
          <p className="text-sm text-[#A3A3A3]">Bahrain&apos;s 2027 weekend runs as a Sprint, with an extra competitive session on Saturday.</p>
          <p className="text-sm text-[#A3A3A3]">
            <span className="text-white font-bold">Thursday:</span>{" "}Arrival
          </p>
          <p className="text-sm text-[#A3A3A3]">
            <span className="text-white font-bold">Friday:</span>{" "}Practice &amp; Sprint Qualifying
          </p>
          <p className="text-sm text-[#A3A3A3]">
            <span className="text-white font-bold">Saturday:</span>{" "}Sprint &amp; Qualifying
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
            Bahrain&apos;s 2027 weekend runs as a Sprint — Friday carries a practice session and Sprint Qualifying,
            Saturday runs the Sprint race itself plus the main qualifying session, and Sunday is the Grand Prix.
            That's an extra competitive session versus a standard weekend, which changes how much free time each
            day actually has. Friday carries Practice 1 at 2:30pm local and Sprint Qualifying at 6:30pm local,
            Saturday&apos;s Sprint goes off at 3:00pm local with the main Qualifying session at 7:00pm local that
            same evening, and Sunday&apos;s race starts at 6:00pm local.
          </p>

          <div className="flex flex-col gap-3 mb-8">
            <DayCard day="Thursday — Arrival" summary="Land, settle into your base — Manama or the Zallaq circuit resorts — and use the evening for an easy first night, Block 338 or a hotel restaurant." />
            <DayCard day="Friday — Practice (2:30pm) & Sprint Qualifying (6:30pm)" summary="A day-trip morning (Manama Souq, Bahrain Fort, or Al Fateh Grand Mosque), then track time in the afternoon/evening session." />
            <DayCard day="Saturday — Sprint (3:00pm) & Qualifying (7:00pm)" summary="The busiest on-track day of the weekend — two real sessions. Less room for a full excursion; keep plans close to the circuit or in Manama." />
            <DayCard day="Sunday — Race (6:00pm)" summary="Arrival timing by grandstand, the race itself, Fan Village post-race concerts if you're staying for them, then departure planning." />
            <DayCard day="Monday — Optional" summary="If you've stayed the extra day, a full, unhurried Tree of Life trip or a proper Manama food day before flying home." />
          </div>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-4 pt-10 border-t border-[#2A2A2A]">
            The day-by-day plan
          </p>

          <ItineraryTable
            day="Thursday — Arrival day"
            rows={[
              { time: "Morning to early afternoon", location: "Bahrain International Airport to your base", activity: "Arrive via Bahrain International Airport, roughly 35-40km from the circuit and closer still to Manama. Use a taxi, rideshare, or your hotel's own transfer — see the Getting There guide for real route detail." },
              { time: "Afternoon", location: "Your base neighborhood", activity: "Settle into your base for the weekend and build in real buffer here rather than planning anything time-sensitive." },
              { time: "Evening", location: "Block 338, or your hotel", activity: "If you've picked Manama for the city access, ease into the evening with dinner in Block 338 or at one of the restaurants in the Where to Eat guide — nothing circuit-related tonight, so it's the one evening with no clock to watch." },
            ]}
          />

          <ItineraryTable
            day="Friday — Practice (2:30pm) & Sprint Qualifying (6:30pm)"
            rows={[
              { time: "Morning", location: "Manama Souq, Bab Al Bahrain, or Bahrain Fort", activity: "A day trip fits best today, before the afternoon/evening session takes over. Manama Souq and Bab Al Bahrain reward an unhurried wander with no real planning needed; Bahrain Fort is the richer half-day if you want a genuine archaeological site — and it's closed Mondays, so today is a real opportunity, not just a convenient one." },
              { time: "2:30pm — Practice 1", location: "Your booked grandstand", activity: "First practice session of the weekend — a good first look at your sightlines before Sprint Qualifying." },
              { time: "6:30pm — Sprint Qualifying", location: "Your booked grandstand", activity: "Sets the Sprint grid — the lowest-pressure viewing of the weekend, worth using to settle into your stand before the Sprint and race proper." },
            ]}
          />

          <ItineraryTable
            day="Saturday — Sprint (3:00pm) & Qualifying (7:00pm)"
            rows={[
              { time: "3:00pm — Sprint", location: "Your booked grandstand", activity: "The day with the least free time of the whole weekend — a Sprint race and a full qualifying session both run today. Keep any plans outside the circuit close and brief; Manama Souq is about the only day-trip option short enough to fit around today's schedule." },
              { time: "7:00pm — Qualifying", location: "Your booked grandstand", activity: "Sets Sunday's grid — worth prioritizing if who starts where matters to you." },
              { time: "Evening", location: "Manama or your hotel", activity: "Keep tonight low-key — tomorrow is race day, and today's two sessions make for a genuinely long day already." },
            ]}
          />

          <ItineraryTable
            day="Sunday — Race day (6:00pm)"
            rows={[
              { time: "Well before lights-out", location: "Your booked grandstand", activity: "Build in real buffer time before the gates — this is the day queues have genuinely lengthened in past editions, and it's the one day you don't want to be rushing." },
              { time: "6:00pm — Race", location: "Your booked grandstand", activity: "The Grand Prix itself." },
              { time: "Post-race", location: "Fan Village, or your departure route", activity: "Decide early whether you're staying for a post-race concert or the Adliya street-festival side of race week — if you are, build that into your departure planning rather than deciding on the day. Expect exit crowds to take real time to clear regardless of which grandstand you're in." },
            ]}
          />

          {fanVillage && (
            <div className="mb-8">
              <SpokeExperienceCard eventSlug={eventSlug} experience={fanVillage} isPro={isPro} />
            </div>
          )}

          <ItineraryTable
            day="Monday — the Tree of Life, if you're staying"
            rows={[
              { time: "Full day", location: "Tree of Life, near Jebel Dukhan", activity: "The one genuinely worth its own extra day rather than squeezing into race week — it sits out near the circuit itself rather than near Manama, so pairing it with a Manama day means real backtracking. Go early before the desert heat builds, and treat it as a real half-day, not a 20-minute photo stop; there's genuinely nothing else out there, which is most of the point of going." },
              { time: "Alternative", location: "Manama, Where to Eat guide", activity: "If the desert trip doesn't appeal, use the day for a proper Manama food day instead — all three restaurants in the Where to Eat guide are worth a sit-down visit rather than a rushed stop between sessions." },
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
