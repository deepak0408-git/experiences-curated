import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "luxury";

// Rebuilt from scratch 3 Dec 2026 — the previous content was entirely stale
// Malaysia (Sepang Corporate Suites, LimoTaxi, SkyBar Traders Hotel,
// fabricated-looking contact numbers). Real content pulled directly from
// the seeded "F1 Hospitality at Sakhir" experience's own body and
// practicalInfo — real seeded 2027 tier4 pricing (US$3,519-7,920),
// real F1 Experiences/BIC sourcing, no invented phone numbers.
// F1 Hospitality's SpokeExperienceCard moved here from Tickets on 4 Dec
// 2026 (founder instruction) — this is now its one real home, matching
// EXPERIENCE_TO_SPOKE_BY_EVENT. Tickets keeps only a prose link here, no
// duplicate card.
//
// 8 Dec 2026: added "Premium transit" and "Where a luxury-minded fan goes
// off-circuit" sections (matching Miami GP's sibling spoke, which this
// spoke was missing entirely) plus a new luxury-hotel fact, all
// WebSearch-sourced — Blacklane (confirmed Sakhir circuit route listed
// directly), Blue Moon Lounge by Wolfgang Puck at Four Seasons Bahrain
// Bay (50th floor), and Ritz-Carlton Bahrain's 19 seafront villas with
// private infinity pools. Also rewrote the gated section to add real
// curated judgment beyond a tier restatement — what we'd actually tell a
// genuine first-time luxury buyer to skip, not just which tier to pick.
export default async function LuxurySpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;
  const hospitality = linkedExperiences.find((e) => e.slug.includes("f1-hospitality-sakhir-paddock-champions-club-"));

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      eventName="Bahrain Grand Prix"
      status="teaser"
      h1="Paddock Club's pit-lane proximity, or Champions Club's grandstand seat with the extras — which luxury tier?"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      ctaCopy="Transit, off-circuit venues, and both hospitality tiers are free above. The pack adds our direct verdict on which tier actually fits your trip, what we'd skip spending on even at this budget level, the real booking-timing detail that matters most for the season-opening Sprint weekend — both tiers have sold out in recent Bahrain seasons — plus this same level of tactical detail across all 12 guides."
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Bahrain International Circuit runs two genuinely different hospitality products above a standard race
        ticket. F1 Paddock Club sits directly above the pit lane — the closest hospitality seat in the sport gets
        to the actual mechanics of a race weekend. Champions Club, sold through F1 Experiences, sits on the
        opposite side of the circuit entirely, stacked beneath the Beyon Grandstand on the back straight.
      </p>

      <div className="mb-8">{hospitality && <SpokeExperienceCard eventSlug={eventSlug} experience={hospitality} isPro={isPro} />}</div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
        <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4">
          <p className="text-sm font-bold text-white mb-1">F1 Paddock Club</p>
          <p className="text-sm text-[#A3A3A3] leading-6">
            Scheduled pit lane walkabouts, a glass-fronted suite looking straight down onto the garages, and a
            Main Straight grandstand seat included with every pass — gourmet dining, open bar, and driver or
            ambassador appearances that vary by package.
          </p>
        </div>
        <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4">
          <p className="text-sm font-bold text-white mb-1">Champions Club</p>
          <p className="text-sm text-[#A3A3A3] leading-6">
            Beneath the Beyon Grandstand, spanning Turns 7 through 11 with big screens covering the rest of the
            lap — all-inclusive food and drink, an F1 personality or driver Q&amp;A, a guided paddock tour, and a
            grid walk with a trophy photo.
          </p>
        </div>
      </div>

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Real pricing</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          Real seeded 2027 pricing puts the combined Champions Club / Paddock Club tier at roughly
          US$3,519-7,920 per person for the weekend — a wide range because the two products, and the specific
          suite or team-branded option within Paddock Club itself, land at genuinely different price points, not
          one flat hospitality rate. F1 Experiences lists multiple named Paddock Club suite options — team-branded
          suites, a 3-day Club Suite, a Legend Club Suite — each priced individually.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Premium transit</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-sm text-[#A3A3A3] leading-6">
          Blacklane, the international chauffeur service, specifically lists a Bahrain International Circuit route
          out of Sakhir among its Bahrain transfers — distance-based, all-inclusive pricing with no race-week surge
          rate added, unlike a street taxi. It's the one chauffeur option confirmed to serve the circuit directly
          by name rather than just "Manama transfers" generically. Request a current quote and confirm race-week
          availability directly rather than assuming standard rates hold during the Sprint weekend. Cross-reference
          the Getting There guide for the general-fan route (the free BIC shuttle, or Uber/Careem) — a private
          chauffeur is the premium alternative to that, not a replacement for understanding the circuit's own
          access patterns.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Where a luxury-minded fan goes off-circuit</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-sm text-[#A3A3A3] leading-6 mb-3">
          Blue Moon Lounge by Wolfgang Puck, on the 50th floor of the Four Seasons Bahrain Bay (already covered in
          the Hotels guide as a Manama base), gives a genuine panoramic view over the whole city and the bay — a
          real, name-chef lounge rather than a generic "rooftop bar" suggestion, and the kind of view a grandstand
          seat never gives you.
        </p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          For something with real exclusivity rather than just height, the Ritz-Carlton Bahrain&apos;s Royal Beach
          Club (also covered in Hotels) runs its own private beach, lagoon, and marina setup, reserved for members
          and hotel guests on weekends and public holidays — worth building a free afternoon around if your trip
          includes one.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">One new luxury-hotel fact</p>
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        The Ritz-Carlton Bahrain (already covered in the Hotels guide) has 19 seafront villas as its top room
        category — each with its own private infinity pool and 24-hour butler service, a genuinely different tier
        of stay from even its own standard rooms, not just a bigger room with a better view. Ask specifically for
        a villa rather than a suite if that level of privacy is what you&apos;re actually after; the two are easy
        to conflate on a third-party booking site.
      </p>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Pairing it with a stay</p>
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        For a trip built entirely around luxury, pair either hospitality tier with the Zallaq circuit resorts
        rather than a city base — no commute at all between a full hospitality day and a genuine five-star room.
        See the{" "}
        <a href={`/event-pack/${eventSlug}/hotels`} className="text-[#AAFF00] hover:text-[#BBFF33] underline">
          Where to Stay guide
        </a>{" "}
        for the full breakdown.
      </p>

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Which tier we&apos;d pick</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            A grandstand sells one seat and one view. These two products sell a different kind of weekend entirely
            — if the mechanics and the paddock genuinely interest you more than the racing itself, Paddock Club is
            the right call. If you want the racing with a proper seat and the hospitality wrapped around it,
            Champions Club is the better fit — you&apos;re not trading the race for the food and access.
          </p>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What we&apos;d actually skip</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            Don&apos;t book a private chauffeur for every day of the weekend on the assumption that it saves real
            time — Bahrain&apos;s free BIC shuttle and Uber/Careem both run the Manama-to-circuit route reliably
            outside the worst race-day congestion, and a chauffeur mainly buys comfort and a fixed price, not a
            meaningfully faster trip; save it for race-day arrival and departure specifically, when traffic is
            real, rather than Thursday's quiet transfer. And don&apos;t assume Paddock Club&apos;s pit lane
            walkabout and Champions Club&apos;s grid walk are the same perk with two names — they're genuinely
            different access (the working pit lane itself versus the grid before the race), so confirm which one
            your specific package includes rather than assuming either tier gives you both.
          </p>

          {hospitality?.practicalInfo?.howToBook && (
            <>
              <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Booking timing</p>
              <p className="text-sm text-[#A3A3A3] leading-7 mb-6">{hospitality.practicalInfo.howToBook}</p>
            </>
          )}
          {hospitality?.practicalInfo?.website && (
            <a
              href={hospitality.practicalInfo.website.split(",")[0].trim()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 rounded-sm bg-[#AAFF00] text-black text-xs font-black hover:bg-[#BBFF33] transition-colors"
            >
              F1 Experiences — Bahrain hospitality →
            </a>
          )}
        </div>
      )}
    </SpokeShell>
  );
}
