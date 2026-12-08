import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";
import ZoomableImage from "../../_components/ZoomableImage";

const SPOKE_ID = "map";
const CIRCUIT_MAP_URL = "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/bahrain-grand-prix-circuit-map.png";

// Rebuilt from scratch 3 Dec 2026 — the previous content was entirely stale
// Sepang (The Mall, Welcome Centre, South Paddock, K1/Hill Stand cards).
// No grandstand cards here per the founder's "all grandstands in Tickets"
// instruction — this spoke covers the circuit's own facilities/layout
// instead, sourced from the real "Bahrain International Circuit — Middle
// East's First F1 Home" experience. No independently-confirmable facility
// map exists yet for 2027 beyond this experience's own research — stated
// honestly rather than inventing a zone-by-zone breakdown.
//
// 8 Dec 2026: added the circuit map image (founder-supplied,
// "Images/Bahrain_International_Circuit_F1 Map.png", 3200x1800, no
// license/credit info available — same no-credit precedent as Miami GP's
// own circuit map), rendered via ZoomableImage matching Miami's pattern.
// Also added a dedicated on-site food section — previously only mentioned
// in passing inside the Fan Zone card. New facts sourced via WebSearch
// (formula1.com, gpdestinations.com, newsofbahrain.com): Villa Mamas
// (also covered in Where to Eat, for Manama) has run a trackside stall in
// past editions, the circuit has run a "Bahraini Village" cultural-food
// area in past editions, and outside food/drink is not permitted inside
// the gates.
export default async function MapSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;
  const circuitOverview = linkedExperiences.find((e) => e.slug.includes("bahrain-international-circuit-overview-"));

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
      h1="A first-timer's guide to the venue itself"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Knowing which grandstand shows what matters, but so does knowing what&apos;s actually on site once
        you&apos;re through the gates — Bahrain International Circuit runs 5.412km over 15 turns, and has raced
        under floodlights every year since 2014, the second night race in F1 history after Singapore introduced
        the format in 2008.
      </p>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Circuit map</p>
      <ZoomableImage
        src={CIRCUIT_MAP_URL}
        alt="Bahrain International Circuit layout with numbered turns and named grandstands"
        aspectClassName="aspect-[3200/1800]"
      />

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3 mt-8">What&apos;s on site</p>
      <div className="flex flex-col gap-3 mb-8">
        <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5">
          <p className="text-sm font-bold text-white mb-1">Food</p>
          <p className="text-sm text-[#A3A3A3] leading-6">
            Outside food and drink is not permitted inside the gates, so budget for buying on site rather than
            bringing your own. Past race weekends have run genuinely real local food alongside the usual concession
            stands — Villa Mamas (the same Manama restaurant covered in the Where to Eat guide) has run a trackside
            stall in previous editions, and the circuit has staged a dedicated &quot;Bahraini Village&quot;
            showcasing local dishes and culture elsewhere on site. Treat any specific 2027 vendor lineup as
            unconfirmed until BahrainGP.com publishes it closer to race week — but expect the Fan Zone behind the
            Main Grandstand to remain the main hub for food and drink regardless of which vendors appear.
          </p>
        </div>
        <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5">
          <p className="text-sm font-bold text-white mb-1">Fan Zone</p>
          <p className="text-sm text-[#A3A3A3] leading-6">
            Sits directly behind the Main Grandstand and runs the whole weekend — food and drink stalls,
            merchandise, and a main stage hosting live concerts on Friday and Saturday nights, plus occasional
            driver or team-principal appearances confirmed only a few days out. A free 42-metre Ferris wheel with
            27 gondolas has been a fixture here since 2019, giving a real aerial view over the circuit and the
            desert beyond it — free to enter with any race ticket, no separate booking.
          </p>
        </div>
        <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5">
          <p className="text-sm font-bold text-white mb-1">Pit Lane Walk</p>
          <p className="text-sm text-[#A3A3A3] leading-6">
            The single best fan-access perk at Bahrain, and it&apos;s included with every race ticket, not sold
            separately. It usually runs Thursday evening of race week, with gates opening mid-afternoon and the
            walk itself running roughly 90 minutes — ticket holders walk the actual pit lane and see teams working
            in their garages up close. It draws real crowds, so arriving as early as the gates allow is worth it if
            getting close matters to you.
          </p>
        </div>
        <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5">
          <p className="text-sm font-bold text-white mb-1">Bahrain International Karting Circuit</p>
          <p className="text-sm text-[#A3A3A3] leading-6">
            A genuine, CIK-FIA-rated karting track on the same site, open to the public independent of race
            weekend. Adults drive 22-horsepower karts, kids aged 7-12 get a slower 7-horsepower session, and a
            double-seater kart lets a parent and child (or two friends) ride together. A combined day package —
            circuit tour, karting session, and 4x4 passenger ride — is also available most days outside race week.
          </p>
        </div>
      </div>

      {isUnlocked && circuitOverview?.insiderTips?.[1] && (
        <p className="text-sm text-[#A3A3A3] leading-7 mb-8">{circuitOverview.insiderTips[1]}</p>
      )}

      <div className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">More on the circuit itself</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          For the full history and what else is worth doing inside the gates, see the circuit&apos;s own guide
          below.
        </p>
      </div>

      {circuitOverview && (
        <div className="mb-8">
          <SpokeExperienceCard eventSlug={eventSlug} experience={circuitOverview} isPro={isPro} />
        </div>
      )}
    </SpokeShell>
  );
}
