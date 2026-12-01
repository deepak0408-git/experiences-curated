import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "luxury";

// Premium Hospitality Tier experience lives here as the top hospitality
// product. Race-Week Concerts & Afterparties lives here too — nightlife/
// spend decisions genuinely tied to a luxury-minded trip, per founder
// discussion 17 Oct 2026. Per skill §2i, this spoke covers the whole trip
// (hospitality tiers, premium transit, off-circuit venues, a new hotel
// fact) before leading into the top hospitality product.
export default async function LuxurySpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;

  const hospitality = linkedExperiences.find((e) => e.slug.includes("miami-gp-hospitality-tier-"));
  const concerts = linkedExperiences.find((e) => e.slug.includes("miami-gp-concerts-afterparties-"));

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
      h1="A yacht club, a chauffeur, a rooftop view of the bay — luxury here is a stack of decisions, not one ticket"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      ctaCopy="The transit example and off-circuit venues are free above. The pack adds the full breakdown of all five hospitality products — what each one actually includes and real pricing for each — plus our direct verdict on which is actually worth the money versus which trades on name recognition alone, and the exact booking-window detail that matters most this year: Paddock Club's 2027 expansion still sells out its best tiers months ahead."
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-4">
        A genuinely luxury Miami GP weekend is a stack of separate decisions, not one purchase — which hospitality
        tier, how you move around a city where race-week traffic is real, where you go when the sessions end for
        the day. We cover all of it below before getting to the single biggest decision: the top hospitality
        product itself.
      </p>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Five hospitality tiers, not one</p>
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Miami runs five distinct hospitality products — a five-level yacht-club structure in the Marina, a
        podium-adjacent club inside the stadium, a canopy-covered racing box at Turn 18, an open-air beach-club day
        pass, and Paddock Club itself, expanded for 2027 to over 9,000 guests. Real pricing ranges from a genuinely
        accessible entry point up to Paddock Club&apos;s premium internal venues. The full breakdown of what each
        one actually includes, and our direct verdict on which is worth it, is in the pack.
      </p>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Premium transit</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-sm text-[#A3A3A3] leading-6 mb-3">
          Several Miami-based chauffeur services run dedicated Grand Prix week packages — SAL Limo Service, for
          instance, has run white-glove airport pickups (Miami International and Fort Lauderdale-Hollywood) and
          direct hotel-to-circuit transfers for race week in past years. General private chauffeur rates in Miami
          run roughly $150-300+ per trip outside event surcharges; expect a real premium during race week itself.
          This is one illustrative example, not a guaranteed rate — request a current quote and confirm event-week
          surcharges directly.
        </p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          Cross-reference the Getting There guide for the general-fan route (Brightline + shuttle) — a private
          transfer is the premium alternative to that, not a replacement for understanding the circuit&apos;s
          actual road-closure pattern.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Where a luxury-minded fan goes off-circuit</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-sm text-[#A3A3A3] leading-6 mb-3">
          Watr at the 1 Rooftop, 18 stories above South Beach, gives a genuine 360-degree panorama of the Atlantic
          and the Miami Beach skyline — a real, confirmed-popular sunset spot rather than a generic "nightlife"
          suggestion, and it runs busy enough on weekends that reservations matter.
        </p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          Sugar, atop EAST Miami in Brickell (already covered in the Hotels guide as a hotel pick), doubles as one
          of the city&apos;s highest rooftop bars, with a genuine view across Biscayne Bay and downtown — worth a
          visit even if you&apos;re not staying at the hotel itself.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">One new luxury-hotel fact</p>
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Four Seasons Hotel Miami (already covered in the Hotels guide) splits its higher room categories by view
        rather than by floor — corner suites face the city for wraparound skyline views, while bay-view rooms look
        out over Biscayne Bay instead. Specify which you want when booking; the two are genuinely different
        experiences of the same hotel, and third-party booking sites aren&apos;t always consistent about which
        category you&apos;re actually getting.
      </p>

      {concerts && (
        <div className="mb-8">
          <SpokeExperienceCard eventSlug={eventSlug} experience={concerts} isPro={isPro} />
        </div>
      )}

      {isUnlocked && (
        <div className="mt-2 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">The single biggest luxury decision</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
            Once the transit, the views, and the hotel choice are sorted, the top hospitality product itself is the
            real spend decision — and at Miami, it&apos;s genuinely five different products, not one tier with five
            price points. The real breakdown of what each one includes is below.
          </p>

          {hospitality && (
            <div className="mb-8">
              <SpokeExperienceCard eventSlug={eventSlug} experience={hospitality} isPro={isPro} />
            </div>
          )}

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Which tier we&apos;d actually pick</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            For a genuine first luxury Miami weekend, Turn 18 Club is the strongest all-round pick among the four
            sub-$10k products — a real racing view (Turns 17-19, one of the circuit&apos;s most reliable overtaking
            zones) wrapped in climate-controlled comfort, rather than trading sightline for social atmosphere the
            way Hard Rock Beach Club Deck does. If budget genuinely isn&apos;t a constraint and the full Paddock
            Club experience — pit lane walks, track tours, the widest F&B range at the circuit — is the goal, MIA
            Club and Private Suites are the two internal venues worth asking for specifically; Casa Tua Trackside
            Club and The Rooftop Club trade some of that individual seating for a more communal atmosphere.
          </p>
          <div className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-4">
            <p className="text-sm font-bold text-white mb-1.5">Book early — Paddock Club sells out its best tiers months ahead</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Miami&apos;s 2027 Paddock Club expansion to over 9,000 guests doesn&apos;t mean every internal venue
              stays available right up to race week — the smaller, more exclusive tiers (Private Suites especially)
              have historically sold through earlier than the larger communal spaces. Start the booking process via
              f1miamigp.com/general/2027-paddock as soon as your budget is set.
            </p>
          </div>
        </div>
      )}
    </SpokeShell>
  );
}
