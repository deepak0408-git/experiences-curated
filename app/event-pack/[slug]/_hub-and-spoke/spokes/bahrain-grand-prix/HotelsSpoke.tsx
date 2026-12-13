import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus, isSpokeUnlocked } from "../../_lib/getSpokeData";
import { getMiniPackPricing } from "@/lib/packPricing";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "hotels";

// 3 real, seeded accommodation experiences cover Bahrain's actual choice:
// the Zallaq circuit resorts (Raffles Al Areen, Sofitel Thalassa — genuine
// luxury, short drive, no city access), Manama city base (Four Seasons,
// Ritz-Carlton — real capital, 30-40 min each way), and budget (ibis Seef).
// Built 3 Dec 2026.
export default async function HotelsSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, justPurchasedProductType, isPro, purchasedProductTypes } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = isSpokeUnlocked(SPOKE_ID, { hasPurchased, purchasedProductTypes });
  const miniPack = getMiniPackPricing(eventSlug)?.hotels;
  const miniPackOption = miniPack
    ? { ...miniPack, productType: "hotels_guide" as const, owned: purchasedProductTypes.has("hotels_guide") }
    : undefined;

  const manama = linkedExperiences.find((e) => e.slug.includes("staying-in-manama-city-base-bahrain-gp-"));
  const circuitResorts = linkedExperiences.find((e) => e.slug.includes("staying-at-circuit-resorts-bahrain-gp-"));
  const budget = linkedExperiences.find((e) => e.slug.includes("budget-stay-ibis-seef-manama-bahrain-gp-"));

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
      h1="Circuit-side resort, Manama city base, or budget — the real tradeoff isn't proximity"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      miniPackOption={miniPackOption}
      ctaCopy="Buy the Where to Stay Guide alone, or the full Event Guide, to unlock our named hotel picks, real ratings, direct booking links, and our actual verdict on which base to pick for a first Bahrain GP."
    >
      {/* Free teaser — the three-way decision framed, no hotel cards, no
          ratings, no booking detail. Everything else in this spoke is gated
          behind isUnlocked (full pack or the Where to Stay Guide mini-pack)
          — whole-spoke gating per the mini-packs pilot design. */}
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Bahrain International Circuit sits on the Zallaq coast, roughly 30-40 minutes from Manama — so unlike a
        circuit embedded in a city, "where to stay" here is a genuine choice between two different trips, not just
        a commute-vs-cost tradeoff. Staying at the circuit buys genuine luxury and zero commute; staying in Manama
        buys the actual country.
      </p>

      {!isUnlocked && (
        <div className="flex flex-col gap-2 mb-8">
          <p className="text-sm text-[#A3A3A3]">
            <span className="text-white font-bold">Circuit resorts (Zallaq):</span>{" "}genuine luxury a short drive from the gates, with zero commute on race morning
          </p>
          <p className="text-sm text-[#A3A3A3]">
            <span className="text-white font-bold">Manama city base:</span>{" "}the actual country — souq, skyline, real neighbourhood life — a 30-40 minute drive each way
          </p>
          <p className="text-sm text-[#A3A3A3]">
            <span className="text-white font-bold">Budget:</span>{" "}a well-rated, central option that puts the money into tickets instead of the room
          </p>
        </div>
      )}

      {isUnlocked && (
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {circuitResorts && <SpokeExperienceCard eventSlug={eventSlug} experience={circuitResorts} isPro={isPro} />}
          {manama && <SpokeExperienceCard eventSlug={eventSlug} experience={manama} isPro={isPro} />}
          {budget && (
            <div className="sm:col-span-2">
              <SpokeExperienceCard eventSlug={eventSlug} experience={budget} isPro={isPro} />
            </div>
          )}
        </div>
      )}

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Which base we&apos;d actually pick</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            For a first Bahrain GP that&apos;s purely about the racing, the Zallaq circuit resorts are the right
            call — Raffles Al Areen Palace for total villa privacy, or Sofitel Bahrain Zallaq Thalassa Sea &amp; Spa
            for a full beachfront resort, both a short drive from the gates with zero commute stress on race morning.
            If this is your only trip to Bahrain and you want to see the actual country — the souq, Block 338, a real
            skyline — base in Manama instead at the Four Seasons Bahrain Bay or The Ritz-Carlton, and treat the
            30-40 minute drive each way as the honest cost of seeing more than a racetrack. If neither luxury tier
            fits the budget, ibis Seef Manama is a genuinely well-rated, central option that puts the money into
            tickets instead of the room.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-6">
            <BookableHotelRow name="Raffles Al Areen Palace Bahrain" rating="9.2 (1,243 reviews)" url="https://www.dpbolvw.net/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fbh%2Fraffles-al-areen-palace-bahrain-amp-spa.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-2881abe2-707a-486f-acc1-6e4e07385e4f%26sid%3D10739545d173fb9cf268f24fa0055875%26checkin%3D2027-03-12%26checkout%3D2027-03-15%26dest_id%3D72668%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26hpos%3D1%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26soh%3D1%26sr_order%3Dpopularity%26srepoch%3D1796645748%26srpvid%3D6e451ef26f967791ae5b8deb1546e202%26type%3Dtotal%26ucfs%3D1%26#no_availability_msg" />
            <BookableHotelRow name="Sofitel Bahrain Zallaq Thalassa Sea &amp; Spa" rating="8.5 (1,868 reviews)" url="https://www.anrdoezrs.net/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fbh%2Fsofitel-bahrain-zallaq-thalassa-sea-spa.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-2881abe2-707a-486f-acc1-6e4e07385e4f%26sid%3D10739545d173fb9cf268f24fa0055875%26checkin%3D2027-03-12%26checkout%3D2027-03-15%26dest_id%3D268001%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26hpos%3D1%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26soh%3D1%26sr_order%3Dpopularity%26srepoch%3D1796645776%26srpvid%3D606f5a67a6c0f46a161a8ba8cc3b46f7%26type%3Dtotal%26ucfs%3D1%26#no_availability_msg" />
            <BookableHotelRow name="Four Seasons Hotel Bahrain Bay" rating="9.4 (2,512 reviews)" url="https://www.kqzyfj.com/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fbh%2Ffour-seasons-bahrain.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-2881abe2-707a-486f-acc1-6e4e07385e4f%26sid%3D10739545d173fb9cf268f24fa0055875%26checkin%3D2027-03-12%26checkout%3D2027-03-15%26dest_id%3D1304357%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26hpos%3D1%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26soh%3D1%26sr_order%3Dpopularity%26srepoch%3D1796645798%26srpvid%3D7ec89a67b5fb13db516a6feff3dbfd58%26type%3Dtotal%26ucfs%3D1%26#no_availability_msg" />
            <BookableHotelRow name="The Ritz-Carlton Bahrain" rating="8.8 (3,995 reviews)" url="https://www.jdoqocy.com/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fbh%2Fthe-ritz-carlton-bahrain-spa.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-2881abe2-707a-486f-acc1-6e4e07385e4f%26sid%3D10739545d173fb9cf268f24fa0055875%26checkin%3D2027-03-12%26checkout%3D2027-03-15%26dest_id%3D173479%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26hpos%3D1%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26soh%3D1%26sr_order%3Dpopularity%26srepoch%3D1796645854%26srpvid%3De330a22d8823aab161d894391bba32ea%26type%3Dtotal%26ucfs%3D1%26#no_availability_msg" />
          </div>

          <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
            Book 4-6 months ahead if a Zallaq circuit resort specifically matters to you — there are only two real
            properties there, and both have a genuine track record of selling out for race weekend given how few
            rooms actually exist that close to the gates.
          </p>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Budget and the honest gaps worth naming</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-4">
            Bahrain genuinely doesn&apos;t have the hostel or further-out-cheaper-city options some other race
            weekends do — it&apos;s a small island with one real capital, not a sprawling metro with a second,
            cheaper city nearby. Manama&apos;s own hostel market is thin and inconsistently listed, which makes
            ibis Seef Manama the real budget anchor for this trip rather than one option among several — book it
            directly below.
          </p>
          <div className="mb-4">
            <BookableHotelRow name="ibis Seef Manama" rating="4.3 (5,452 Google reviews)" url="https://www.jdoqocy.com/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fbh%2Fibis-seef-manama.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-2881abe2-707a-486f-acc1-6e4e07385e4f%26sid%3D10739545d173fb9cf268f24fa0055875%26all_sr_blocks%3D124256004_94585301_2_2_0_1454750%26checkin%3D2027-03-12%26checkout%3D2027-03-15%26dest_id%3D1242560%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26highlighted_blocks%3D124256004_94585301_2_2_0_1454750%26hpos%3D1%26matching_block_id%3D124256004_94585301_2_2_0_1454750%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26sr_order%3Dpopularity%26sr_pri_blocks%3D124256004_94585301_2_2_0_1454750_22000%26srepoch%3D1796646125%26srpvid%3D5b38117c56e7e462ecd10c6585c7aed1%26type%3Dtotal%26ucfs%3D1%26" />
          </div>
          <p className="text-sm text-[#A3A3A3] leading-7">
            Airbnb is a genuinely solid middle path if you want your own space without hotel prices, especially for
            a group splitting one apartment — search the Seef or Juffair area specifically, both well inside
            Manama&apos;s real city core, and always confirm the exact listing location against your planned
            transport to Sakhir before booking.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}

// Real Booking.com affiliate links, supplied directly by the founder
// (CJ/Commission Junction tracking domains: dpbolvw.net, anrdoezrs.net,
// kqzyfj.com, jdoqocy.com), 7 Dec 2026.
function BookableHotelRow({ name, rating, url }: { name: string; rating: string; url: string }) {
  return (
    <div className="flex items-center justify-between rounded-sm border border-[#2A2A2A] bg-[#141414] px-4 py-3">
      <div>
        <span className="text-sm font-bold text-white">{name}</span>
        <p className="text-xs text-[#6A6A6A] mt-0.5">★ {rating}</p>
      </div>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-[#AAFF00] hover:text-[#BBFF33] underline whitespace-nowrap ml-3"
      >
        Book -&gt;
      </a>
    </div>
  );
}
