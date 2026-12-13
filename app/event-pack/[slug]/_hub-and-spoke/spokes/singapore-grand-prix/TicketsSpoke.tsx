import Link from "next/link";
import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus, isSpokeUnlocked } from "../../_lib/getSpokeData";
import { getMiniPackPricing } from "@/lib/packPricing";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "tickets";

// Real factual columns — sourced from singaporegp.sg official grandstand
// pages, all 16 stands, plus oversteer48.com independent section reviews.
// See seed-singapore-gp-*.mjs editorialNote fields for full sourcing.
// This list intentionally does NOT map to plannerTicketTierCost's tier1-4
// (used on the Cost spoke) — that table's eventTierLabel field was seeded
// from a different, unreconciled source (single-day/hospitality product
// names like "Twenty 3", "Torque @ Flyer") that doesn't match these 16
// named stands. Flagged, not silently forced into a fake mapping — see
// feedback_scope_assumptions_and_currency_sweep memory, 2 Aug 2026.
//
// Prices below are the real 2026 figures, kept as a reference point for
// relative ordering and rough scale — 2027 pricing had not been published
// by singaporegp.sg/tickets.formula1.com as of this writing (24 Nov 2026,
// rollover-event-into-next-year skill §4a). priceBand strings say so
// explicitly rather than presenting 2026 numbers as current.
const PRICE_PENDING = "2027 pricing not yet released";
const STANDS = [
  { slug: "singapore-gp-turn1-grandstand", name: "Turn 1", shows: "Start-line braking from 290km/h into Turns 1-3", seating: "Reserved (A2-A9, book A3-A6 for real sightlines)", exposure: "Uncovered", price: 1698, priceBand: `2026: S$1,698 (3-day) — ${PRICE_PENDING}` },
  { slug: "singapore-gp-stamford-grandstand", name: "Stamford", shows: "Turn 7 — bumpy braking zone, real overtaking history", seating: "Reserved (A1-A7)", exposure: "Uncovered", price: 608, priceBand: `2026: S$608 (3-day), cheapest grandstand — ${PRICE_PENDING}` },
  { slug: "singapore-gp-padang-grandstand", name: "Padang", shows: "Turn 9-10 straight — weak racing view, strong concert proximity", seating: "Reserved (A/B sections)", exposure: "Uncovered", price: 738, priceBand: `2026: S$738 (3-day) — ${PRICE_PENDING}` },
  { slug: null, name: "Super Pit", shows: "Race start, lap-one jostling into Turns 1-3", seating: "Reserved", exposure: "Uncovered", price: 2498, priceBand: `2026: S$2,498 (3-day), priciest grandstand — ${PRICE_PENDING}` },
  { slug: null, name: "Pit", shows: "Race start straight — where most overtaking happens off the line", seating: "Reserved", exposure: "Uncovered", price: 1798, priceBand: `2026: S$1,798 (3-day) — ${PRICE_PENDING}` },
  { slug: null, name: "Turn 2", shows: "Unrivalled view of all 20 cars into the first three corners off the line", seating: "Reserved", exposure: "Uncovered", price: 1798, priceBand: `2026: S$1,798 (3-day) — ${PRICE_PENDING}` },
  { slug: null, name: "Pit Exit", shows: "Cars accelerating back onto the circuit after pit stops", seating: "Reserved", exposure: "Uncovered", price: 1698, priceBand: `2026: S$1,698 (3-day) — ${PRICE_PENDING}` },
  { slug: null, name: "Raffles", shows: "Turn 5 area, near the Padang and Esplanade", seating: "Reserved", exposure: "Uncovered", price: 1208, priceBand: `2026: S$1,208 (3-day) — ${PRICE_PENDING}` },
  { slug: null, name: "Bay", shows: "Turns 18-19 — one of the biggest stands on the F1 calendar (27,000 seats), cars diving through tight, wall-lined corners before the final straight", seating: "Reserved", exposure: "Uncovered", price: Infinity, priceBand: "Not separately listed on singaporegp.sg in 2026 — may be sold under a different name (Marina Bay/Bayfront); confirm before booking" },
  { slug: null, name: "Marina Bay", shows: "Turns 18-19 from a different angle, Singapore Flyer lit up behind the track", seating: "Reserved", exposure: "Uncovered", price: 1798, priceBand: `2026: S$1,798 (3-day) — ${PRICE_PENDING}` },
  { slug: null, name: "Bayfront", shows: "Turns 16-18 — braking out of a high-speed straight, run past the Flyer", seating: "Reserved", exposure: "Uncovered", price: 1428, priceBand: `2026: S$1,428 (3-day) — ${PRICE_PENDING}` },
  { slug: null, name: "Promenade", shows: "Turns 16-18 — braking out of a high-speed straight, run past the Flyer", seating: "Reserved", exposure: "Uncovered", price: 1428, priceBand: `2026: S$1,428 (3-day) — ${PRICE_PENDING}` },
  { slug: null, name: "Skyline", shows: "Turns 17-18, right before pit entry — where drivers are most likely to make a mistake under pressure", seating: "Reserved", exposure: "Uncovered", price: 1568, priceBand: `2026: S$1,568 (3-day) — ${PRICE_PENDING}` },
  { slug: null, name: "Republic", shows: "Turn 5's kink into the first DRS zone — includes a free Singapore Flyer ride", seating: "Reserved", exposure: "Uncovered", price: 988, priceBand: `2026: S$988 (3-day) — ${PRICE_PENDING}` },
  { slug: null, name: "Connaught", shows: "Turn 14 — a tight DRS-zone corner with genuine wheel-to-wheel racing", seating: "Reserved", exposure: "Uncovered", price: 738, priceBand: `2026: S$738 (3-day) — ${PRICE_PENDING}` },
  { slug: null, name: "Empress", shows: "Turns 11-12 — peak braking across the Anderson Bridge", seating: "Reserved", exposure: "Uncovered", price: 738, priceBand: `2026: S$738 (3-day) — ${PRICE_PENDING}` },
  { slug: null, name: "Zone 4 Walkabout", shows: "Standing room, roams Zone 4 viewing platforms — includes Padang Stage concerts", seating: "Standing", exposure: "Uncovered", price: 198, priceBand: `2026: S$198–548 — ${PRICE_PENDING}` },
  { slug: null, name: "Premier Walkabout", shows: "Standing room, roams all four zones", seating: "Standing", exposure: "Uncovered", price: 298, priceBand: `2026: S$298–728 — ${PRICE_PENDING}` },
].sort((a, b) => a.price - b.price);

