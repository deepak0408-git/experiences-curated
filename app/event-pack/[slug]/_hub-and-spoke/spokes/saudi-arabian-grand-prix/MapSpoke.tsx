import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";
import ZoomableImage from "../../_components/ZoomableImage";

const SPOKE_ID = "map";
const CIRCUIT_MAP_URL = "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/saudi-arabian-grand-prix-circuit-map.png";

// Circuit map added 14 Dec 2026 (founder-supplied, "Images/Saudi -
// Corniche_Circuit_F1 Map.png", 3200x1800, numbered turns 1-27 and all
// named grandstands/hospitality zones labeled directly on the map),
// rendered via ZoomableImage matching Bahrain/Miami GP's pattern. Facts
// sourced the same session as this event's Circuit Overview rewrite
// (ticketsjeddah.com, gpdestinations.com, official saudi.gp fan-zones
// page).
// Stand-position description added 14 Dec 2026, read directly off the
// founder-supplied map image itself (not secondary text sources) after an
// initial draft wrongly placed Paddock Club "near Turn 25, further round
// the lap" — the image actually shows it sitting right beside/above the
// pits, directly across the home straight from Main Grandstand A/B, at
// the same point as the start/finish line. Central Grandstand's turn
// range (4-9) is also read directly off the map's own turn-number labels,
// not the circuit_seating_profile source note's "Turns 5-10 and 16-20"
// figure, which this map doesn't corroborate — flagged, not silently
// reconciled. Built 13 Dec 2026.
export default async function MapSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;
  const circuitOverview = linkedExperiences.find((e) => e.slug.includes("saudi-gp-circuit-overview-"));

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
      h1="A first-timer's guide to the venue itself"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Knowing which grandstand shows what matters, but so does knowing what&apos;s actually on site once
        you&apos;re through the gates — Jeddah Corniche Circuit is 6.174km with 27 corners, the fastest street
        circuit in the world, run entirely after dark under floodlights along the Red Sea waterfront.
      </p>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Circuit map</p>
      <p className="text-sm text-[#A3A3A3] leading-7 mb-4">
        The layout runs along the Corniche waterfront, with the start/finish line and pit building sitting at the
        point where the long back straight (Turns 25-27) meets the home straight. Main Grandstand A and B sit on
        that home straight just before the line — A closest to it, with start, finish, and pit lane all in one
        sightline, B just behind, angled toward the Turn 1 braking zone. Paddock Club sits directly across the
        straight from them, essentially right above the pits themselves, not off on its own elsewhere on the lap.
        From the line, the circuit sweeps through Turns 1-3 into its fast, flowing middle section, where Central
        Grandstand&apos;s four bundled sub-stands (A-D) overlook the esses around Turns 4-9 — the lap&apos;s one
        genuine hairpin, Turn 13, sits further on at the circuit&apos;s far point. Premium Hospitality is trackside
        on the run back, near Turns 21-24, before the final sweeping turns lead back past Paddock Club and Main
        Grandstand to the line. General Admission isn&apos;t tied to any one of these named stands — it runs
        standing-only along the stretches of the lap the map doesn&apos;t mark with a dedicated grandstand.
      </p>
      <ZoomableImage
        src={CIRCUIT_MAP_URL}
        alt="Jeddah Corniche Circuit layout with numbered turns and named grandstands"
        aspectClassName="aspect-[3200/1800]"
      />

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3 mt-8">What&apos;s on site</p>
      <div className="flex flex-col gap-3 mb-8">
        <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5">
          <p className="text-sm font-bold text-white mb-1">Fan zones</p>
          <p className="text-sm text-[#A3A3A3] leading-6">
            Two main fan zones run the whole weekend: the Main Fan Zone behind the Main Grandstand, and the Central
            Fan Zone near the Central Grandstands between Turns 7-10. The separate Jeddah Promenade area near Turn 18
            runs as a quieter break spot with its own activities, including a VR experience and a Ferris wheel.
          </p>
        </div>
        <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5">
          <p className="text-sm font-bold text-white mb-1">Food and drink</p>
          <p className="text-sm text-[#A3A3A3] leading-6">
            Food and drink stalls are plentiful throughout the circuit — card payment is standard, and prices carry
            typical event-day markup. Toilets and water points are marked at regular intervals on the circuit&apos;s
            own wayfinding map, with the usual pattern of longer queues right at session breaks.
          </p>
        </div>
        <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5">
          <p className="text-sm font-bold text-white mb-1">Connectivity</p>
          <p className="text-sm text-[#A3A3A3] leading-6">
            There&apos;s no public Wi-Fi inside the general circuit grounds — hospitality suites like Paddock Club
            are the exception. Don&apos;t plan on a reliable signal for streaming or uploads mid-session.
          </p>
        </div>
        <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5">
          <p className="text-sm font-bold text-white mb-1">The best spot to actually watch overtaking</p>
          <p className="text-sm text-[#A3A3A3] leading-6">
            Because this is a genuinely fast, low-margin layout — walls close to the racing line, few slow corners to
            reset position — the clearest overtaking tends to happen right after Turn 1, where the circuit widens
            into a stadium-style section built specifically to let cars run multiple lines side by side.
          </p>
        </div>
      </div>

      <div className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">More on the circuit itself</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          For the full history, design, and gate/parking logistics, see the circuit&apos;s own guide below.
        </p>
      </div>

      {circuitOverview && (
        <div className="mb-8">
          <SpokeExperienceCard eventSlug={eventSlug} experience={circuitOverview} isPro={isPro} />
        </div>
      )}

      {isUnlocked && circuitOverview?.insiderTips?.[1] && (
        <p className="text-sm text-[#A3A3A3] leading-7">{circuitOverview.insiderTips[1]}</p>
      )}
    </SpokeShell>
  );
}
