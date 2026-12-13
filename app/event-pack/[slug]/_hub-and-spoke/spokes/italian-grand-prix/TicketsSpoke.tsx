import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus, isSpokeUnlocked } from "../../_lib/getSpokeData";
import { getMiniPackPricing } from "@/lib/packPricing";
import { formatMoneyRange } from "@/app/planner/_lib/mockEvents";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "tickets";

// Real factual columns sourced from the 6 seeded ticket/grandstand
// experiences (Grandstand 1 — Centrale, Grandstand 5 — Piscina, General
// Admission — Lesmo & Ascari, Grandstand 22 — Parabolica, Grandstand 26 —
// Pit Lane/Grid/Podium, Curva Grande GA), 19 Sep 2026. Unlike Interlagos,
// Monza DOES sell General Admission (Prato) — a genuinely different
// structure from several sibling F1 events on this pack platform.
//
// Pricing: the "2027 ticket prices" cards below render the real
// planner_ticket_tier_cost rows for edition_year 2027 (founder-validated
// against the official site, 24 Sep 2026). Grandstand 1 (Centrale) and
// Grandstand 5 (Piscina) sit outside those four tiers, so they are pointed at
// the official price list rather than given an invented figure.
const TIER_META = [
  {
    tierKey: "GA — Lesmo & Ascari",
    name: "General Admission — Lesmo & Ascari",
    shows: "The technical middle of the lap — two tightening corners into the Ascari chicane",
    seating: "Prato (park) GA — Lesmo 2 has proper tiered bleachers and a screen; Lesmo 1 is fence-only",
    exposure: "Uncovered, limited shade",
  },
  {
    tierKey: "GA — Curva Grande",
    name: "General Admission — Curva Grande",
    shows: "The high-speed sweep where cars hit 340 km/h on entry — the default first-timer GA pick",
    seating: "Prato (park) GA — grass bank, no reserved spot",
    exposure: "Uncovered, limited shade",
  },
  {
    tierKey: "Grandstand 5",
    name: "Grandstand 5 — Piscina",
    shows: "Full-throttle acceleration off the grid, caught close before the Prima Variante braking zone",
    seating: "Covered, reserved, 3-day package only",
    exposure: "Covered",
  },
  {
    tierKey: "Grandstand 22",
    name: "Grandstand 22 — Parabolica",
    shows: "The final corner — cars braking from 335km/h into the right-hander that feeds the main straight",
    seating: "Covered, reserved",
    exposure: "Covered",
  },
  {
    tierKey: "Grandstand 26",
    name: "Grandstand 26 — Pit Lane, Grid & Podium",
    shows: "Pit lane opposite, grid positions in front, podium dead centre",
    seating: "Covered, reserved",
    exposure: "Covered",
  },
  {
    tierKey: "Grandstand 1",
    name: "Grandstand 1 — Centrale",
    shows: "Opposite the start line, halfway down the pit straight — the oldest, most expensive seat at Monza",
    seating: "Reserved plastic bleacher chairs, rows A-M; cover varies by row per conflicting sources",
    exposure: "Partial — east-facing, afternoon shade builds regardless of row",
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

  const grandstand1 = linkedExperiences.find((e) => e.slug.includes("italian-gp-grandstand-1-centrale-"));
  const grandstand5 = linkedExperiences.find((e) => e.slug.includes("italian-gp-grandstand-5-piscina-"));
  const gaLesmoAscari = linkedExperiences.find((e) => e.slug.includes("italian-gp-ga-lesmo-ascari-"));
  const grandstand22 = linkedExperiences.find((e) => e.slug.includes("grandstand-22-parabolica-corner-"));
  const grandstand26 = linkedExperiences.find((e) => e.slug.includes("grandstand-26-pit-lane-grid-podium-"));
  const curvaGrande = linkedExperiences.find((e) => e.slug.includes("curva-grande-general-admission-"));

  const tier1 = tickets.find((t) => t.tier === "tier1");
  const tier2 = tickets.find((t) => t.tier === "tier2");
  const tier3 = tickets.find((t) => t.tier === "tier3");
  const tier4 = tickets.find((t) => t.tier === "tier4");

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      justPurchasedProductType={justPurchasedProductType}
      eventName="Italian Grand Prix"
      status="teaser"
      h1="Six real seats, from a weekend park pass to Monza's priciest grandstand"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      miniPackOption={miniPackOption}
      ctaCopy="Buy the Ticket Guide alone, or the full Event Guide, to unlock the full side-by-side comparison, real 2027 pricing for every tier, where to actually buy, and our direct verdict on GA vs. grandstand for a first Monza trip."
    >
      {/* Free teaser — stand names + what each shows only, no seating/
          weather/pricing detail, no buy links, no verdict. Everything else
          in this spoke is gated behind isUnlocked (full pack or the Ticket
          Guide mini-pack) — whole-spoke gating per the mini-packs pilot
          design. */}
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Monza sells both structures most F1 fans have experienced somewhere else on the calendar: a General
        Admission (Prato) day pass that gets you into the park to roam between viewing spots, and reserved
        numbered grandstand seats along the lap. That&apos;s different from a no-GA circuit like Interlagos — here
        the real decision is GA vs. grandstand, not which grandstand letter. We cover the six most popular options
        below — the ones fans actually ask us about and the ones that best represent each part of the lap, not
        every numbered grandstand at the circuit.
      </p>

      {!isUnlocked && (
        <div className="flex flex-col gap-2 mb-8">
          {TIER_META.map((t) => (
            <p key={t.name} className="text-sm text-[#A3A3A3]">
              <span className="text-white font-bold">{t.name}:</span>{" "}{t.shows}
            </p>
          ))}
        </div>
      )}

      {isUnlocked && (
        <>
          <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
            <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Where to actually buy your ticket</p>
            <p className="text-sm text-[#A3A3A3] leading-6 mb-4">
              Buy directly from monzanet.it, the circuit&apos;s own official ticketing platform, and be ready early —
              this is Ferrari&apos;s home race, and several stands have historically sold out well ahead of race
              weekend given the Tifosi turnout. Every F1 ticket ultimately traces back to the promoter, and buying
              direct means no markup and no risk of a fraudulent listing.
            </p>
            <p className="text-sm text-[#A3A3A3] leading-6 mb-4">
              If official tickets are sold out, or you want a package with hospitality, hotel, or shuttle bundled in, P1
              Travel is a genuine authorized F1 ticket partner — named directly on multiple circuits&apos; own official
              reseller lists, rated 4.7 from over 10,000 reviews on Trustpilot, and in business since 2007.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.monzanet.it/en/tickets/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 rounded-sm bg-[#AAFF00] text-black text-xs font-black hover:bg-[#BBFF33] transition-colors"
              >
                Official Monza tickets →
              </a>
              <a
                href="https://www.p1travel.com/en/series/formula-1-2027?organizers=grand-prix-italy"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 rounded-sm border border-[#AAFF00] text-[#AAFF00] text-xs font-black hover:bg-[#AAFF00] hover:text-black transition-colors"
              >
                P1 Travel — Italian GP →
              </a>
            </div>
          </div>

          <p className="hidden md:block text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Side by side</p>
          <p className="md:hidden text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Options compared</p>
          <div className="hidden md:block overflow-x-auto mb-4">
            <table className="w-full text-sm border-collapse table-fixed">
              <thead>
                <tr className="border-b border-[#2A2A2A]">
                  <th className="w-1/4 text-left py-2 pr-4 text-xs font-black tracking-widest uppercase text-[#6A6A6A]">Tier</th>
                  <th className="w-2/5 text-left py-2 pr-4 text-xs font-black tracking-widest uppercase text-[#6A6A6A]">What it shows</th>
                  <th className="w-[17.5%] text-left py-2 pr-4 text-xs font-black tracking-widest uppercase text-[#6A6A6A]">Seating</th>
                  <th className="w-[17.5%] text-left py-2 text-xs font-black tracking-widest uppercase text-[#6A6A6A]">Weather cover</th>
                </tr>
              </thead>
              <tbody>
                {TIER_META.map((t) => (
                  <tr key={t.name} className="border-b border-[#2A2A2A] last:border-0">
                    <td className="py-3 pr-4 text-white font-bold align-top">{t.name}</td>
                    <td className="py-3 pr-4 text-[#A3A3A3] align-top">{t.shows}</td>
                    <td className="py-3 pr-4 text-[#A3A3A3] align-top">{t.seating}</td>
                    <td className="py-3 text-[#A3A3A3] align-top">{t.exposure}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden flex flex-col gap-3 mb-4">
            {TIER_META.map((t) => (
              <div key={t.name} className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4">
                <p className="text-sm font-bold text-white mb-2">{t.name}</p>
                <div className="flex flex-col gap-1.5">
                  <p className="text-sm text-[#A3A3A3] leading-6">
                    <span className="text-xs font-black tracking-widest uppercase text-[#6A6A6A]">What it shows: </span>
                    {t.shows}
                  </p>
                  <p className="text-sm text-[#A3A3A3] leading-6">
                    <span className="text-xs font-black tracking-widest uppercase text-[#6A6A6A]">Seating: </span>
                    {t.seating}
                  </p>
                  <p className="text-sm text-[#A3A3A3] leading-6">
                    <span className="text-xs font-black tracking-widest uppercase text-[#6A6A6A]">Weather cover: </span>
                    {t.exposure}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {tier1 || tier2 || tier3 || tier4 ? (
            <div className="mb-4">
              <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">2027 ticket prices</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                {[
                  { t: tier1, title: "General Admission (Prato)", unit: "3-day, Friday–Sunday" },
                  { t: tier2, title: "Grandstands — Ascari, Parabolica, Laterale Destra, Lesmo", unit: "3-day reserved seat" },
                  { t: tier3, title: "Hospitality lounges", unit: "Fan's Garden Lounge, Fans Club, Ultimate Hospitality, F1 Experiences Lounge" },
                  { t: tier4, title: "Top hospitality", unit: "Schumacher Lounge, Ferrari GP Club, 3-day" },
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
                      <p className="text-xs text-[#6A6A6A] mt-1">{x.unit}</p>
                    </div>
                  ))}
              </div>
              <p className="text-xs text-[#6A6A6A]">
                Grandstand 1 (Centrale) sits above these bands at US$2,103 for the 3-day weekend. Grandstand 5 (Piscina)
                isn&apos;t part of them either; its exact 2027 price is on the official price list at monzanet.it.
              </p>
            </div>
          ) : null}
        </>
      )}

      <div className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-5 mt-4">
        <p className="text-sm font-bold text-white mb-1.5">Not sure which seat fits you?</p>
        <p className="text-sm text-[#A3A3A3] leading-6 mb-2">
          Our Ticket Intelligence tool scores every real seat at Monza against what you actually want to watch —
          a 6-question quiz, a few minutes, a genuine recommendation.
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
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Which seat we&apos;d pick</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            For a genuine first Monza weekend on a grandstand budget, Grandstand 26 is the strongest all-round pick
            — covered, reserved seating with pit lane opposite, the grid in front, and the podium dead centre. If
            you want the deepest Tifosi atmosphere over sightline precision, Grandstand 1 is the honest splurge:
            the oldest stand still standing, opposite the start line, at genuinely the highest price on the
            calendar. On a General Admission budget, Lesmo 2&apos;s bleacher-and-screen setup within the
            Lesmo-Ascari stretch beats the more obvious Curva Grande default for anyone who actually wants to
            follow the driving, not just hear the noise.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {grandstand26 && <SpokeExperienceCard eventSlug={eventSlug} experience={grandstand26} isPro={isPro} />}
            {grandstand1 && <SpokeExperienceCard eventSlug={eventSlug} experience={grandstand1} isPro={isPro} />}
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {gaLesmoAscari && <SpokeExperienceCard eventSlug={eventSlug} experience={gaLesmoAscari} isPro={isPro} />}
            {curvaGrande && <SpokeExperienceCard eventSlug={eventSlug} experience={curvaGrande} isPro={isPro} />}
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {grandstand5 && <SpokeExperienceCard eventSlug={eventSlug} experience={grandstand5} isPro={isPro} />}
            {grandstand22 && <SpokeExperienceCard eventSlug={eventSlug} experience={grandstand22} isPro={isPro} />}
          </div>

          <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
            Paddock Club and Champions Club sit above all six of these as a genuinely different product —
            hospitality, not just a seat. Both get the full breakdown, including real booking mechanics, in the{" "}
            <a href={`/event-pack/${eventSlug}/luxury`} className="text-[#AAFF00] hover:text-[#BBFF33] underline">
              Luxury Guide
            </a>
            .
          </p>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Where to actually buy</p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            Buy early on monzanet.it if a specific stand matters to you — Grandstand 1 and
            Grandstand 5 both have a track record of selling through early, and this is Ferrari&apos;s home race,
            which pushes demand higher across the board than almost anywhere else on the F1 calendar.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}
