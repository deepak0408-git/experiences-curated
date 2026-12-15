import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import { formatMoneyRange } from "@/app/planner/_lib/mockEvents";
import SpokeShell from "../../_components/SpokeShell";

const SPOKE_ID = "cost";
const TRIP_NIGHTS = 3;

// Built 13 Dec 2026, updated 15 Dec 2026 once hotels + destination bands
// were seeded. Real ticket-tier data (planner_ticket_tier_cost, 4 tiers,
// seeded 9 Dec 2026 — GA $145, Central Grandstand $279, Main Grandstand
// A/B $577-807, Premium Hospitality/Paddock Club $3,141-10,579). Hotels
// (planner_hotel_tier_cost, 4 tiers, price-rank-bucketed per-night rates —
// Booking.com's own star field is broken for this market, see
// scripts/seed-saudi-gp-hotels.mjs) and destination bands (planner_
// destination_bands — local travel $18-22/day, food $36-44/day, sourced
// from Numbeo's real Jeddah city page, not Budget Your Trip, which has no
// Saudi city coverage at all and whose country-level blend didn't survive
// a sanity check against real Jeddah prices) seeded 15 Dec 2026. Only
// planner_flight_cost remains unseeded for this destination as of this
// build — the "What about flights?" section still ships as an honest
// "not sourced yet" fallback, matching Miami GP/Bahrain GP's CostSpoke
// pattern at the same build stage.
export default async function CostSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences, hotels, tickets, destinationBand, flights, costDataVerifiedAt } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;

  const budgetHotel = hotels.find((h) => h.tier === "budget");
  const moderateHotel = hotels.find((h) => h.tier === "moderate");
  const splurgeHotel = hotels.find((h) => h.tier === "splurge");
  const luxuryHotel = hotels.find((h) => h.tier === "luxury");

  const tier1 = tickets.find((t) => t.tier === "tier1");
  const tier2 = tickets.find((t) => t.tier === "tier2");
  const tier3 = tickets.find((t) => t.tier === "tier3");
  const tier4 = tickets.find((t) => t.tier === "tier4");

  const stayTotal = (hotel: typeof moderateHotel) => {
    if (!hotel) return null;
    const low = Number(hotel.costLow) * TRIP_NIGHTS + (destinationBand ? (Number(destinationBand.localTravelLow) + Number(destinationBand.foodPerDayLow)) * TRIP_NIGHTS : 0);
    const high = Number(hotel.costHigh) * TRIP_NIGHTS + (destinationBand ? (Number(destinationBand.localTravelHigh) + Number(destinationBand.foodPerDayHigh)) * TRIP_NIGHTS : 0);
    return { low: Math.round(low), high: Math.round(high) };
  };

  const tripTotal = (hotel: typeof moderateHotel, ticket: typeof tier1) => {
    const stay = stayTotal(hotel);
    if (!stay || !ticket) return null;
    return {
      low: stay.low + Math.round(Number(ticket.costLow)),
      high: stay.high + Math.round(Number(ticket.costHigh)),
    };
  };

  const moderateTotal = tripTotal(moderateHotel, tier2);

  // Representative hotel per tier, founder-approved 15 Dec 2026, from the
  // real Booking.com Jeddah Corniche/Jeddah city sample, bucketed by price
  // rank (see scripts/seed-saudi-gp-hotels.mjs for the full methodology
  // note and why Booking's own star field couldn't be used for this market).
  const profiles = [
    { label: "Budget", hotel: budgetHotel, ticket: tier1, note: "A budget stay like idles Serviced Apartments", ticketNote: "General Admission" },
    { label: "Moderate", hotel: moderateHotel, ticket: tier2, note: "A mid-range stay like Ewaa Express Hotel - Al Hamra", ticketNote: "Central Grandstand" },
    { label: "Splurge", hotel: splurgeHotel, ticket: tier3, note: "A nicer Corniche stay like Swissotel Jeddah Al Hamra", ticketNote: "Main Grandstand A or B" },
    { label: "Luxury", hotel: luxuryHotel, ticket: tier4, note: "A genuine luxury stay like InterContinental Jeddah by IHG", ticketNote: "Premium Hospitality or Paddock Club" },
  ].filter((p) => p.hotel);

  // Europe is the real dominant long-haul fan-travel base for this event,
  // same single-region convention as Bahrain GP/Mexico City GP's CostSpoke —
  // no same-city exclusion needed since Jeddah isn't one of the 49 seeded
  // origin markets.
  //
  // Jeddah-only fix, 15 Dec 2026: using min-of-all-lows/max-of-all-highs
  // across the 14 European origin markets (the convention every sibling
  // pack still uses) produced a misleading $450-$1,616 range — Rome's own
  // cheapest fare paired with Dublin's own priciest fare, two different
  // routes, not one route's real spread. Dublin is a genuine structural
  // outlier on both ends (weak direct Jeddah connectivity), sitting well
  // above every other market's low AND high. Switched to median-of-lows/
  // median-of-highs so the headline reflects what most European cities
  // actually see, not the single widest-and-narrowest outlier route.
  // Founder-approved 15 Dec 2026 — not applied to other event packs yet.
  const median = (nums: number[]) => {
    const sorted = [...nums].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  };
  const euFlights = flights.filter((f) => f.region === "Europe");
  const flightRange = euFlights.length
    ? {
        low: Math.round(median(euFlights.map((f) => Number(f.costLow)))),
        high: Math.round(median(euFlights.map((f) => Number(f.costHigh)))),
      }
    : null;

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      eventName="Saudi Arabian Grand Prix"
      status="teaser"
      h1="What a real Saudi Arabian GP weekend costs, by budget"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      ctaCopy="What's real and sourced is free above. The pack adds our direct verdict on which grandstand we'd actually pick for a first Saudi Arabian GP, plus the practical detail that matters most for a night race in a genuinely new market for most international visitors."
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Jeddah runs a genuinely wide ticket range — General Admission from US$145, up to a Premium Hospitality or
        Paddock Club tier running past US$10,000. Most visitors base themselves in Jeddah itself, with a real choice
        between the walk-to-the-track Corniche-side luxury cluster and more affordable options a short ride-hail
        away — a real trade-off, not just a price difference.
      </p>

      {moderateTotal ? (
        <div className="mb-8">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Typical {TRIP_NIGHTS}-night trip</p>
          <p className="text-3xl sm:text-4xl font-black text-white">
            {formatMoneyRange(moderateTotal.low, moderateTotal.high)}
          </p>
          <p className="text-xs text-[#6A6A6A] mt-1">
            A mid-range Jeddah hotel, food, local transport, and a mid-tier grandstand ticket, for {TRIP_NIGHTS} nights.{" "}
            <span className="text-[#AAFF00]">Excludes flights</span>,{" "}
            <a href="#flights" className="text-[#AAFF00] hover:text-[#BBFF33] underline">
              see why ↓
            </a>
          </p>
          {costDataVerifiedAt && (
            <p className="text-xs text-[#6A6A6A] mt-1">
              Prices verified {costDataVerifiedAt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} — not real-time
            </p>
          )}
        </div>
      ) : (
        <div className="mb-8 rounded-sm border border-[#2A2A2A] bg-[#141414] p-5">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Real hotel/flight pricing not live yet</p>
          <p className="text-sm text-[#A3A3A3] leading-6">
            We haven&apos;t finished sourcing verified hotel, local travel, and flight cost data for Jeddah yet. Real
            ticket pricing for this event is already seeded and shown below — this section will show a full
            trip-cost breakdown once the remaining research is complete.
          </p>
        </div>
      )}

      {profiles.length > 0 && (
        <>
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Four ways to do this trip</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {profiles.map((p) => {
              const total = tripTotal(p.hotel, p.ticket);
              return (
                <div key={p.label} className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4">
                  <p className="text-xs font-black tracking-widest uppercase text-white mb-1">{p.label}</p>
                  <p className="text-lg font-black text-[#AAFF00]">
                    {total ? formatMoneyRange(total.low, total.high) : "—"}
                  </p>
                  <ul className="mt-1 space-y-0.5">
                    <li className="text-xs text-[#6A6A6A] pl-3 -indent-3">• {p.note}</li>
                    <li className="text-xs text-[#6A6A6A] pl-3 -indent-3">• Ticket: {p.ticketNote}</li>
                  </ul>
                </div>
              );
            })}
          </div>
        </>
      )}

      {(tier2 || moderateHotel || destinationBand) && (
        <>
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-1">Where the money goes</p>
          <p className="text-xs text-[#6A6A6A] mb-3">For the Moderate trip above — Jeddah hotel, mid-tier grandstand ticket.</p>
          <div className="flex flex-col gap-2 mb-8">
            {tier2 && (
              <CategoryRow label="Ticket (grandstand)" low={Math.round(Number(tier2.costLow))} high={Math.round(Number(tier2.costHigh))} unit="3-day" />
            )}
            {moderateHotel && (
              <CategoryRow label="Hotel" low={Number(moderateHotel.costLow) * TRIP_NIGHTS} high={Number(moderateHotel.costHigh) * TRIP_NIGHTS} unit={`for ${TRIP_NIGHTS} nights`} />
            )}
            {destinationBand && (
              <>
                <CategoryRow label="Local travel" low={Number(destinationBand.localTravelLow) * TRIP_NIGHTS} high={Number(destinationBand.localTravelHigh) * TRIP_NIGHTS} unit={`for ${TRIP_NIGHTS} days`} />
                <CategoryRow label="Food" low={Number(destinationBand.foodPerDayLow) * TRIP_NIGHTS} high={Number(destinationBand.foodPerDayHigh) * TRIP_NIGHTS} unit={`for ${TRIP_NIGHTS} days`} />
              </>
            )}
          </div>
        </>
      )}

      {destinationBand?.localTravelNote && (
        <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-4">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Getting around, cheaply</p>
          <p className="text-sm text-[#A3A3A3] leading-6">{destinationBand.localTravelNote}</p>
        </div>
      )}
      {destinationBand?.foodNote && (
        <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">A local money-saving trick</p>
          <p className="text-sm text-[#A3A3A3] leading-6">{destinationBand.foodNote}</p>
        </div>
      )}

      <div id="flights" className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-5 scroll-mt-20">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What about flights?</p>
        {flightRange ? (
          <p className="text-sm text-white font-bold mb-2">
            Roughly {formatMoneyRange(flightRange.low, flightRange.high)}{" "}round-trip, economy, from most major European
            cities.
          </p>
        ) : (
          <p className="text-sm text-[#A3A3A3] leading-6 mb-2">
            Flight cost ranges for this destination haven&apos;t been sourced yet.
          </p>
        )}
        <p className="text-sm text-[#A3A3A3] leading-6 mb-4">
          King Abdulaziz International Airport (JED) is the main gateway, roughly 15km / under 30 minutes from the
          circuit outside race-weekend traffic — tell the Planner where you&apos;re starting from for a real number
          on your actual route.
        </p>
        <a
          href={`/price-radar/${eventSlug}`}
          className="inline-flex items-center px-4 py-2 rounded-sm border border-[#AAFF00] text-[#AAFF00] text-xs font-black hover:bg-[#AAFF00] hover:text-black transition-colors"
        >
          Check full trip costs from your city →
        </a>
      </div>

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Which ticket tier we&apos;d pick</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            For a genuine first Saudi Arabian GP, Main Grandstand A is the strongest all-round pick — start, finish,
            and pit lane in one seat, the full ceremony of a season fixture, at the lower end of the two Main
            Grandstand options. Central Grandstand is the sharper value call if racing matters more to you than
            ceremony — a genuine high-speed sequence at under half the price. The full stand-by-stand comparison
            lives in the{" "}
            <a href={`/event-pack/${eventSlug}/tickets`} className="text-[#AAFF00] hover:text-[#BBFF33] underline">
              Ticket Guide
            </a>
            .
          </p>

          <div className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-4 mb-8">
            <p className="text-sm font-bold text-white mb-1.5">Buy official — and confirm current-season gate/session times before you book</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Buy only via the official F1 ticketing site. This is a night race in a market still genuinely new to
              most international fans — book your grandstand early, then confirm current gate-opening and session
              times closer to race week rather than assuming an older edition&apos;s schedule still applies.
            </p>
            <a
              href="https://ticketing.formula1.com/saudi-arabia/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-xs text-[#AAFF00] hover:text-[#BBFF33] underline"
            >
              ticketing.formula1.com — Saudi Arabia →
            </a>
          </div>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Where we&apos;d spend the hotel budget</p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            For a first Saudi Arabian GP, staying a short ride-hail from the circuit — Rosewood Jeddah or Radisson
            Blu Jeddah Corniche — gives you real Red Sea waterfront access without the circuit-side cluster&apos;s
            full premium. Staying literally walkable to the gate (The Jeddah EDITION, Shangri-La Jeddah, Waldorf
            Astoria Jeddah - Qasr Al Sharq) trades that value for zero transfer logistics — see the{" "}
            <a href={`/event-pack/${eventSlug}/hotels`} className="text-[#AAFF00] hover:text-[#BBFF33] underline">
              Where to Stay guide
            </a>{" "}
            for the full breakdown.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}

function CategoryRow({ label, low, high, unit }: { label: string; low: number; high: number; unit: string }) {
  return (
    <div className="flex items-center justify-between rounded-sm border border-[#2A2A2A] bg-[#141414] px-4 py-3">
      <span className="text-sm font-bold text-white">{label}</span>
      <span className="text-sm text-[#A3A3A3] font-mono">
        {formatMoneyRange(low, high)} {unit}
      </span>
    </div>
  );
}
