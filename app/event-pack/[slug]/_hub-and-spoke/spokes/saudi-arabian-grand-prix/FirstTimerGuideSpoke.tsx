import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "first-timer-guide";

// 5-mistakes format matching the sibling events' FirstTimerGuideSpoke
// pattern. The linked "First Timer's Guide to the Saudi Arabian GP"
// experience already covers eVisa timing, the dry-country reality, dress
// code, and the night-race schedule. Mistakes 1-3 below are deliberately
// new facts not in that card (circuit parking-pass system, mada/STC Pay
// local payment apps). Mistakes 4-5, per founder direction 14 Dec 2026,
// deliberately DO overlap with the linked card's dry-country/alcohol point —
// reframed here as specific, actionable gotchas (prayer-time closures,
// assuming hospitality/Paddock Club is a dry-law exception) rather than a
// flat restatement. Built 13 Dec 2026.
export default async function FirstTimerGuideSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;
  const firstTimerExp = linkedExperiences.find((e) => e.slug.includes("saudi-gp-first-timers-guide-"));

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
      h1="5 mistakes first-time visitors make at Jeddah Corniche Circuit"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Saudi Arabia opened fully to international tourism only in recent years, so the Saudi Arabian Grand Prix will
        genuinely be a first visit to the country for most international fans. The weekend itself runs smoothly once
        you know its real logistics — here&apos;s what trips up a first-time visitor specifically.
      </p>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Mistake 1 — assuming you can buy a parking pass at the gate</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-6">
        <p className="text-sm text-[#A3A3A3] leading-6">
          Grandstand and hospitality ticket holders collect their parking pass in advance from the circuit&apos;s
          Visitor Centre — this isn&apos;t sold on the day, and showing up without one means falling back on the
          shuttle or ride-hail instead. Sort this out as soon as your tickets are confirmed, not race week.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Mistake 2 — not knowing Careem is the real local market leader, not Uber</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-6">
        <p className="text-sm text-[#A3A3A3] leading-6">
          Both Uber and Careem operate in Jeddah, alongside Bolt and Jeeny — but Careem is generally the stronger-
          coverage option locally. Check more than one app for price and wait time before booking rather than
          defaulting to whichever app you already have installed from home.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Mistake 3 — relying only on a card, not realizing mada/STC Pay dominate locally</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-6">
        <p className="text-sm text-[#A3A3A3] leading-6">
          International cards work at most hotels and larger restaurants, but mada (the national card network) and
          STC Pay are the dominant local payment methods at smaller vendors — carry some cash as a backup for stalls
          and smaller shops where a foreign card may not be accepted.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Mistake 4 — not planning around the five daily prayer times</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-6">
        <p className="text-sm text-[#A3A3A3] leading-6">
          Saudi Arabia&apos;s five daily prayers (Fajr, Dhuhr, Asr, Maghrib, Isha) fall at different clock times every
          day. Shops no longer have to close for them, but plenty of smaller independent stores, barbers, and
          neighborhood vendors still do, briefly, out of habit — hotel restaurants and international chains
          generally stay open. Check a prayer-times app for the day rather than assuming a small shop will be open
          at any given moment, and build a short buffer into tight connections like a taxi booking made right as one
          starts.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Mistake 5 — assuming hospitality or Paddock Club is an exception to the dry law</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-10">
        <p className="text-sm text-[#A3A3A3] leading-6">
          Saudi Arabia is dry nationwide, with no race-weekend carve-out — that covers grandstands, hospitality
          suites including Paddock Club, restaurants, and hotels alike. Fans coming from F1&apos;s usual hospitality
          culture elsewhere on the calendar should reset that specific expectation before arrival rather than
          discovering it at the bar.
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
            <p className="text-sm font-bold text-white mb-1">Careem</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              The strongest-coverage ride-hailing option locally — supports cash, cards, Apple Pay, and its own
              Careem Pay credit. Worth having installed even if you already use Uber at home.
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
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5">
        <p className="text-sm text-[#A3A3A3] leading-6">
          Your ticket and a government photo ID or passport, some cash alongside your cards for smaller vendors
          that run on mada/STC Pay rather than foreign cards, and a portable power bank — a venue this size, this
          crowded, with no public Wi-Fi inside the general grounds, will drain a battery fast on photos and
          messaging over mobile data alone.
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
