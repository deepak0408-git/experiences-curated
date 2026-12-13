import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus, isSpokeUnlocked } from "../../_lib/getSpokeData";
import { getMiniPackPricing } from "@/lib/packPricing";
import { formatMoneyRange } from "@/app/planner/_lib/mockEvents";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "tickets";

// Rebuilt from scratch 3 Dec 2026 for the real Sakhir circuit — the previous
// content here was stale Sepang/Malaysia placeholder text (K1 Grandstand,
// Hill Stand C2, etc.), never actually Bahrain. Real seeded 2027 tier data
// (planner_ticket_tier_cost, filtered by event.editionYear in getSpokeData)
// names 4 real stands directly: Victory/University (tier1), Beyon/Turn One
// (tier2), Main Grandstand (tier3), Champions Club/Paddock Club (tier4).
// Per the founder's explicit instruction, all 5 grandstands live in this
// one spoke — none in Arrival. F1 Hospitality (Paddock Club/Champions Club)
// moved to Luxury on 4 Dec 2026 — it's referenced here only for tier4
// pricing context, never as a duplicate SpokeExperienceCard.
const STANDS = [
  {
    slug: "main-grandstand-start-finish-podium",
    name: "Main Grandstand",
    shows: "Grid, pit lane, start, and the podium — the full arc of the weekend in one seat",
    seating: "Reserved seat",
    exposure: "Fully covered",
    tier: "tier3" as const,
  },
  {
    slug: "turn-one-grandstand-braking-zone",
    name: "Turn One Grandstand",
    shows: "Turn 1's braking zone — the circuit's most reliable overtaking spot, every lap",
    seating: "Reserved seat",
    exposure: "Partial cover",
    tier: "tier2" as const,
  },
  {
    slug: "beyon-grandstand-infield-hairpin",
    name: "Beyon Grandstand",
    shows: "The infield hairpin complex — slow, technical corners where cars are under full load",
    seating: "Reserved seat",
    exposure: "Partial cover",
    tier: "tier2" as const,
  },
  {
    slug: "victory-grandstand-final-turns",
    name: "Victory Grandstand",
    shows: "The final turns onto the pit straight — where the race result is actually decided",
    seating: "Reserved seat",
    exposure: "Partial cover",
    tier: "tier1" as const,
  },
  {
    slug: "university-grandstand-turns-2-3-4",
    name: "University Grandstand",
    shows: "Turns 2, 3, and 4 together — three corners of the lower-speed infield section in one stand",
    seating: "Reserved seat",
    exposure: "Partial cover",
    tier: "tier1" as const,
  },
];

