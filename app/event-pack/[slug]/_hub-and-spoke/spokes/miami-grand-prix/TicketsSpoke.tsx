import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus, isSpokeUnlocked } from "../../_lib/getSpokeData";
import { getMiniPackPricing } from "@/lib/packPricing";
import { formatMoneyRange } from "@/app/planner/_lib/mockEvents";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "tickets";

// Real factual columns sourced from the already-seeded circuit_seating_profile
// (13 rows, 28 Sep 2026) + the 6 seeded grandstand/GA/hospitality experiences,
// 17 Oct 2026.
const TIER_META = [
  {
    tierKey: "Campus Pass",
    name: "Campus Pass (General Admission)",
    shows: "8 viewing zones including the Turns 8-11 straight, Turn 5, Turns 11-12, and Stadium 300-level views",
    seating: "No assigned seat, standing/roaming — Team Village, Fan Zone, 100+ F&B outlets included",
    exposure: "Uncovered",
  },
  {
    tierKey: "Marina Grandstand",
    name: "Marina Grandstand",
    shows: "Turns 6-8, cars navigating onto the South straightaway",
    seating: "Reserved, assigned automatically",
    exposure: "Back ~13 rows covered; lower rows exposed",
  },
  {
    tierKey: "South/North Beach Grandstand",
    name: "South/North Beach Grandstand",
    shows: "Turns 11-12, close braking-zone racing at fast-approach speed",
    seating: "Reserved, bleacher-style bench seating",
    exposure: "South Beach: top ~15 rows covered. North Beach: top ~12 rows covered",
  },
  {
    tierKey: "Grandstand Pass",
    name: "The Grandstand Pass",
    shows: "Rotates across Turns 1-3, Marina (Turns 6-8), and Turns 17-19 across the weekend",
    seating: "Reserved within each visited zone",
    exposure: "Varies by zone — no single answer",
  },
  {
    tierKey: "Start/Finish Grandstand",
    name: "Start/Finish Grandstand",
    shows: "Pit lane, starting grid, Start/Finish straight — the standing-start lights-out moment",
    seating: "Reserved, North Campus",
    exposure: "Top rows covered",
  },
  {
    tierKey: "Turn 1 North Grandstand",
    name: "Turn 1 North Grandstand",
    shows: "Turns 1-3 braking zone — where most first-lap incidents happen",
    seating: "Reserved, North Campus",
    exposure: "Top rows covered",
  },
  {
    tierKey: "Turn 18 Grandstand",
    name: "Turn 18 Grandstand",
    shows: "Turns 17-19 — second-fastest straight on the circuit, a reliable overtaking zone",
    seating: "Reserved, West Campus",
    exposure: "Back ~12 rows covered; rows below exposed",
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

  const startFinish = linkedExperiences.find((e) => e.slug.includes("miami-gp-start-finish-grandstand-"));
  const turn1 = linkedExperiences.find((e) => e.slug.includes("miami-gp-turn1-grandstand-"));
  const turn18 = linkedExperiences.find((e) => e.slug.includes("miami-gp-turn18-grandstand-"));
  const southBeach = linkedExperiences.find((e) => e.slug.includes("miami-gp-south-beach-grandstand-"));
  const grandstandPass = linkedExperiences.find((e) => e.slug.includes("miami-gp-grandstand-pass-"));
  const campusPass = linkedExperiences.find((e) => e.slug.includes("miami-gp-campus-pass-"));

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
      eventName="Miami Grand Prix"
      status="teaser"
      h1="Six real seats, from a General Admission pass to premium hospitality"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      miniPackOption={miniPackOption}
      ctaCopy="Buy the Ticket Guide alone, or the full Event Guide, to unlock the full side-by-side comparison, real 2027 pricing for every tier, where to actually buy, and our direct verdict on GA vs. grandstand for a first Miami trip."
    >
      {/* Free teaser — stand names + what each shows only, no seating/
          weather/pricing detail, no buy links, no verdict. Everything else
          in this spoke is gated behind isUnlocked (full pack or the Ticket
          Guide mini-pack) — whole-spoke gating per the mini-packs pilot
          design. */}
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Miami sells both structures: a General Admission Campus Pass that gets you into 8 roaming viewing zones, and
        reserved numbered grandstand seats around the lap. The circuit splits cleanly into a fast opening sector and
        a tight, technical stadium maze — which part of the lap you watch from genuinely changes what kind of race
        you see. We cover the six most popular options below.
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
              Buy directly from f1miamigp.com/tickets, the event&apos;s own official ticketing platform, and be ready
              early — Miami race week carries one of the highest profiles on the calendar, and several stands have a
              track record of selling out well ahead of race weekend. Every F1 ticket ultimately traces back to the
              promoter, and buying direct means no markup and no risk of a fraudulent listing.
            </p>
            <p className="text-sm text-[#A3A3A3] leading-6 mb-4">
              If official tickets are sold out, or you want a package with hospitality, hotel, or shuttle bundled in, P1
              Travel is a genuine authorized F1 ticket partner — named directly on multiple circuits&apos; own official
              reseller lists, rated 4.7 from over 10,000 reviews on Trustpilot, and in business since 2007.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://f1miamigp.com/tickets"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 rounded-sm bg-[#AAFF00] text-black text-xs font-black hover:bg-[#BBFF33] transition-colors"
              >
                Official Miami GP tickets →
              </a>
              <a
                href="https://www.p1travel.com/en-GB/series/formula-1-2027?organizers=grand-prix-miami"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 rounded-sm border border-[#AAFF00] text-[#AAFF00] text-xs font-black hover:bg-[#AAFF00] hover:text-black transition-colors"
              >
                P1 Travel — Miami GP →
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
                  { t: tier1, title: "Campus Pass (GA)", unit: "3-day" },
                  { t: tier2, title: "Marina/Beach Grandstand, Grandstand Pass", unit: "3-day" },
                  { t: tier3, title: "Start/Finish, Turn 1 North, Turn 18 Grandstand", unit: "3-day" },
                  { t: tier4, title: "Premium hospitality tier", unit: "5 products, 3-day" },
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
            </div>
          ) : null}
        </>
      )}

      <div className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-5 mt-4">
        <p className="text-sm font-bold text-white mb-1.5">Not sure which seat fits you?</p>
        <p className="text-sm text-[#A3A3A3] leading-6 mb-2">
          Our Ticket Intelligence tool scores every real seat at the Miami International Autodrome against what you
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
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Which seat we&apos;d pick</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            For a genuine first Miami weekend on a grandstand budget, Turn 18 is the strongest all-round pick —
            close, technical racing feeding into the second-fastest straight, at a real step down in price from the
            North Campus ceremony seats. If the standing start and podium ceremony matter more to you than
            sustained racing, Start/Finish is the honest splurge. On a General Admission budget, Campus Pass beats
            a fixed grandstand for anyone who wants to roam between the circuit&apos;s best viewing zones rather
            than commit to one spot. The Grandstand Pass is worth a look if variety across the weekend matters more
            than a guaranteed seat.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {turn18 && <SpokeExperienceCard eventSlug={eventSlug} experience={turn18} isPro={isPro} />}
            {startFinish && <SpokeExperienceCard eventSlug={eventSlug} experience={startFinish} isPro={isPro} />}
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {campusPass && <SpokeExperienceCard eventSlug={eventSlug} experience={campusPass} isPro={isPro} />}
            {turn1 && <SpokeExperienceCard eventSlug={eventSlug} experience={turn1} isPro={isPro} />}
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {southBeach && <SpokeExperienceCard eventSlug={eventSlug} experience={southBeach} isPro={isPro} />}
            {grandstandPass && <SpokeExperienceCard eventSlug={eventSlug} experience={grandstandPass} isPro={isPro} />}
          </div>

          <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
            Premium hospitality — MSC Yacht Club, 72 Club, Turn 18 Club, Hard Rock Beach Club Deck, and Paddock Club
            — sits above all six of these as a genuinely different product. The full breakdown, including real
            booking mechanics, lives in the{" "}
            <a href={`/event-pack/${eventSlug}/luxury`} className="text-[#AAFF00] hover:text-[#BBFF33] underline">
              Luxury Guide
            </a>
            .
          </p>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Where to actually buy</p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            Buy early on f1miamigp.com/tickets if a specific stand matters to you — Miami race week&apos;s profile
            pushes demand higher than most of the calendar, and the North Campus ceremony seats in particular have
            historically sold through early.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}
