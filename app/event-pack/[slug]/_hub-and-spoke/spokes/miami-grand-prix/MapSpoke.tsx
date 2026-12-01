import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";
import ZoomableImage from "../../_components/ZoomableImage";

const SPOKE_ID = "map";
const CIRCUIT_MAP_URL = "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/miami-grand-prix-circuit-map.jpg";

// Rebuilt 30 Nov 2026 as a genuine circuit facility guide, matching the
// sibling-event MapSpoke pattern (Italian GP, Brazilian GP) — the previous
// version repurposed this slot for city neighborhoods, which have now moved
// to the Day Trips spoke instead. Facts below are sourced directly from
// f1miamigp.com's FAQ page and Hard Rock Stadium's own bag-policy page, plus
// F1's official Miami disability-services article — not from third-party
// aggregator guesswork. No specific gate-letter-to-grandstand map is
// published publicly in a form that can be independently verified for
// 2027 (sources conflict on gate numbers between the 2024/2025 editions),
// so this deliberately does NOT invent gate assignments — the official
// campus map (f1miamigp.com/experience/campus-map, also in the F1 Miami
// GP app) is the one accurate source and is linked directly instead.
//
// The Miami International Autodrome — Inside the Circuit experience card
// moved IN from ArrivalSpoke on 30 Nov 2026 — it's the circuit-layout/
// overview experience, and this is now the real facility/circuit guide,
// so it belongs here rather than in Arrival.
//
// Circuit map image added 30 Nov 2026 — founder-supplied file
// ("Images/Temp/Miami GP - Map.jpg", numbered turns + named grandstands),
// uploaded to R2 via scripts/upload-miami-gp-circuit-map.mjs, rendered via
// ZoomableImage matching the Italian GP sibling spoke's pattern. No
// license/credit info available for this file — unlike Italian GP's
// circuit map, no credit line is shown; founder confirmed proceeding
// without one, 30 Nov 2026.
export default async function MapSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;

  const autodrome = linkedExperiences.find((e) => e.slug.includes("miami-gp-autodrome-circuit-"));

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
      h1="A cashless, campus-style circuit — here's what's actually on site"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        The Miami International Autodrome runs across Hard Rock Stadium&apos;s grounds and its surrounding campus
        zones, split into roughly ten areas covering grandstands, hospitality, and general admission. The whole
        site is cashless — card or mobile payment only, nowhere on site accepts cash — and the official campus
        map, in the F1 Miami GP app and at f1miamigp.com/experience/campus-map, is the one source worth trusting
        for exact gate, dining, and restroom locations on the day, since gate assignments can shift between
        editions.
      </p>

      {autodrome && (
        <div className="mb-8">
          <SpokeExperienceCard eventSlug={eventSlug} experience={autodrome} isPro={isPro} />
        </div>
      )}

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Circuit map</p>
      <ZoomableImage
        src={CIRCUIT_MAP_URL}
        alt="Miami International Autodrome circuit layout with numbered turns and named grandstands"
        aspectClassName="aspect-[2048/873]"
      />

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3 mt-8">On-site facilities</p>
      <div className="flex flex-col gap-3 mb-8">
        <FacilityRow
          label="Food"
          detail="Concessions, bars, and lounges run throughout the Hard Rock Stadium zone, including a shaded food hall covering everything from cheeseburgers to croquetas to sushi. Cashless only — card or mobile payment everywhere."
        />
        <FacilityRow
          label="Bags"
          detail="Bring as little as possible. Past editions have capped non-clear bags at roughly 4.5in x 6.5in and clear bags/purses at roughly 12in x 6in x 12in, searched by X-ray or by hand at the gate — treat this as the general shape of the policy, not a confirmed 2027 figure, and check f1miamigp.com/the-circuit/faqs closer to race week for the exact limits that year."
        />
        <FacilityRow
          label="Accessibility"
          detail="Elevators move guests between levels inside the Hard Rock Stadium zone, and circuit bridge crossings have accessible lifts (the road bridges have ramp access only). Guests with accessibility or medical needs use the screening lanes at the edge of each entrance gate. Wheelchair rental and mobility assistance are available — F1's official Miami disability-services page has the current booking process."
        />
        <FacilityRow
          label="Guest Experience HQ"
          detail="The go-to stop for customer service, lost and found, lost child/person support, or any accessibility assistance you need once inside."
        />
        <FacilityRow
          label="Getting between zones"
          detail="The campus is genuinely spread out across multiple zones, not a single compact bowl — budget real walking time between, say, a North Campus grandstand and the Marina, especially if you're moving between sessions and a restaurant or hospitality booking in a different zone."
        />
      </div>

      <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What we&apos;d actually do</p>
        <p className="text-sm text-[#A3A3A3] leading-7">
          Download the official F1 Miami GP app and pull up the campus map before race morning, not after you
          arrive — confirming your gate, your grandstand&apos;s nearest Guest Experience HQ, and the food options
          in your specific zone takes five minutes with signal and considerably longer in a crowd without it.
          Since the published bag policy has shifted slightly between past editions, the safest call is simply
          not to bring one at all beyond what fits in a pocket — it avoids the search line entirely.
        </p>
      </div>
    </SpokeShell>
  );
}

function FacilityRow({ label, detail }: { label: string; detail: string }) {
  return (
    <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4">
      <p className="text-sm font-bold text-white mb-1.5">{label}</p>
      <p className="text-sm text-[#A3A3A3] leading-6">{detail}</p>
    </div>
  );
}
