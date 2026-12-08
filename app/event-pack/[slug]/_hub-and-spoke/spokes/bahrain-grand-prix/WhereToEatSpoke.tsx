import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "where-to-eat";

// Rebuilt from scratch 3 Dec 2026 — the previous content was entirely stale
// Kuala Lumpur (Jalan Alor, Old China Cafe). Real content pulled directly
// from the seeded "Eating in Manama" experience's own body, including its
// 3 real signature-dish paragraphs and already-verified Google Maps
// rating links for all 3 restaurants. 8 Dec 2026: moved the 3 named
// restaurant picks behind the paywall (they were previously free, giving
// away the pack's actual recommendation with no gate) and added The Meat
// Co's real sourced signature dish (Signature Ribeye, Rib Meat Cigar
// starter — bahrain.com + independent review sources).
export default async function WhereToEatSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;
  const eatingInManama = linkedExperiences.find((e) => e.slug.includes("eating-in-manama-gulf-cuisine-fine-dining-"));
  const block338 = linkedExperiences.find((e) => e.slug.includes("block-338-nightlife-rooftop-dining-"));

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      eventName="Bahrain Grand Prix"
      status="teaser"
      h1="Real Bahraini cooking, or the city's international fine-dining scene"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      ctaCopy="Both real directions are free above. The pack names our 3 actual picks — one for real Bahraini/Khaleeji cooking, two for Block 338's international scene — each with its real signature dish, plus our direct verdict on how to split them across a race weekend and this same level of tactical detail across all 12 guides — tickets, hotels, transit, the whole trip planned out."
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-4">
        &quot;Bahraini&quot; and &quot;Khaleeji&quot; cooking aren&apos;t two separate cuisines — Khaleeji is the
        broader term for Gulf Arab food shared across Bahrain, Saudi Arabia, Kuwait, Qatar and the UAE (think
        spiced rice dishes, grilled meat and fish, dates, and strong cardamom-laced coffee and tea), and Bahraini
        cooking is that tradition&apos;s own local inflection, shaped by the island&apos;s history as a pearling
        and trading hub — leaning more heavily on fresh Gulf seafood than its desert-bound neighbours, with dishes
        like machboos (spiced rice with meat or fish) as the clearest national signature.
      </p>

      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Manama&apos;s dining scene splits cleanly into two directions worth knowing before you book anything:
        genuinely local Bahraini and Khaleeji cooking, and the international fine-dining scene that&apos;s grown up
        around the city&apos;s hotels and the Block 338 arts district.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {eatingInManama && <SpokeExperienceCard eventSlug={eventSlug} experience={eatingInManama} isPro={isPro} />}
        {block338 && <SpokeExperienceCard eventSlug={eventSlug} experience={block338} isPro={isPro} />}
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Alcohol — what&apos;s actually allowed, and where</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-sm text-[#A3A3A3] leading-6">
          Bahrain is genuinely more relaxed on alcohol than most of its Gulf neighbours, but the rules are about
          where you drink, not whether you can at all. Non-Muslims aged 21+ can legally drink in licensed hotels,
          bars and restaurants — licensing is concentrated in hotels and a handful of designated districts, Block
          338/Adliya being the main one outside the hotel scene itself, which is exactly where The Meat Co and
          Monsoon sit. It is not sold in malls, most standalone restaurants, or local shops. The real trap first-
          timers hit isn&apos;t availability, it&apos;s public drinking — having a drink on a beach, in a park, or
          out on the street is illegal regardless of venue, and Bahrain treats drink-driving seriously. Sales also
          pause across licensed venues during Ramadan, with some hotel bars continuing after sunset depending on
          the property — check directly if your trip overlaps with it.
        </p>
      </div>

      {isUnlocked && (
        <div className="mt-2">
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            Of the many real options across both directions, these three are the ones worth naming specifically —
            each covers genuinely different ground rather than overlapping: Villa Mamas for the real
            Bahraini/Khaleeji side above, and The Meat Co and Monsoon as the two Block 338 standouts that best
            represent that district&apos;s international fine-dining range.
          </p>

          <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-4">
            <p className="text-sm font-bold text-white mb-1">Villa Mamas</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              Run by chef Roaya Saleh, recognised as a leading figure in modern Khaleeji cuisine — the strongest
              pick for traditional Bahraini food done properly. Signature order: machboos, Bahrain&apos;s national
              dish, spiced rice under chicken or hammour, served family-style.
            </p>
          </div>

          <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-4">
            <p className="text-sm font-bold text-white mb-1">The Meat Co</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              A rooftop steakhouse overlooking Block 338 — a menu running from Japanese Miyazaki wagyu through to
              Argentinian Pampa Húmeda-raised beef, with a panoramic setting that makes it a genuine destination.
              Signature order: the Signature Ribeye, plus the Rib Meat Cigar as the standout starter if you&apos;re
              sharing before the main course.
            </p>
          </div>

          <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
            <p className="text-sm font-bold text-white mb-1">Monsoon</p>
            <p className="text-sm text-[#A3A3A3] leading-6">
              A standalone Balinese-palace-styled restaurant in Block 338 — pagoda roof, carved wooden doors, a
              sushi bar. Signature dishes: mango sticky rice, and pineapple fried rice (Khao Pad Sapparod) served
              in an actual hollowed-out pineapple.
            </p>
          </div>

          <div className="pt-10 border-t border-[#2A2A2A]">
            <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What we&apos;d actually do</p>
            <p className="text-sm text-[#A3A3A3] leading-7">
              {eatingInManama?.insiderTips?.[0]} At The Meat Co specifically, ask what&apos;s been dry-aged longest
              that day rather than defaulting to the wagyu — staff will usually steer you toward whatever&apos;s
              peaked if you ask directly.
            </p>
          </div>
        </div>
      )}
    </SpokeShell>
  );
}
