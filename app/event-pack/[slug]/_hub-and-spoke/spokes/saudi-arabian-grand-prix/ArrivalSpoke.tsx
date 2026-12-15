import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";

const SPOKE_ID = "arrival";

// No experience card in this spoke, matching the Cost/Arrival pattern on
// every sibling event — all grandstand/hospitality experiences live in
// Tickets and Luxury instead. Facts sourced the same session as this
// event's Circuit Overview rewrite (ticketsjeddah.com, thef1spectator.com,
// gpdestinations.com, official saudi.gp fan-zones page), cross-checked
// across sources and flagged where sources genuinely conflict rather than
// stated as a single confirmed figure.
// "Bag policy and banned items" added 14 Dec 2026, following the same
// bag-policy density the founder asked for on Bahrain/Italian/US/Belgian's
// sibling Arrival spokes — this event genuinely had none. The official
// saudiarabiangp.com/en/parking-entry and /en/support-faq pages were
// checked directly (14 Dec 2026) and render empty (client-rendered app
// shell, no published bag/banned-items copy as of this build) — so unlike
// those sibling events, no official-site figure exists to cite here yet.
// The specifics below (200mm detachable-lens line, glass-container and
// drone bans, airport-style screening) are sourced to riyadhracing.pages.dev
// (an unofficial but detailed third-party attending guide), explicitly
// flagged as such rather than presented as an official circuit rule — never
// state these as officially confirmed until saudiarabiangp.com actually
// publishes its own list. Drone rules corroborated independently (Saudi
// drone-registration/fee requirements are a national rule, not circuit-
// specific). No lockers available on-site, per f1destinations.com. Built
// 13 Dec 2026.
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
      eventName="Saudi Arabian Grand Prix"
      status="public"
      h1="Gates open hours before track action — a parking pass is not a buy-on-the-day option"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
    >
      <div className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">The direct answer</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          Gates have typically opened around 1:00pm Friday and Saturday, and midday on Sunday — several hours before
          track action starts. Arriving 2+ hours before the first session is the standard advice, since the walk
          from parking or the shuttle drop-off into the grandstand zones takes longer than it looks on a map. Confirm
          exact 2027 times closer to race week, as they&apos;ve shifted slightly between editions.
        </p>
      </div>

      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Because this is a night race on a genuinely fast, high-walled street circuit, the logistics that matter most
        aren&apos;t which gate to use — it&apos;s parking, what you can bring, and pacing your arrival around the
        heat before the sun goes down.
      </p>

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Parking passes aren&apos;t sold at the gate</p>
        <div className="flex flex-col gap-2">
          <CampusRow label="Grandstand and hospitality" value="Collect your parking pass in advance from the circuit's Visitor Centre — this isn't a buy-on-the-day option, so sort it before race week if you're driving." />
          <CampusRow label="General Admission" value="GA parking runs along Prince Sultan Street with a free shuttle covering the roughly 1.5-2km into the circuit gates." />
          <CampusRow label="Grandstand parking lots" value="Central Parking (King Abdul Aziz Street) and Main Parking (King Abdul Aziz Road) serve grandstand ticket holders — both a shorter walk in than the GA option. Lots fill fast on race day itself; arriving by mid-afternoon is the realistic way to guarantee a space." />
        </div>
      </div>

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Bag policy and banned items</p>
        <p className="text-sm text-[#A3A3A3] leading-6 mb-4">
          Expect an airport-style security screening at entry, with bag checks across multiple layers. The official
          saudiarabiangp.com site hasn&apos;t published this edition&apos;s exact bag-size limit or full banned-items
          list yet — per unofficial but detailed attendee guides, expect glass containers of any kind, drones, and
          large backpacks over an as-yet-unconfirmed size to be turned away, alongside the obvious (weapons,
          fireworks). A detachable telephoto lens beyond roughly 200mm is reportedly a grey area too — pack it
          disassembled and expect scrutiny at the scanner either way. Confirm the real, current-edition figures on
          saudiarabiangp.com&apos;s own event guide closer to race week rather than relying on a different
          circuit&apos;s policy or last year&apos;s numbers.
        </p>
        <div className="flex flex-col gap-2">
          <CampusRow label="Drones" value="Banned outright for spectators, and genuinely not worth the risk — Saudi Arabia requires individual registration and a fee (SAR 250 private / SAR 500 commercial) with customs declaration in advance, so an unregistered drone is realistically confiscated at the border before it ever reaches the circuit." />
          <CampusRow label="Lockers" value="No on-site storage lockers to rent — bring only what you're prepared to carry all day." />
          <CampusRow label="Photography" value="Photography is generally welcome at the circuit and in public spaces, but avoid photographing government or security installations, and ask explicit consent before photographing Saudi nationals, especially women — treated as genuinely inappropriate otherwise, not just a faux pas." />
          <CampusRow label="Simplest option" value="Bring as little as possible — a pocket-sized kit avoids the bag-check line entirely." />
        </div>
      </div>

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Inside the gates</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          Two main fan zones exist: the Main Fan Zone behind the Main Grandstand, and the Central Fan Zone near the
          Central Grandstands between Turns 7-10, with the separate Jeddah Promenade area near Turn 18 running as a
          quieter break spot. Food and drink stalls are plentiful throughout — card payment is standard — and
          there&apos;s no public Wi-Fi inside the general circuit grounds (hospitality suites are the exception), so
          don&apos;t plan on a reliable signal for streaming or uploads mid-session.
        </p>
      </div>

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Pace your arrival around the heat, not the gate time</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          Gates open hours before the sun goes down, and this remains a desert climate even with the race itself
          running at night — bring water and sun protection for the daytime stretch of your arrival window, then
          expect to need little more than a light layer once darkness falls for the main session. See this
          pack&apos;s{" "}
          <a href={`/event-pack/${eventSlug}/weather`} className="text-[#AAFF00] hover:text-[#BBFF33] underline">
            Weather Guide
          </a>{" "}
          for the specific temperature breakdown.
        </p>
      </div>

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What we&apos;d actually do</p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            Collect your parking pass from the Visitor Centre as soon as your tickets are confirmed, not the week of
            the race. Plan to be through the gates at least 2 hours before the first session you care about, and
            treat the walk from parking as longer than it looks — the lots fill fast and the stretch to the
            grandstands takes real time. Arrive before full darkness at least once during the weekend specifically
            to watch the circuit&apos;s lighting rig switch on — a moment many first-time visitors don&apos;t plan
            for and later wish they&apos;d seen.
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
