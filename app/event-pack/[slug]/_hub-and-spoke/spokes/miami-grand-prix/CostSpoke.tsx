import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import { formatMoneyRange } from "@/app/planner/_lib/mockEvents";
import SpokeShell from "../../_components/SpokeShell";

const SPOKE_ID = "cost";
const TRIP_NIGHTS = 3;

// No planner_hotel_tier_cost / planner_destination_bands / planner_flight_cost
// rows exist yet for Miami (destination d4ec0c4f-4c48-445c-be38-909a87b845e6)
// as of this build, 17 Oct 2026 — this spoke renders the honest "not live
// yet" placeholder per skill §2d rather than inventing figures. Ticket tier
// data IS real and seeded (circuit_seating_profile / planner_ticket_tier_cost,
// 28 Sep 2026), so that half of the spoke is real.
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

  const profiles = [
    { label: "Budget", hotel: budgetHotel, ticket: tier1, note: "A budget stay, General Admission Campus Pass", ticketNote: "Campus Pass (GA), 3-day" },
    { label: "Moderate", hotel: moderateHotel, ticket: tier2, note: "A mid-range Miami hotel, a Beach or Marina grandstand seat", ticketNote: "Marina/Beach Grandstand or Grandstand Pass, 3-day" },
    { label: "Splurge", hotel: splurgeHotel, ticket: tier3, note: "A nicer hotel base, a fixed North Campus grandstand seat", ticketNote: "Start/Finish, Turn 1 North, or Turn 18 Grandstand" },
    { label: "Luxury", hotel: luxuryHotel, ticket: tier4, note: "A genuine luxury Miami base, premium hospitality", ticketNote: "Paddock Club or equivalent hospitality tier, 3-day" },
  ].filter((p) => p.hotel);

  const flightRange = flights.length
    ? {
        low: Math.min(...flights.map((f) => Number(f.costLow))),
        high: Math.max(...flights.map((f) => Number(f.costHigh))),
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
      eventName="Miami Grand Prix"
      status="teaser"
      h1="What a real Miami GP weekend costs, by budget"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      ctaCopy="What's real and sourced is free above. The pack adds our direct verdict on which grandstand and which Miami neighborhood we'd actually pick for a first Miami GP weekend, plus the booking-window detail that matters most this year — several stands and the top hospitality tiers have a track record of selling out months ahead."
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Miami runs a genuinely wide ticket range — a General Admission Campus Pass starting around US$650 for the
        full weekend, up to premium hospitality tiers running into the tens of thousands. Most visitors base
        themselves in South Beach, Brickell, or Key Biscayne rather than right next to the circuit itself in Miami
        Gardens, so a real cost estimate has to account for a real commute, not just a hotel bill.
      </p>

      {moderateTotal ? (
        <div className="mb-8">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Typical {TRIP_NIGHTS}-night trip</p>
          <p className="text-3xl sm:text-4xl font-black text-white">
            {formatMoneyRange(moderateTotal.low, moderateTotal.high)}
          </p>
          <p className="text-xs text-[#6A6A6A] mt-1">
            A mid-range Miami hotel, food, local transport, and a mid-tier grandstand 3-day ticket, for {TRIP_NIGHTS} nights.{" "}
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
            We haven&apos;t finished sourcing verified hotel, local travel, and flight cost data for Miami yet. Real
            ticket pricing for this event is already seeded and shown below — this section will show a full
            trip-cost breakdown once the remaining research is complete.
          </p>
        </div>
      )}

      {tier1 || tier2 || tier3 || tier4 ? (
        <>
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Real 2027 ticket prices</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {[
              { t: tier1, title: "Campus Pass (GA)" },
              { t: tier2, title: "Marina/Beach Grandstand, Grandstand Pass" },
              { t: tier3, title: "Start/Finish, Turn 1 North, Turn 18 Grandstand" },
              { t: tier4, title: "Premium Hospitality Tier" },
            ]
              .filter((x) => x.t)
              .map((x) => (
                <div key={x.title} className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4">
                  <p className="text-xs font-black tracking-widest uppercase text-white mb-1">{x.title}</p>
                  <p className="text-lg font-black text-[#AAFF00]">
                    {Math.round(Number(x.t!.costLow)) === Math.round(Number(x.t!.costHigh))
                      ? `US$${Math.round(Number(x.t!.costLow)).toLocaleString("en-US")}`
                      : formatMoneyRange(Math.round(Number(x.t!.costLow)), Math.round(Number(x.t!.costHigh)))}
                  </p>
                  <p className="text-xs text-[#6A6A6A] mt-1">3-day</p>
                </div>
              ))}
          </div>
        </>
      ) : null}

      <div id="flights" className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-5 scroll-mt-20">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What about flights?</p>
        {flightRange ? (
          <p className="text-sm text-white font-bold mb-2">
            Roughly {formatMoneyRange(flightRange.low, flightRange.high)} round-trip, economy.
          </p>
        ) : (
          <p className="text-sm text-[#A3A3A3] leading-6 mb-2">
            Flight cost ranges for this destination haven&apos;t been sourced yet.
          </p>
        )}
        <p className="text-sm text-[#A3A3A3] leading-6 mb-4">
          Miami International Airport (MIA) is the main gateway, roughly 17 miles / 20-35 minutes from the circuit on
          a normal day — budget significantly more during race-weekend traffic. Tell the Planner where you&apos;re
          starting from for a real number on your actual route.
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
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Which grandstand we&apos;d pick</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            For a genuine first Miami GP weekend, Turn 18 Grandstand is the strongest all-round pick — close,
            technical racing at one of the circuit&apos;s most reliable overtaking zones, at a real step down in
            price from the North Campus ceremony seats. If General Admission is more your budget, Campus Pass gives
            you a genuinely strong flat-out straight (Turns 8-11) plus real freedom to roam between zones — the full
            grandstand-by-grandstand comparison lives in the{" "}
            <a href={`/event-pack/${eventSlug}/tickets`} className="text-[#AAFF00] hover:text-[#BBFF33] underline">
              Ticket Guide
            </a>
            .
          </p>

          <div className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-4 mb-8">
            <p className="text-sm font-bold text-white mb-1.5">Buy official, book early — Miami sells out fast</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Buy via f1miamigp.com/tickets, the event&apos;s own official ticketing site, first. Demand here is
              genuinely high given Miami race week&apos;s profile — grandstands and especially the top hospitality
              tiers have sold out months ahead in past seasons.
            </p>
            <a
              href="https://f1miamigp.com/tickets"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-xs text-[#AAFF00] hover:text-[#BBFF33] underline"
            >
              f1miamigp.com — official tickets →
            </a>
          </div>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Where we&apos;d spend the hotel budget</p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            South Beach is the default base for race week&apos;s energy — Fan Fest, the dining scene, the nightlife
            — but it&apos;s genuinely 30-45 minutes from the circuit. Brickell gives you a calmer, similarly-distant
            alternative with Miami&apos;s real skyline. See the{" "}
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
