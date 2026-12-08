import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "first-timer-guide";

// Rebuilt 8 Dec 2026 into the 5-mistakes format (matching United States GP's
// FirstTimerGuideSpoke) after the founder flagged that the free intro content
// was a near-verbatim restatement of the linked "First Timer's Guide to the
// Bahrain GP" ExperienceCard (Sprint format, visa, currency/alcohol, cultural
// basics all already covered there). The 5 mistakes below are new facts,
// researched 8 Dec 2026 via gpdestinations.com's Trackside and Getting
// Around Bahrain GP pages (2027 edition) — parking-pass ratio, the free
// inter-hotel shuttle schedule, the banned-items list, grandstand signal
// dead zones, and Fan Zone/concert timing — none restated from the
// ExperienceCard above.
export default async function FirstTimerGuideSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;
  const firstTimerExp = linkedExperiences.find((e) => e.slug.includes("first-timers-guide-bahrain-gp-"));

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
      h1="5 mistakes first-time visitors make at Bahrain International Circuit"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Bahrain was the first country in the Middle East to host a Formula 1 race, opening its purpose-built
        circuit at Sakhir in 2004 — before Abu Dhabi, before Qatar, before any other Gulf round now on the
        calendar. The weekend itself runs smoothly once you know its real logistics; here&apos;s what genuinely
        trips up a first-time visitor, drawn from real detail rather than generic advice.
      </p>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Mistake 1 — not knowing your parking pass is tied to your ticket count</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-6">
        <p className="text-sm text-[#A3A3A3] leading-6">
          BIC issues one parking pass for every three tickets purchased, not automatically per car — a group of
          two needs to request an extra pass through the circuit&apos;s own call centre ahead of time, not sort it
          out at the gate. The pass has to be stuck to your windscreen before you arrive; turning up without it
          means entry is refused outright, not just inconvenienced. Most free parking sits behind the Main
          Grandstand, with an overflow lot at the Rashid Equestrian &amp; Horseracing Club (shuttle buses every
          10 minutes) once the closer spaces sell out, which they do most years.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Mistake 2 — packing something that gets confiscated at the gate</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-6">
        <p className="text-sm text-[#A3A3A3] leading-6">
          BIC&apos;s banned-items list is longer and stricter than most first-timers assume — beyond the obvious
          (knives, fireworks), it also turns away drones, walkie-talkies, laser devices, phone jammers, and any
          glass container. A detachable telephoto lens over roughly 300mm is a genuine grey area too — pack it
          disassembled and expect it to draw attention at the scanner either way.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Mistake 3 — assuming your phone will have signal in the grandstand</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-6">
        <p className="text-sm text-[#A3A3A3] leading-6">
          Mobile signal genuinely drops out in some of the more enclosed grandstands with tens of thousands of
          phones competing for the same tower — the Main Grandstand has its own Wi-Fi to compensate, but stands
          further around the lap don&apos;t. Don&apos;t rely on live-streaming the race or messaging in real time
          from a seat away from the Main Grandstand; download anything you&apos;ll need (tickets, maps, the F1
          app&apos;s data) before you lose signal, not after.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Mistake 4 — not knowing the free shuttle covers your hotel too, not just the airport</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-6">
        <p className="text-sm text-[#A3A3A3] leading-6">
          BIC&apos;s free race-week shuttle isn&apos;t just an airport transfer — the same network (roughly every
          45 minutes during its running hours) also runs directly between the circuit and a named list of hotels
          across Seef, the Diplomatic Area, Adliya, Juffair, and Sakhir itself, and even a hotel not on that list
          can usually ride it just by showing your F1 ticket. First-timers who only clock it as an airport shuttle
          default straight to a taxi or rideshare every day of the weekend, which adds up fast against a genuinely
          free option sitting right outside the lobby.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Mistake 5 — leaving before the Fan Village sets starts, or after the race ends</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-10">
        <p className="text-sm text-[#A3A3A3] leading-6">
          The Fan Village stage behind the Main Grandstand runs a free concert most race nights, typically starting
          around 9pm and running a couple of hours — easy to miss if you treat the chequered flag as the end of
          the day. Budget the opposite problem too: post-race exit traffic genuinely takes real time to clear, so
          treat the gap between the race ending and the concert starting as useful waiting time rather than a
          reason to rush for the car.
        </p>
      </div>

      {firstTimerExp && (
        <div className="mb-10">
          <SpokeExperienceCard eventSlug={eventSlug} experience={firstTimerExp} isPro={isPro} />
        </div>
      )}

      <p className="text-xs font-semibold tracking-widest uppercase text-[#AAFF00] mb-4 pt-10 border-t border-[#2A2A2A]">Practical essentials</p>

      <p className="text-sm font-bold text-white mb-2">Essential apps to download before you land</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-6">
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-sm font-bold text-white mb-1">Uber / Careem</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Both operate in Bahrain and generally quote a lower fare than a metered street taxi, with an
              upfront price shown before you confirm — the easiest way to move between Manama and the circuit
              outside of the free race-week shuttle.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-white mb-1">F1 Official App</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Live timing and the race control messages feed — yellow flags, safety car deployments,
              investigations, and penalties as they&apos;re issued. Genuinely useful trackside, not just for
              watching at home.
            </p>
          </div>
        </div>
      </div>

      <p className="text-sm font-bold text-white mb-2">What to actually carry</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-6">
        <p className="text-sm text-[#A3A3A3] leading-6">
          Your ticket and a government photo ID or passport, dinar alongside cards for the smaller local vendors
          that don&apos;t take card payment, and a portable power bank — a venue this size, this crowded, on one
          phone network, will drain a battery fast on photos and messaging alone.
        </p>
      </div>

      <p className="text-sm font-bold text-white mb-2">Accessibility</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5">
        <p className="text-sm text-[#A3A3A3] leading-6">
          The circuit is not fully wheelchair accessible across every grandstand and event area — the Beyon and
          Main Grandstands are specifically equipped with wheelchair-accessible facilities. Contact the circuit or
          BahrainGP.com ahead of travel to confirm current arrangements for the stand you&apos;re booking, rather
          than assuming every stand offers the same access.
        </p>
      </div>

      {isUnlocked && firstTimerExp?.whatToAvoid && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What we&apos;d actually watch for</p>
          <p className="text-sm text-[#A3A3A3] leading-7">{firstTimerExp.whatToAvoid}</p>
        </div>
      )}
    </SpokeShell>
  );
}
