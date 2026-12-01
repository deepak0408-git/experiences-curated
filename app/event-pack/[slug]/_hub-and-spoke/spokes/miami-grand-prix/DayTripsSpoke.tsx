import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "day-trips";

// 4 real, seeded experiences cover Miami's actual day-trip range: Everglades
// National Park (the out-of-city nature anchor), plus three real
// neighborhood/cultural sightseeing picks moved here from the Venue Map
// spoke on 30 Nov 2026 per founder direction — Wynwood Walls, South Beach &
// Ocean Drive Art Deco, and Little Havana Beyond Calle Ocho. Venue Map is
// being rebuilt separately as a genuine circuit facility guide; these three
// experiences belong with "what to do away from the circuit," not a
// facility map.
//
// GetYourGuide affiliate links added 1 Dec 2026 (founder-supplied, never
// constructed by Claude, per feedback_affiliate_link_generation): one real
// tour linked on each of the 4 named experiences' own bookingLinks field
// (scripts/add-miami-gp-daytrips-gyg-links.mjs), plus a 5th, general Miami
// sightseeing boat tour that isn't tied to any specific experience — it's
// wired directly into this spoke's own copy instead, per founder direction.
export default async function DayTripsSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;

  const everglades = linkedExperiences.find((e) => e.slug.includes("miami-gp-everglades-"));
  const wynwood = linkedExperiences.find((e) => e.slug.includes("miami-gp-wynwood-walls-"));
  const oceanDrive = linkedExperiences.find((e) => e.slug.includes("miami-gp-ocean-drive-art-deco-"));
  const littleHavana = linkedExperiences.find((e) => e.slug.includes("miami-gp-little-havana-beyond-calle-ocho-"));

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      eventName="Miami Grand Prix"
      status="teaser"
      h1="An hour into the Everglades, or three neighborhoods that show you Miami's real range"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      ctaCopy="Every site above is real and free. The pack adds the actual day-by-day sequencing we'd run across race weekend — which day to give to the Everglades, how to fit the three neighborhoods in without cutting into session time, and the one combination that genuinely doesn't fit in a single day."
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Miami Gardens, where the circuit sits, is a suburb of Miami itself — the real city, and a genuinely
        different Florida an hour further out, both reward a free day during race week more than at almost any
        other F1 host city on the calendar. Four real options cover very different ground: the Everglades for
        nature with nothing to do with the circuit at all, and three neighborhoods — Wynwood, South Beach, and
        Little Havana — that each show a completely different side of Miami&apos;s identity.
      </p>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">The Everglades — an hour out, a different Florida entirely</p>
      {everglades && (
        <div className="mb-3">
          <SpokeExperienceCard eventSlug={eventSlug} experience={everglades} isPro={isPro} />
        </div>
      )}
      <BookTourLink
        url="https://www.getyourguide.com/miami-l176/everglades-national-park-airboat-tour-and-wildlife-show-t172401/?partner_id=HCNITTS&utm_medium=online_publisher"
        label="Book the Everglades airboat tour"
      />

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3 mt-8">Three neighborhoods, three different Miamis</p>
      <div className="grid sm:grid-cols-2 gap-4 mb-3">
        {wynwood && <SpokeExperienceCard eventSlug={eventSlug} experience={wynwood} isPro={isPro} />}
        {oceanDrive && <SpokeExperienceCard eventSlug={eventSlug} experience={oceanDrive} isPro={isPro} />}
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <BookTourLink
          url="https://www.getyourguide.com/miami-l176/wynwood-walls-food-street-art-walking-tour-t438760/?partner_id=HCNITTS&utm_medium=online_publisher"
          label="Book the Wynwood Walls tour"
        />
        <BookTourLink
          url="https://www.getyourguide.com/miami-l176/miami-south-beach-private-50-minute-private-flight-tour-t446136/?partner_id=HCNITTS&utm_medium=online_publisher"
          label="Book the South Beach flight tour"
        />
      </div>

      {littleHavana && (
        <div className="mb-3">
          <SpokeExperienceCard eventSlug={eventSlug} experience={littleHavana} isPro={isPro} />
        </div>
      )}
      <BookTourLink
        url="https://www.getyourguide.com/miami-l176/miami-city-highlights-unique-stops-cultural-history-t656374/?partner_id=HCNITTS&utm_medium=online_publisher"
        label="Book the Little Havana city tour"
      />
      <div className="mb-4" />

      <div className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-5 mb-8 mt-4">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">The honest logistics</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          The Everglades is the longer commitment — genuinely worth a full day away from the circuit, with real
          drive time each way and a $100 nonresident park fee (effective 1 January 2026) that catches a lot of
          international visitors off guard. Wynwood, South Beach, and Little Havana are each a genuine half-day on
          their own, and close enough together (and to the circuit) that a free afternoon or evening between
          sessions is enough for any one of them.
        </p>
      </div>

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-sm font-bold text-white mb-1.5">See Miami from the water</p>
        <p className="text-sm text-[#A3A3A3] leading-6 mb-3">
          A sightseeing boat tour is a genuine fifth option if a couple of hours on the water beats another
          afternoon on foot — Biscayne Bay views of the skyline, Star Island, and Millionaire&apos;s Row that none
          of the four land-based picks above give you.
        </p>
        <BookTourLink
          url="https://www.getyourguide.com/miami-l176/miami-sightseeing-boat-tour-t482528/?partner_id=HCNITTS&utm_medium=online_publisher"
          label="Book the boat tour"
        />
      </div>

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">How we&apos;d actually sequence it</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            Use Friday&apos;s lighter track schedule (two practice sessions, no qualifying) for a half-day in
            Little Havana or Wynwood rather than saving all your city time for after the race — Sunday evening
            after the chequered flag is genuinely the worst time to try to fit in a neighborhood visit, between
            exit traffic and general exhaustion. Ocean Drive is the one worth doing before 10am specifically — the
            Art Deco Historic District photographs best in soft early light, and the street is genuinely calmer
            than its nighttime version, so it pairs well with an early arrival morning before Thursday&apos;s
            track action starts. If you&apos;re staying an extra day beyond the race itself, that&apos;s the day
            to give to the Everglades — it deserves a real half-day of its own, not a rushed morning squeezed
            between circuit sessions.
          </p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            The one combination that genuinely doesn&apos;t fit: don&apos;t pair a full Everglades day with a
            same-day circuit session — the round trip alone, plus an airboat tour, consumes most of a day&apos;s
            worth of time, and arriving back for an afternoon session already tired isn&apos;t a trade most fans
            would actually choose once they see the real travel time involved. Treat Little Havana as its own
            half-day rather than a quick stop, too — a real cafecito at Versailles, the Tower Theater, and Cuban
            Memorial Boulevard together are worth more time than most race-week itineraries give them.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}

function BookTourLink({ url, label }: { url: string; label: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className="text-xs text-[#AAFF00] hover:text-[#BBFF33] underline"
    >
      {label} -&gt;
    </a>
  );
}
