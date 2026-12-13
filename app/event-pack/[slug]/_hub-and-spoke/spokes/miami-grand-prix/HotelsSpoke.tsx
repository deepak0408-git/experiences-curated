import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus, isSpokeUnlocked } from "../../_lib/getSpokeData";
import { getMiniPackPricing } from "@/lib/packPricing";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "hotels";

// 3 real, seeded accommodation experiences cover Miami's actual choice:
// South Beach (race week's main address, furthest from circuit), Brickell &
// Downtown (calmer base, similar distance), Key Biscayne (oceanfront
// retreat, single-causeway access). 17 Oct 2026.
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

  const southBeach = linkedExperiences.find((e) => e.slug.includes("miami-gp-south-beach-stay-"));
  const brickell = linkedExperiences.find((e) => e.slug.includes("miami-gp-brickell-stay-"));
  const keyBiscayne = linkedExperiences.find((e) => e.slug.includes("miami-gp-key-biscayne-stay-"));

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
      h1="South Beach's energy, Brickell's calm, or Key Biscayne's retreat — none of them close to the circuit"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      miniPackOption={miniPackOption}
      ctaCopy="Buy the Where to Stay Guide alone, or the full Event Guide, to unlock our named hotel picks for all three neighborhoods, direct booking links, real hostel and Airbnb options, and our direct verdict on which one to actually pick."
    >
      {/* Free teaser — the three-way neighborhood decision framed, no
          hotel cards, no booking detail. Everything else in this spoke is
          gated behind isUnlocked (full pack or the Where to Stay Guide
          mini-pack) — whole-spoke gating per the mini-packs pilot design. */}
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Miami's circuit sits in Miami Gardens, a part of the city with limited evening life of its own — so unlike
        most Grand Prix weekends, "where to stay" here isn't really a proximity question. Every genuine base is a
        real drive from the track, and the real decision is which neighborhood&apos;s character and commute
        tradeoff suits your trip. South Beach, Brickell, and Key Biscayne each answer that differently.
      </p>

      {!isUnlocked && (
        <div className="flex flex-col gap-2 mb-8">
          <p className="text-sm text-[#A3A3A3]">
            <span className="text-white font-bold">South Beach:</span>{" "}race week&apos;s main address — the energy, the dining scene, the furthest commute
          </p>
          <p className="text-sm text-[#A3A3A3]">
            <span className="text-white font-bold">Brickell:</span>{" "}a calmer downtown base at a similar commute distance
          </p>
          <p className="text-sm text-[#A3A3A3]">
            <span className="text-white font-bold">Key Biscayne:</span>{" "}an oceanfront retreat with single-causeway access
          </p>
        </div>
      )}

      {isUnlocked && (
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {southBeach && <SpokeExperienceCard eventSlug={eventSlug} experience={southBeach} isPro={isPro} />}
          {brickell && <SpokeExperienceCard eventSlug={eventSlug} experience={brickell} isPro={isPro} />}
          {keyBiscayne && (
            <div className="sm:col-span-2">
              <SpokeExperienceCard eventSlug={eventSlug} experience={keyBiscayne} isPro={isPro} />
            </div>
          )}
        </div>
      )}

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Which base we&apos;d actually pick</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            For a first Miami GP trip that wants the full race-week experience — Fan Fest, the dining scene, the
            energy — South Beach is worth the extra commute time, specifically at Loews Miami Beach Hotel for a
            full-service resort base, or The Betsy Hotel if a smaller, more distinctive boutique stay matters more
            to you than scale. If a calmer trip matters more, Brickell Arch, a Luxury Collection Hotel is the
            stronger luxury pick of the two Brickell options we cover, with EAST Miami as the better-value, more
            social alternative built right into Brickell City Centre. If genuine distance from the race-week noise
            matters more than proximity, The Ritz-Carlton Key Biscayne is the anchor property, with Beach Haus Key
            Biscayne as the honest budget alternative on the same island.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mb-6">
            <BookableHotelRow
              name="Loews Miami Beach Hotel"
              url="https://www.jdoqocy.com/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fus%2Floews-miami-beach.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-5ffa2a45-cbe2-4604-90b1-fb9884c50373%26sid%3D10739545d173fb9cf268f24fa0055875%26all_sr_blocks%3D52285608_298260185_2_2_0_147202%26checkin%3D2027-04-29%26checkout%3D2027-05-03%26dest_id%3D522856%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26highlighted_blocks%3D52285608_298260185_2_2_0_147202%26hpos%3D1%26matching_block_id%3D52285608_298260185_2_2_0_147202%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26sr_order%3Dpopularity%26sr_pri_blocks%3D52285608_298260185_2_2_0_147202_359600%26srepoch%3D1796102944%26srpvid%3D9060abf511da890b4f257c5281ff26b1%26type%3Dtotal%26ucfs%3D1%26"
            />
            <BookableHotelRow
              name="The Betsy Hotel"
              url="https://www.jdoqocy.com/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fus%2Fthe-betsy.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-5ffa2a45-cbe2-4604-90b1-fb9884c50373%26sid%3D10739545d173fb9cf268f24fa0055875%26all_sr_blocks%3D4436001_236179643_2_0_0_835009%26checkin%3D2027-04-29%26checkout%3D2027-05-03%26dest_id%3D44360%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26highlighted_blocks%3D4436001_236179643_2_0_0_835009%26hpos%3D1%26matching_block_id%3D4436001_236179643_2_0_0_835009%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26sr_order%3Dpopularity%26sr_pri_blocks%3D4436001_236179643_2_0_0_835009_523300%26srepoch%3D1796103166%26srpvid%3De8274dae94d1143c737cb5db1c436d09%26type%3Dtotal%26ucfs%3D1%26"
            />
            <BookableHotelRow
              name="Brickell Arch, a Luxury Collection Hotel"
              url="https://www.dpbolvw.net/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fus%2Fbrickell-arch.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-5ffa2a45-cbe2-4604-90b1-fb9884c50373%26sid%3D10739545d173fb9cf268f24fa0055875%26all_sr_blocks%3D2971650_430107288_0_34_0%26checkin%3D2027-04-29%26checkout%3D2027-05-03%26dest_id%3D29716%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26highlighted_blocks%3D2971650_430107288_0_34_0%26hpos%3D1%26matching_block_id%3D2971650_430107288_0_34_0%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26sr_order%3Dpopularity%26sr_pri_blocks%3D2971650_430107288_0_34_0__234880%26srepoch%3D1796103160%26srpvid%3D3f932c79ee0298244018c9bf0b32d9a6%26type%3Dtotal%26ucfs%3D1%26"
            />
            <BookableHotelRow
              name="EAST, Miami"
              url="https://www.kqzyfj.com/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fus%2Feast-miami.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-5ffa2a45-cbe2-4604-90b1-fb9884c50373%26sid%3D10739545d173fb9cf268f24fa0055875%26all_sr_blocks%3D146819101_230203891_2_2_0%26checkin%3D2027-04-29%26checkout%3D2027-05-03%26dest_id%3D1468191%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26highlighted_blocks%3D146819101_230203891_2_2_0%26hpos%3D1%26matching_block_id%3D146819101_230203891_2_2_0%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26sr_order%3Dpopularity%26sr_pri_blocks%3D146819101_230203891_2_2_0__312000%26srepoch%3D1796103190%26srpvid%3D4aeca87e89cf2d1469be59cf8ba4e8f1%26type%3Dtotal%26ucfs%3D1%26"
            />
            <BookableHotelRow
              name="The Ritz-Carlton Key Biscayne"
              url="https://www.jdoqocy.com/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fus%2Fritz-carlton-key-biscayne.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-5ffa2a45-cbe2-4604-90b1-fb9884c50373%26sid%3D10739545d173fb9cf268f24fa0055875%26all_sr_blocks%3D24957107_411168633_3_1_0%26checkin%3D2027-04-29%26checkout%3D2027-05-03%26dest_id%3D249571%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26highlighted_blocks%3D24957107_411168633_3_1_0%26hpos%3D1%26matching_block_id%3D24957107_411168633_3_1_0%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26sr_order%3Dpopularity%26sr_pri_blocks%3D24957107_411168633_3_1_0__363088%26srepoch%3D1796103263%26srpvid%3D253cc845ade1a17bd3680bd802629c6a%26type%3Dtotal%26ucfs%3D1%26"
            />
            <BookableHotelRow
              name="Beach Haus Key Biscayne"
              url="https://www.kqzyfj.com/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fus%2Fbeach-haus-key-biscayne-ii.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-5ffa2a45-cbe2-4604-90b1-fb9884c50373%26sid%3D10739545d173fb9cf268f24fa0055875%26all_sr_blocks%3D1506131801_422443301_2_0_0%26checkin%3D2027-04-29%26checkout%3D2027-05-03%26dest_id%3D15061318%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26highlighted_blocks%3D1506131801_422443301_2_0_0%26hpos%3D1%26matching_block_id%3D1506131801_422443301_2_0_0%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26sr_order%3Dpopularity%26sr_pri_blocks%3D1506131801_422443301_2_0_0__138757%26srepoch%3D1796103287%26srpvid%3D12e78a9cc60f12a8916eec7bf8bdacd5%26type%3Dtotal%26ucfs%3D1%26"
            />
          </div>

          <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
            Book 4-6 months ahead if South Beach specifically matters to you — race-week rates and availability
            tighten noticeably earlier there than in Brickell or Key Biscayne, since it's where most out-of-town
            fans default to first.
          </p>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Airbnb, hostels, and other budget formats</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-4">
            None of this pack&apos;s named picks are hostels, and that&apos;s a deliberate gap worth naming rather
            than ignoring: South Beach has a genuine, well-reviewed hostel scene, with two standouts right in the
            neighborhood this pack already recommends.
          </p>
          <ul className="flex flex-col gap-3 mb-4">
            <li className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4">
              <p className="text-sm font-bold text-white">Freehand Miami</p>
              <p className="text-sm text-[#A3A3A3] leading-6 mt-1">
                A hotel-hostel hybrid on Collins Avenue with a real pool, bar, and restaurant on site — closer to a
                boutique hotel than a typical hostel, with dorm and private-room options both available.{" "}
                <a
                  href="https://maps.google.com/?cid=14953299388311736137"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#AAFF00] hover:text-[#BBFF33] underline"
                >
                  See live rating and reviews on Google Maps
                </a>
                .
                <br />
                <a
                  href="https://www.jdoqocy.com/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fus%2Ffreehand-miami.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-5ffa2a45-cbe2-4604-90b1-fb9884c50373%26sid%3D10739545d173fb9cf268f24fa0055875%26all_sr_blocks%3D5608618_91903153_0_0_0_573885%26checkin%3D2027-04-29%26checkout%3D2027-05-03%26dest_id%3D56086%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26highlighted_blocks%3D5608618_91903153_0_0_0_573885%26hpos%3D1%26matching_block_id%3D5608618_91903153_0_0_0_573885%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26sr_order%3Dpopularity%26sr_pri_blocks%3D5608618_91903153_0_0_0_573885_84132%26srepoch%3D1796103327%26srpvid%3Db4cba932556707b7a682f26204b3de51%26type%3Dtotal%26ucfs%3D1%26"
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="text-[#AAFF00] hover:text-[#BBFF33] underline"
                >
                  Book -&gt;
                </a>
              </p>
            </li>
            <li className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4">
              <p className="text-sm font-bold text-white">Viajero Miami</p>
              <p className="text-sm text-[#A3A3A3] leading-6 mt-1">
                At 1120 Collins Avenue, in the heart of South Beach&apos;s Art Deco district — the genuine budget
                pick of the two, a short walk from Ocean Drive and the beach itself.{" "}
                <a
                  href="https://maps.google.com/?cid=13547620534126938189"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#AAFF00] hover:text-[#BBFF33] underline"
                >
                  See live rating and reviews on Google Maps
                </a>
                .
                <br />
                <a
                  href="https://www.jdoqocy.com/click-101774030-12937048?url=https%3A%2F%2Fwww.booking.com%2Fhotel%2Fus%2Fnash.en-gb.html%3Faid%3D304142%26label%3Dmkt123sc-5ffa2a45-cbe2-4604-90b1-fb9884c50373%26sid%3D10739545d173fb9cf268f24fa0055875%26all_sr_blocks%3D5621413_88759339_0_2_0%26checkin%3D2027-04-29%26checkout%3D2027-05-03%26dest_id%3D56214%26dest_type%3Dhotel%26dist%3D0%26group_adults%3D2%26group_children%3D0%26hapos%3D1%26highlighted_blocks%3D5621413_88759339_0_2_0%26hpos%3D1%26matching_block_id%3D5621413_88759339_0_2_0%26no_rooms%3D1%26req_adults%3D2%26req_children%3D0%26room1%3DA%252CA%26sb_price_type%3Dtotal%26sr_order%3Dpopularity%26sr_pri_blocks%3D5621413_88759339_0_2_0__96656%26srepoch%3D1796103341%26srpvid%3D9c292b24a681a075bb657bf12dafb9e3%26type%3Dtotal%26ucfs%3D1%26"
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="text-[#AAFF00] hover:text-[#BBFF33] underline"
                >
                  Book -&gt;
                </a>
              </p>
            </li>
          </ul>
          <p className="text-sm text-[#A3A3A3] leading-7">
            Race weekend pricing at both can climb closer to a budget hotel room once demand spikes — check actual
            current prices before assuming a hostel bed is automatically the cheapest option this particular
            weekend. Airbnb is a genuinely solid middle path if you want your own space without hotel prices,
            especially for a group splitting one apartment — search the South Beach or Brickell area specifically
            and always cross-check the exact listing location against race-day road closures before booking.
          </p>

          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3 mt-10">Further out, real price breaks</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-4">
            Hotel rates across all three neighborhoods run well above normal Miami pricing during race week, which
            makes a stay further from the circuit genuinely worth considering, not just a fallback.
          </p>
          <div className="flex flex-col gap-3">
            <NeighborhoodNote
              name="Aventura"
              detail="Roughly 30 minutes from the circuit and close to the beach — a genuinely livelier area than its name might suggest, with its own shopping and dining scene, and it's also the Brightline station most race-week shuttle connections route through (see Getting There)."
            />
            <NeighborhoodNote
              name="North Miami / Sunny Isles Beach"
              detail="A quieter, more residential stretch north of South Beach proper, with a real cluster of short-term rental condos directly on or near the beach — typically a real price step down from South Beach's hotel rates for a similar oceanfront setting."
            />
            <NeighborhoodNote
              name="Fort Lauderdale"
              detail="Under 30 minutes from the circuit by car, and home to the Seminole Hard Rock Hotel & Casino, which has hosted official Miami GP after-parties in past years — a genuinely viable, often cheaper alternative base if South Beach's rates don't work for your budget."
            />
          </div>
        </div>
      )}
    </SpokeShell>
  );
}

function NeighborhoodNote({ name, detail }: { name: string; detail: string }) {
  return (
    <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4">
      <p className="text-sm font-bold text-white mb-1.5">{name}</p>
      <p className="text-sm text-[#A3A3A3] leading-6">{detail}</p>
    </div>
  );
}

function BookableHotelRow({ name, url }: { name: string; url: string }) {
  return (
    <div className="flex items-center justify-between rounded-sm border border-[#2A2A2A] bg-[#141414] px-4 py-3">
      <span className="text-sm font-bold text-white">{name}</span>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="text-xs text-[#AAFF00] hover:text-[#BBFF33] underline whitespace-nowrap ml-3"
      >
        Book -&gt;
      </a>
    </div>
  );
}