export default async function TicketsSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, justPurchasedProductType, isPro, purchasedProductTypes } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = isSpokeUnlocked(SPOKE_ID, { hasPurchased, purchasedProductTypes });
  const miniPack = getMiniPackPricing(eventSlug)?.tickets;
  const miniPackOption = miniPack
    ? { ...miniPack, productType: "tickets_guide" as const, owned: purchasedProductTypes.has("tickets_guide") }
    : undefined;

  const ticketGuide = linkedExperiences.find((e) => e.slug.includes("singapore-gp-ticket-guide"));
  const turn1 = linkedExperiences.find((e) => e.slug.includes("singapore-gp-turn1-grandstand"));
  const stamford = linkedExperiences.find((e) => e.slug.includes("singapore-gp-stamford-grandstand"));
  const padang = linkedExperiences.find((e) => e.slug.includes("singapore-gp-padang-grandstand"));
  const walkabout = linkedExperiences.find((e) => e.slug.includes("singapore-gp-zone4-walkabout"));

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      justPurchasedProductType={justPurchasedProductType}
      eventName="Singapore Grand Prix"
      status="teaser"
      h1="Grandstand or Walkabout — the real Singapore GP ticket decision"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      miniPackOption={miniPackOption}
      ctaCopy="Buy the Ticket Guide alone, or the full Event Guide, to unlock pricing for every stand (2026 figures shown as a reference while 2027 prices are still unpublished), the full side-by-side comparison, where to actually buy, and our verdict on which stand we'd pick for a first Singapore GP."
    >
      {/* Free teaser — stand names + what each shows only, no pricing, no
          buying detail, no verdict. Everything else in this spoke (real
          pricing, comparison table, buy links, verdict, experience detail)
          is gated behind isUnlocked (full pack or the Ticket Guide
          mini-pack) — whole-spoke gating per the mini-packs pilot design,
          replacing the previous "free factual content + gated verdict"
          split this spoke used before. */}
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Sixteen named grandstands and two Walkabout tiers span Marina Bay Street Circuit. They&apos;re built around
        genuinely different ideas of what&apos;s worth watching, not just different price points for the same
        experience.
      </p>

      {/* !isUnlocked gate added 15 Sep 2026 — redundant once the full
          comparison table below is visible, and the founder wants a
          purchaser's page to match production exactly with no added
          content once unlocked. */}
      {!isUnlocked && (
        <div className="flex flex-col gap-2 mb-8">
          {STANDS.map((s) => (
            <p key={s.name} className="text-sm text-[#A3A3A3]">
              <span className="text-white font-bold">{s.name}:</span> {s.shows}
            </p>
          ))}
        </div>
      )}

      {isUnlocked && (
        <>
          <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
            <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Where to actually buy your ticket</p>
            <p className="text-sm text-[#A3A3A3] leading-6 mb-4">
              Buy directly from the official source first. Every F1 ticket ultimately traces back to the promoter, and
              buying direct means no markup and no risk of a fraudulent listing.
            </p>
            <p className="text-sm text-[#A3A3A3] leading-6 mb-4">
              If official tickets are sold out, or you want a package with hospitality, hotel, or shuttle bundled in,
              P1 Travel is a genuine authorized F1 ticket partner — named directly on Yas Marina Circuit&apos;s own
              official reseller list and confirmed as Singapore GP&apos;s own Authorised Partner, not a random resale
              site. It&apos;s rated 4.7 from over 10,000 reviews on Trustpilot, and has been in business since 2007.
            </p>
            <p className="text-sm text-[#A3A3A3] leading-6 mb-4">
              Steer clear of anything else claiming to be &quot;official&quot; without that kind of direct
              confirmation — ticket fraud is real at every high-demand Grand Prix, and a listing that looks legitimate
              isn&apos;t the same as one a circuit has actually named.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://tickets.formula1.com/en/f1-3301-singapore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 rounded-sm bg-[#AAFF00] text-black text-xs font-black hover:bg-[#BBFF33] transition-colors"
              >
                Official Singapore GP tickets →
              </a>
              <a
                href="https://www.p1travel.com/en-GB/organizer/grand-prix-singapore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 rounded-sm border border-[#AAFF00] text-[#AAFF00] text-xs font-black hover:bg-[#AAFF00] hover:text-black transition-colors"
              >
                P1 Travel — Singapore GP →
              </a>
            </div>
          </div>

          <p className="hidden md:block text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Side by side</p>
          <p className="md:hidden text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Options compared</p>
          <div className="hidden md:block overflow-x-auto mb-8">
            <table className="w-full text-sm border-collapse table-fixed">
              <thead>
                <tr className="border-b border-[#2A2A2A]">
                  <th className="w-1/5 text-left py-2 pr-4 text-xs font-black tracking-widest uppercase text-[#6A6A6A]">Stand</th>
                  <th className="w-2/5 text-left py-2 pr-4 text-xs font-black tracking-widest uppercase text-[#6A6A6A]">What it shows</th>
                  <th className="w-1/5 text-left py-2 pr-4 text-xs font-black tracking-widest uppercase text-[#6A6A6A]">Seating</th>
                  <th className="w-1/5 text-left py-2 pr-4 text-xs font-black tracking-widest uppercase text-[#6A6A6A]">Weather cover</th>
                  <th className="w-1/5 text-left py-2 text-xs font-black tracking-widest uppercase text-[#6A6A6A]">Price</th>
                </tr>
              </thead>
              <tbody>
                {STANDS.map((s) => (
                  <tr key={s.name} className="border-b border-[#2A2A2A] last:border-0">
                    <td className="py-3 pr-4 text-white font-bold align-top">{s.name}</td>
                    <td className="py-3 pr-4 text-[#A3A3A3] align-top">{s.shows}</td>
                    <td className="py-3 pr-4 text-[#A3A3A3] align-top">{s.seating}</td>
                    <td className="py-3 pr-4 text-[#A3A3A3] align-top">{s.exposure}</td>
                    <td className="py-3 text-[#AAFF00] align-top">{s.priceBand}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden flex flex-col gap-3 mb-8">
            {STANDS.map((s) => (
              <div key={s.name} className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4">
                <div className="flex items-center justify-between mb-2 gap-2 flex-wrap">
                  <p className="text-sm font-bold text-white">{s.name}</p>
                  <p className="text-xs font-black text-[#AAFF00]">{s.priceBand}</p>
                </div>
                <div className="flex flex-col gap-1.5">
                  <p className="text-sm text-[#A3A3A3] leading-6">
                    <span className="text-xs font-black tracking-widest uppercase text-[#6A6A6A]">What it shows: </span>
                    {s.shows}
                  </p>
                  <p className="text-sm text-[#A3A3A3] leading-6">
                    <span className="text-xs font-black tracking-widest uppercase text-[#6A6A6A]">Seating: </span>
                    {s.seating}
                  </p>
                  <p className="text-sm text-[#A3A3A3] leading-6">
                    <span className="text-xs font-black tracking-widest uppercase text-[#6A6A6A]">Weather cover: </span>
                    {s.exposure}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {ticketGuide && (
            <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
              The full breakdown of all 16 grandstands, both Walkabout tiers, and which one we&apos;d actually pick lives
              in the{" "}
              <Link href={`/experience/${ticketGuide.slug}`} className="text-[#AAFF00] hover:text-[#BBFF33] underline">
                complete ticket guide
              </Link>
              .
            </p>
          )}
        </>
      )}

      <div className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-5 mt-4">
        <p className="text-sm font-bold text-white mb-1.5">Not sure which seat fits you?</p>
        <p className="text-sm text-[#A3A3A3] leading-6 mb-2">
          Our Ticket Intelligence tool scores every real seat at Marina Bay Street Circuit against what you
          actually want to watch — a 6-question quiz, a few minutes, a genuine recommendation.
        </p>
        <a
          href={`/ticket-intelligence/${eventSlug}`}
          className="inline-flex items-center px-4 py-2 rounded-sm border border-[#AAFF00] text-[#AAFF00] text-xs font-black hover:bg-[#AAFF00] hover:text-black transition-colors"
        >
          Find your seat →
        </a>
      </div>

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Which stand we&apos;d pick</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            For a genuine first Singapore GP, Stamford is the right call for pure value — real racing at a corner
            that&apos;s caught out world champions, for a third of the top tier&apos;s price. If proximity to the
            start matters more, Turn 1&apos;s sections A3-A6 give the closest thing to a start-line seat on the
            circuit. Padang is the honest exception: buy it for the Padang Stage concerts, not the racing, its view
            of Turns 9-10 is genuinely weak. If the concerts matter as much as the race, Zone 4 Walkabout gets you
            both for the lowest price at the event.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {turn1 && <SpokeExperienceCard eventSlug={eventSlug} experience={turn1} isPro={isPro} />}
            {stamford && <SpokeExperienceCard eventSlug={eventSlug} experience={stamford} isPro={isPro} />}
            {padang && <SpokeExperienceCard eventSlug={eventSlug} experience={padang} isPro={isPro} />}
            {walkabout && <SpokeExperienceCard eventSlug={eventSlug} experience={walkabout} isPro={isPro} />}
          </div>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">What each is actually like</p>
          <div className="overflow-x-auto rounded-sm border border-[#2A2A2A] mb-6">
            <table className="w-full text-sm border-collapse">
              <tbody>
                {[
                  { title: "Stamford Grandstand", summary: "Best value racing seat on the circuit.", detail: stamford?.whyItsSpecial },
                  { title: "Turn 1 Grandstand", summary: "The closest thing to a start-line seat.", detail: turn1?.whyItsSpecial },
                  { title: "Padang Grandstand", summary: "A concert ticket that happens to include a race.", detail: padang?.whyItsSpecial },
                  { title: "Zone 4 Walkabout", summary: "No seat, real racing, the lowest price at the race.", detail: walkabout?.whyItsSpecial },
                ]
                  .filter((row) => row.detail)
                  .map((row, i) => (
                    <tr key={row.title} className={i % 2 === 0 ? "bg-[#141414]" : "bg-[#0A0A0A]"}>
                      <td className="px-4 py-3 align-top w-1/4">
                        <p className="text-sm font-bold text-white">{row.title}</p>
                        <p className="text-xs text-[#6A6A6A] mt-1">{row.summary}</p>
                      </td>
                      <td className="px-4 py-3 text-[#A3A3A3] leading-6 align-top">{row.detail}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Buy only through official channels</p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            Buy via{" "}
            <a href="https://tickets.formula1.com/en/f1-3301-singapore" target="_blank" rel="noopener noreferrer" className="text-[#AAFF00] hover:text-[#BBFF33] underline">
              tickets.formula1.com
            </a>{" "}
            or{" "}
            <a href="https://singaporegp.sg" target="_blank" rel="noopener noreferrer" className="text-[#AAFF00] hover:text-[#BBFF33] underline">
              singaporegp.sg
            </a>{" "}
            only — most 3-day grandstands and Sunday-inclusive tickets have historically sold out well before race
            week, so don&apos;t wait to decide once you know your tier.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}
