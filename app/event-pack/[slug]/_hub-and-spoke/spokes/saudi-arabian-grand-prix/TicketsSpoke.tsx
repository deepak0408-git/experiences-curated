import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus, isSpokeUnlocked } from "../../_lib/getSpokeData";
import { getMiniPackPricing } from "@/lib/packPricing";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "tickets";

// Built 13 Dec 2026. Real seeded 2027 tier data (planner_ticket_tier_cost):
// General Admission (tier1), Central Grandstand (tier2), Main Grandstand A/B
// (tier3, 2 separate real experiences sharing one price tier), Premium
// Hospitality/Paddock Club (tier4). Per founder instruction, Premium
// Hospitality and Paddock Club live in the Luxury spoke, not here — this
// spoke covers the 4 grandstand/GA experiences only, referencing hospitality
// for tier4 pricing context alone, never as a duplicate SpokeExperienceCard.
const STANDS = [
  {
    slug: "saudi-gp-main-grandstand-a-",
    name: "Main Grandstand A",
    shows: "Start, finish, and pit lane — the full ceremony of the weekend in one seat",
    seating: "Reserved seat",
    exposure: "Covered",
    tier: "tier3" as const,
  },
  {
    slug: "saudi-gp-main-grandstand-b-",
    name: "Main Grandstand B",
    shows: "Turn 1 and the Fan Zone — the start-line braking battle plus festival atmosphere",
    seating: "Reserved seat",
    exposure: "Covered",
    tier: "tier3" as const,
  },
  {
    slug: "saudi-gp-central-grandstand-",
    name: "Central Grandstand",
    shows: "The circuit's high-speed sequence — sweeping corners at genuine street-circuit pace",
    seating: "Reserved seat",
    exposure: "Covered",
    tier: "tier2" as const,
  },
  {
    slug: "saudi-gp-general-admission-",
    name: "General Admission",
    shows: "Roam between standing zones around the circuit — no fixed seat, maximum flexibility",
    seating: "Standing / general access",
    exposure: "Uncovered",
    tier: "tier1" as const,
  },
];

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

  const mainA = linkedExperiences.find((e) => e.slug.includes("saudi-gp-main-grandstand-a-"));
  const mainB = linkedExperiences.find((e) => e.slug.includes("saudi-gp-main-grandstand-b-"));
  const central = linkedExperiences.find((e) => e.slug.includes("saudi-gp-central-grandstand-"));
  const ga = linkedExperiences.find((e) => e.slug.includes("saudi-gp-general-admission-"));

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      justPurchasedProductType={justPurchasedProductType}
      eventName="Saudi Arabian Grand Prix"
      status="teaser"
      h1="Four real Jeddah Corniche Circuit tickets — which is the best buy?"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      miniPackOption={miniPackOption}
      ctaCopy="Buy the Ticket Guide alone, or the full Event Guide, to unlock the full side-by-side comparison, real detailed write-up and pricing for every tier, where to actually buy, and our direct verdict on which stand to book for a first Saudi Arabian GP."
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Jeddah Corniche Circuit sells four real ticket products, built around genuinely different ideas of what&apos;s
        worth watching on the fastest street circuit on the calendar — not just different price points for the same
        view. A hospitality tier also exists above them — see the{" "}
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
              Buy directly from ticketing.formula1.com, the event&apos;s own official ticketing platform. Every F1
              ticket ultimately traces back to the promoter, and buying direct means no markup and no risk of a
              fraudulent listing — a genuine concern for a newer market where fans have fewer years of experience
              knowing which resellers are reliable.
            </p>
            <p className="text-sm text-[#A3A3A3] leading-6 mb-4">
              If official tickets are sold out, or you want a package with hospitality, hotel, or shuttle bundled in,
              P1 Travel also lists official tickets for this event, with guaranteed access directly from the
              organizer.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://ticketing.formula1.com/saudi-arabia/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 rounded-sm bg-[#AAFF00] text-black text-xs font-black hover:bg-[#BBFF33] transition-colors"
              >
                Official Saudi Arabian GP tickets →
              </a>
              <a
                href="https://www.p1travel.com/en/organizer/grand-prix-saudi-arabia"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 rounded-sm border border-[#AAFF00] text-[#AAFF00] text-xs font-black hover:bg-[#AAFF00] hover:text-black transition-colors"
              >
                P1 Travel — Saudi Arabian GP →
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
          Our Ticket Intelligence tool scores every real seat at Jeddah Corniche Circuit against what you actually
          want to watch — a 6-question quiz, a few minutes, a genuine recommendation.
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
            For a genuine first Saudi Arabian GP, Main Grandstand A is the right call —
            start, finish, and pit lane in one seat, the real ceremony of a season fixture. Main Grandstand B
            shares the same tier but trades some of that ceremony for Turn 1&apos;s braking
            battle and the Fan Zone&apos;s atmosphere right behind it. Central Grandstand
            is the sharper value pick if racing matters more than ceremony — a genuine high-speed sequence at under
            half the price. General Admission is the honest budget pick: no fixed seat, but
            freedom to roam the whole circuit.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {mainA && <SpokeExperienceCard eventSlug={eventSlug} experience={mainA} isPro={isPro} />}
            {mainB && <SpokeExperienceCard eventSlug={eventSlug} experience={mainB} isPro={isPro} />}
            {central && <SpokeExperienceCard eventSlug={eventSlug} experience={central} isPro={isPro} />}
            {ga && <SpokeExperienceCard eventSlug={eventSlug} experience={ga} isPro={isPro} />}
          </div>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">What each is actually like</p>
          <div className="overflow-x-auto rounded-sm border border-[#2A2A2A] mb-6">
            <table className="w-full text-sm border-collapse">
              <tbody>
                {[
                  { title: "Main Grandstand A", summary: "The ceremony seat — start, finish, pit lane.", detail: mainA?.whyItsSpecial },
                  { title: "Main Grandstand B", summary: "Turn 1 braking battle plus Fan Zone energy.", detail: mainB?.whyItsSpecial },
                  { title: "Central Grandstand", summary: "The racing seat — the circuit's high-speed sequence.", detail: central?.whyItsSpecial },
                  { title: "General Admission", summary: "The value/flexibility seat — roam the whole circuit.", detail: ga?.whyItsSpecial },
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
            <a href="https://ticketing.formula1.com/saudi-arabia/" target="_blank" rel="noopener noreferrer" className="text-[#AAFF00] hover:text-[#BBFF33] underline">
              ticketing.formula1.com
            </a>
            ). This remains a genuinely newer market for most international fans — confirm current gate-opening and
            session times closer to race week rather than assuming an older edition&apos;s schedule still applies.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}
