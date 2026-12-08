import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";

const SPOKE_ID = "arrival";

// No experience card in this spoke, per explicit founder instruction — all
// grandstand/hospitality experiences live in Tickets instead. BIC is a
// single-gate circuit (unlike Miami's multi-campus structure). Per the
// standing "never write time-sensitive information" rule, this avoids any
// present-tense sales/publication-status claim (no "not yet published,"
// no "hasn't opened") — it states only the durable, structural facts (one
// main gate, past-edition patterns) and points to the official site for
// the exact figures, without asserting what state that site is in right now.
//
// Rewritten 8 Dec 2026 to match Miami GP's sibling spoke's real structural
// density (campus/gate table, concrete past-edition figures, a dedicated
// bag-policy block) after the founder flagged this version as thin and
// badly written. New facts added, all sourced from gpdestinations.com's
// Trackside Bahrain GP guide (2027 edition) and this pack's own
// First-Timer's Guide experience — parking-pass ratio, the real banned-
// items list, and which 2 grandstands have confirmed wheelchair access —
// none invented, none duplicating what's already stated elsewhere.
export default async function ArrivalSpoke({ eventSlug }: { eventSlug: string }) {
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
      eventName="Bahrain Grand Prix"
      status="public"
      h1="One main entrance, but parking passes and bag rules aren't as simple as that sounds"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
    >
      <div className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">The direct answer</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          In both the 2024 and 2025 editions, BIC&apos;s gates opened at 9am and stayed open until 11pm on race
          days — a consistent pattern across both years, though not yet a confirmed 2027 figure. Arrive well
          before your session&apos;s start time rather than right at the gate-open mark: queues build fastest in
          the hour or two before the first on-track action, not right when the gates first open.
        </p>
      </div>

      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Bahrain International Circuit runs through a single main entrance and ticket-validation point behind the
        Main Grandstand, not the multi-campus, multiple-gate structure some circuits use — so there&apos;s no
        "which gate for which grandstand" puzzle to solve here. What genuinely matters instead is parking, what
        you&apos;re allowed to bring, and getting a stand with real accessibility confirmed ahead of time.
      </p>

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Parking passes aren&apos;t automatic per car</p>
        <div className="flex flex-col gap-2">
          <CampusRow label="How passes work" value="One parking pass is issued for every three tickets purchased, not automatically per vehicle — a group of two needs to request an extra pass through the circuit's own call centre ahead of time, not sort it out at the gate." />
          <CampusRow label="Windscreen requirement" value="The pass has to be displayed on your windscreen before you arrive. Turning up without it means entry is refused outright, not just delayed." />
          <CampusRow label="Where it's located" value="Most free parking sits behind the Main Grandstand, with an overflow lot at the Rashid Equestrian & Horseracing Club (shuttle buses every 10 minutes) once the closer spaces sell out, which they do most years." />
        </div>
      </div>

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Bag policy and banned items</p>
        <p className="text-sm text-[#A3A3A3] leading-6 mb-4">
          Expect a bag search at entry. Beyond the obvious (knives, fireworks), BIC&apos;s banned-items list also
          turns away drones, walkie-talkies, laser devices, phone jammers, and any glass container — a longer and
          stricter list than most first-timers assume. A detachable telephoto lens over roughly 300mm is a genuine
          grey area too; pack it disassembled and expect it to draw attention at the scanner either way. Exact
          bag-size limits are set per edition by the circuit — check BahrainGP.com&apos;s own event guide for this
          edition&apos;s real figures rather than relying on a different circuit&apos;s published policy.
        </p>
        <div className="flex flex-col gap-2">
          <CampusRow label="Simplest option" value="Bring as little as possible — a pocket-sized kit avoids the bag-check line entirely" />
          <CampusRow label="ID" value="Bring a valid photo ID that matches the name on your booking, in case it's requested at the gate" />
        </div>
      </div>

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Accessibility</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          The circuit is not fully wheelchair accessible across every grandstand and event area — the Beyon and
          Main Grandstands are specifically equipped with wheelchair-accessible facilities. Contact the circuit or
          BahrainGP.com ahead of travel to confirm current arrangements for the stand you&apos;re booking, rather
          than assuming every stand offers the same access.
        </p>
      </div>

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Water and refills</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          Water bottles are typically required to be empty on entry, refillable inside once you're through
          security — bring one rather than relying on buying water trackside all weekend.
        </p>
      </div>

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What we&apos;d actually do</p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            Sort your parking pass out well before race week, not on arrival — if you&apos;re a group of two or
            fewer, call ahead for the extra pass rather than assuming the circuit will handle it at the gate. Build
            in real buffer time on race day specifically — this is the one day queues have genuinely lengthened in
            past editions, and the Sprint weekend format means Saturday also carries extra on-track sessions worth
            arriving early for. Check BahrainGP.com for the real gate times and bag policy for this edition rather
            than relying on a past year&apos;s figures.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}

function CampusRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-black tracking-widest uppercase text-[#6A6A6A] mb-0.5">{label}</p>
      <p className="text-sm text-[#A3A3A3] leading-6">{value}</p>
    </div>
  );
}