export default async function TicketsSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences, tickets } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, justPurchasedProductType, isPro, purchasedProductTypes } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = isSpokeUnlocked(SPOKE_ID, { hasPurchased, purchasedProductTypes });
  const miniPack = getMiniPackPricing(eventSlug)?.tickets;
  const miniPackOption = miniPack
    ? { ...miniPack, productType: "tickets_guide" as const, owned: purchasedProductTypes.has("tickets_guide") }
    : undefined;

  const tierByKey = new Map(tickets.map((t) => [t.tier, t]));
  const priceBandFor = (tierKey: (typeof STANDS)[number]["tier"]) => {
    const t = tierByKey.get(tierKey);
    return t ? formatMoneyRange(Math.round(Number(t.costLow)), Math.round(Number(t.costHigh))) : "pricing unavailable";
  };

  const stands = STANDS.map((s) => ({ ...s, exp: linkedExperiences.find((e) => e.slug.includes(s.slug)) }));
  const mainGrandstand = linkedExperiences.find((e) => e.slug.includes("main-grandstand-start-finish-podium"));
  const turnOne = linkedExperiences.find((e) => e.slug.includes("turn-one-grandstand-braking-zone"));
  const beyon = linkedExperiences.find((e) => e.slug.includes("beyon-grandstand-infield-hairpin"));
  const victory = linkedExperiences.find((e) => e.slug.includes("victory-grandstand-final-turns"));
  const university = linkedExperiences.find((e) => e.slug.includes("university-grandstand-turns-2-3-4"));

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      justPurchasedProductType={justPurchasedProductType}
      eventName="Bahrain Grand Prix"
      status="teaser"
      h1="Five real Sakhir grandstands — which one is the best buy?"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      miniPackOption={miniPackOption}
      ctaCopy="Buy the Ticket Guide alone, or the full Event Guide, to unlock the full side-by-side comparison, real 3-day pricing for every tier, where to actually buy, and our direct verdict on which stand to book for a first Bahrain GP."
    >
      {/* Free teaser — stand names + what each shows only, no seating/
          weather/pricing detail, no buy links, no verdict. Everything else
          in this spoke is gated behind isUnlocked (full pack or the Ticket
          Guide mini-pack) — whole-spoke gating per the mini-packs pilot
          design. */}
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Bahrain International Circuit has five named grandstands, and they&apos;re built around genuinely different
        ideas of what&apos;s worth watching — not just different price points for the same view. A hospitality
        tier also exists above them — see the{" "}
        <a href={`/event-pack/${eventSlug}/luxury`} className="text-[#AAFF00] hover:text-[#BBFF33] underline">
          Luxury Guide
        </a>{" "}
        for the full breakdown.
      </p>

      {!isUnlocked && (
        <div className="flex flex-col gap-2 mb-8">
          {STANDS.map((s) => (
            <p key={s.slug} className="text-sm text-[#A3A3A3]">
              <span className="text-white font-bold">{s.name}:</span>{" "}{s.shows}
            </p>
          ))}
        </div>
      )}

      {isUnlocked && (
        <>
          <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
            <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Where to actually buy your ticket</p>
            <p className="text-sm text-[#A3A3A3] leading-6 mb-4">
              Buy directly from ticketing.formula1.com, the event&apos;s own official ticketing platform, and be
              ready early — Bahrain opens the 2027 season as a Sprint weekend, a format that historically pushes
              demand higher than a mid-season race at the same circuit. Every F1 ticket ultimately traces back to the
              promoter, and buying direct means no markup and no risk of a fraudulent listing.
            </p>
            <p className="text-sm text-[#A3A3A3] leading-6 mb-4">
              If official tickets are sold out, or you want a package with hospitality, hotel, or shuttle bundled in,
              P1 Travel also lists official tickets for this event, with guaranteed access directly from the
              organizer.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://ticketing.formula1.com/bahrain/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 rounded-sm bg-[#AAFF00] text-black text-xs font-black hover:bg-[#BBFF33] transition-colors"
              >
                Official Bahrain GP tickets →
              </a>
              <a
                href="https://www.p1travel.com/en-GB/motorsports/formula-1/bahrain-gp-2027-fri-sat-sun"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 rounded-sm border border-[#AAFF00] text-[#AAFF00] text-xs font-black hover:bg-[#AAFF00] hover:text-black transition-colors"
              >
                P1 Travel — Bahrain GP →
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
                  <th className="w-1/5 text-left py-2 text-xs font-black tracking-widest uppercase text-[#6A6A6A]">Weather cover</th>
                </tr>
              </thead>
              <tbody>
                {STANDS.map((s) => (
                  <tr key={s.slug} className="border-b border-[#2A2A2A] last:border-0">
                    <td className="py-3 pr-4 text-white font-bold align-top">{s.name}</td>
                    <td className="py-3 pr-4 text-[#A3A3A3] align-top">{s.shows}</td>
                    <td className="py-3 pr-4 text-[#A3A3A3] align-top">{s.seating}</td>
                    <td className="py-3 text-[#A3A3A3] align-top">{s.exposure}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden flex flex-col gap-3 mb-8">
            {STANDS.map((s) => (
              <div key={s.slug} className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4">
                <p className="text-sm font-bold text-white mb-2">{s.name}</p>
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
        </>
      )}

      <div className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-5 mt-4">
        <p className="text-sm font-bold text-white mb-1.5">Not sure which seat fits you?</p>
        <p className="text-sm text-[#A3A3A3] leading-6 mb-2">
          Our Ticket Intelligence tool scores every real seat at Bahrain International Circuit against what you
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
            For a genuine first Bahrain GP, the Main Grandstand ({priceBandFor("tier3")}) is the right call — grid,
            pit lane, and podium in one seat, the real ceremony of a season-opening weekend. If you already know you
            want racing over ceremony, Turn One ({priceBandFor("tier2")}) is the sharper pick — a genuine, repeated
            braking-zone overtake every lap, not a highlight-reel moment. Victory Grandstand ({priceBandFor("tier1")})
            is the honest value pick: it watches the race actually get decided in the final turns, at the lowest
            price point on the circuit.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {mainGrandstand && <SpokeExperienceCard eventSlug={eventSlug} experience={mainGrandstand} isPro={isPro} />}
            {turnOne && <SpokeExperienceCard eventSlug={eventSlug} experience={turnOne} isPro={isPro} />}
            {beyon && <SpokeExperienceCard eventSlug={eventSlug} experience={beyon} isPro={isPro} />}
            {victory && <SpokeExperienceCard eventSlug={eventSlug} experience={victory} isPro={isPro} />}
            {university && (
              <div className="sm:col-span-2">
                <SpokeExperienceCard eventSlug={eventSlug} experience={university} isPro={isPro} />
              </div>
            )}
          </div>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">What each is actually like</p>
          <div className="overflow-x-auto rounded-sm border border-[#2A2A2A] mb-6">
            <table className="w-full text-sm border-collapse">
              <tbody>
                {[
                  { title: "Main Grandstand", summary: "The ceremony seat — grid, pit stops, podium, all from one spot.", detail: mainGrandstand?.whyItsSpecial },
                  { title: "Turn One Grandstand", summary: "The racing seat — genuine overtaking into the braking zone, every lap.", detail: turnOne?.whyItsSpecial },
                  { title: "Beyon Grandstand", summary: "The technical seat — the infield hairpin complex, cars under full load.", detail: beyon?.whyItsSpecial },
                  { title: "Victory Grandstand", summary: "The value seat — watches the race result actually get decided.", detail: victory?.whyItsSpecial },
                  { title: "University Grandstand", summary: "Three corners in one stand — the lower-speed infield sequence.", detail: university?.whyItsSpecial },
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

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Where to actually buy</p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            Buy only through the official F1 ticketing site (
            <a href="https://ticketing.formula1.com/bahrain/" target="_blank" rel="noopener noreferrer" className="text-[#AAFF00] hover:text-[#BBFF33] underline">
              ticketing.formula1.com
            </a>
            ). Bahrain opens the 2027 season as a Sprint weekend, which adds an extra on-track session versus a
            standard weekend and historically pushes demand higher than a mid-season race at the same circuit —
            buy early rather than waiting.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}
