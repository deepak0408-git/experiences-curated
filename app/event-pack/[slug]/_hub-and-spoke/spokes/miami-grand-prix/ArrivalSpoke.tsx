import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";

const SPOKE_ID = "arrival";

// "Which gate for which section" and "Bag policy" sections added 30 Nov
// 2026, matching Italian GP's sibling spoke pattern. Unlike Monza's stable,
// independently-confirmable lettered gates, Miami's gate-to-grandstand
// assignments have genuinely shifted between past editions and are not
// independently confirmable for 2027 — stated honestly (point to the
// official campus map) rather than inventing specific gate numbers. Bag
// policy figures reused from the same sourcing as MapSpoke (f1miamigp.com
// FAQ + Hard Rock Stadium's own bag-policy page).
//
// The Miami International Autodrome — Inside the Circuit experience card
// moved OUT of this spoke to MapSpoke on 30 Nov 2026 — it's the
// circuit-layout/overview experience, and MapSpoke is now the real
// facility/circuit guide (rebuilt the same day), so it belongs there
// instead of here.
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
      eventName="Miami Grand Prix"
      status="public"
      h1="North, West, Marina — three campuses, and your gate depends entirely on your ticket"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Miami&apos;s circuit is built across three distinct campus zones — North, West, and the Marina/Beach area —
        each tied to its own grandstands and its own entrance gates. Unlike circuits with a single main gate, which
        entrance you use at Miami depends entirely on which part of the circuit your ticket puts you in, so
        confirming your campus and gate before race morning genuinely matters here.
      </p>

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Which campus for which ticket</p>
        <div className="flex flex-col gap-2">
          <CampusRow label="North Campus" value="Start/Finish Grandstand, Turn 1 North Grandstand, Paddock Club, 72 Club" />
          <CampusRow label="West Campus" value="Turn 18 Grandstand, South/North Beach Grandstand, Turn 18 Club, Hard Rock Beach Club Deck" />
          <CampusRow label="Marina" value="Marina Grandstand, MSC Yacht Club" />
          <CampusRow label="General Admission" value="Campus Pass holders can access all 8 roaming zones across every campus" />
        </div>
      </div>

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Which gate for which section</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          Miami runs numbered gates tied to specific campuses and parking/shuttle drop points, but the exact
          gate-to-grandstand assignments have shifted between past editions and aren&apos;t independently
          confirmable for 2027 from public sources — the official campus map (in the F1 Miami GP app, also at
          f1miamigp.com/experience/campus-map) is the one source that updates with the current year&apos;s real
          gate numbers. Confirm your specific gate there once it&apos;s published, rather than relying on a past
          year&apos;s gate letter.
        </p>
      </div>

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Bag policy</p>
        <p className="text-sm text-[#A3A3A3] leading-6 mb-4">
          Past editions have capped non-clear bags at roughly 4.5in x 6.5in and clear bags/purses at roughly
          12in x 6in x 12in, searched by X-ray or by hand at the gate — treat this as the general shape of the
          policy, not a confirmed 2027 figure, and check f1miamigp.com/the-circuit/faqs closer to race week for
          the exact limits that year. The venue does not offer on-site luggage storage; the stadium&apos;s own
          page mentions lockers outside the grounds instead.
        </p>
        <div className="flex flex-col gap-2">
          <CampusRow label="Simplest option" value="Bring as little as possible — a pocket-sized kit avoids the bag-check line entirely" />
          <CampusRow label="Payment" value="Fully cashless — card or mobile payment only, no cash accepted anywhere on-site (see First-Timer's Guide)" />
        </div>
      </div>

      <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What we&apos;d actually do</p>
        <p className="text-sm text-[#A3A3A3] leading-7">
          Confirm your gate letter against your specific grandstand or hospitality product the night before, not
          on race morning — walking to the wrong campus entrance on a packed Sunday can mean a genuinely long
          walk around to the correct one. If you&apos;re on a Grandstand Pass, which rotates across three
          different zones over the weekend, double-check which campus you need for each day rather than
          defaulting to the one you used the day before.
        </p>
      </div>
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
