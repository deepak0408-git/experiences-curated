import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "getting-there";

// 2 real, seeded transit experiences: Getting to Hard Rock Stadium (the real
// routes — Brightline/Aventura, Tri-Rail/Golden Glades, rideshare reality)
// and Miami International Airport to the Circuit. 17 Oct 2026.
//
// Expanded 30 Nov 2026 with the Tri-Rail/Golden Glades route (sourced from
// past-edition reporting: Tri-Rail serves Golden Glades station, with
// regular shuttles from there to the stadium) as a genuine second public
// transit option alongside Brightline, plus a "What we'd actually do"
// verdict section the spoke previously lacked entirely (it had zero gated
// content — this was the one public spoke genuinely thinner than its
// sibling-event equivalent, not by gating choice but by missing content).
// No specific gate-letter-to-grandstand map is independently confirmable
// for 2027 (see MapSpoke's sourcing note) — stated honestly below rather
// than invented.
export default async function GettingThereSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;

  const gettingThere = linkedExperiences.find((e) => e.slug.includes("miami-gp-getting-there-"));
  const airportToCircuit = linkedExperiences.find((e) => e.slug.includes("miami-gp-airport-to-circuit-"));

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
      h1="Brightline to Aventura plus a free shuttle beats fighting race-weekend traffic"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Driving yourself to Hard Rock Stadium and parking on-site is the slowest, least reliable route during race
        weekend — the circuit&apos;s own transport guidance is built around getting people onto trains and shuttles
        instead. Two real public transit routes cover most visitors: Brightline to Aventura, and Tri-Rail to Golden
        Glades — both end in a free shuttle to the stadium grounds.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {gettingThere && <SpokeExperienceCard eventSlug={eventSlug} experience={gettingThere} isPro={isPro} />}
        {airportToCircuit && <SpokeExperienceCard eventSlug={eventSlug} experience={airportToCircuit} isPro={isPro} />}
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Two real routes in</p>
      <div className="flex flex-col gap-3 mb-8">
        <RouteRow
          name="Brightline → Aventura"
          detail="The single most recommended route — Brightline runs a free shuttle directly from Aventura station to a drop-off point inside the circuit grounds. Book trains and check real-time departures in the Brightline app."
        />
        <RouteRow
          name="Tri-Rail → Golden Glades"
          detail="The budget alternative for fans without a car, and the easier option if you're already staying north of the circuit — Tri-Rail serves Golden Glades station, with its own regular shuttle service on to the stadium."
        />
      </div>

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">If you're driving anyway</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          Parking passes must be bought in advance — they are not sold at the gate on race day, and past editions
          have sold out ahead of the weekend. Official lots sit well outside the stadium itself (some several miles
          out), each with its own shuttle in — driving yourself does not mean parking at the circuit, and the
          shuttle leg is unavoidable either way.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Essential apps for the trip</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <div className="flex flex-col gap-3">
          <div>
            <p className="text-sm font-bold text-white mb-1">Brightline</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Books your train and shows real-time departures for the Aventura route — it&apos;s the backbone of the
              recommended route to the circuit, and checking it the morning of each session saves a wasted trip if
              a departure has shifted.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-white mb-1">Tri-Rail</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Covers the Golden Glades alternative route — schedules and real-time tracking for the trains that feed
              that shuttle connection.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-white mb-1">The official F1 Miami GP app</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Covers the campus map, gate locations, and Guest Experience HQ points once you&apos;re on-site — worth
              downloading before you land (full detail in the Venue Map guide).
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-white mb-1">F1TV</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Onboard camera angles and additional data feeds to complement whatever you can see from your seat —
              especially useful if your grandstand only covers one section of the lap.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold text-white mb-1">A rideshare app (Uber/Lyft)</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Works for airport transfers and getting around Miami generally, but remember every circuit
              pickup/drop-off happens at off-site lots during race weekend, not at the gates.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-5 mb-4">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Rideshare reality check</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          Every rideshare pickup and drop-off at the circuit happens at off-site lots, not at the gates themselves —
          expect real surge pricing and long waits on race days. One workaround: have your driver drop you at the
          Aventura Brightline station instead, then finish the journey on the free shuttle.
        </p>
      </div>

      <div className="mt-2 pt-10 border-t border-[#2A2A2A]">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What we&apos;d actually do</p>
        <p className="text-sm text-[#A3A3A3] leading-7">
          Buy your Brightline or Tri-Rail tickets and, if you&apos;re driving, your parking pass, as soon as your
          dates are confirmed — both trains and parking passes have a real track record of selling out ahead of
          race weekend, and neither is something you can simply buy on the day. Pick your route based on where
          you&apos;re staying, not habit: Aventura suits a South Beach or Brickell base best, while Golden Glades
          is the more direct option if you&apos;re north of the circuit already. Whichever you choose, confirm
          your specific gate against your ticket type the night before using the official campus map (see the
          Venue Map guide) — Miami&apos;s campus-based layout means the shuttle drop point and your actual
          entrance aren&apos;t always the same walk.
        </p>
      </div>
    </SpokeShell>
  );
}

function RouteRow({ name, detail }: { name: string; detail: string }) {
  return (
    <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4">
      <p className="text-sm font-bold text-white mb-1.5">{name}</p>
      <p className="text-sm text-[#A3A3A3] leading-6">{detail}</p>
    </div>
  );
}
