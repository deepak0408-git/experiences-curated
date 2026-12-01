import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "where-to-eat";

// 3 real, seeded dining experiences: Joe's Stone Crab (the century-old
// seafood institution), Little Havana's Calle Ocho (Cuban coffee/cigars),
// Carbone Beach & Race-Week Dining (the pop-up celebrity dining scene).
// 17 Oct 2026.
//
// "Food inside the circuit itself" section added 30 Nov 2026, researched
// directly: past editions have run 65+ local/international restaurants
// on-site, well beyond standard concessions — named vendors (Fuku,
// Benihana, Bubba Ice, Havana 1957, Cortadito, Cafe Americano) and themed
// campus districts are real and sourced from Miami New Times/F1/NBC Miami
// event previews, not invented. Exact 2027 vendor lineup is NOT yet
// published — stated honestly, not guessed. Kept free per founder
// direction, 30 Nov 2026.
//
// No GetYourGuide/booking links in this spoke — founder direction, 1 Dec
// 2026: this spoke stays as-is even though Calle Ocho has a real GYG link
// on its own bookingLinks field (added for the Day Trips spoke's picks in
// the same session). Don't add a Book link here.
export default async function WhereToEatSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;

  const stoneCrab = linkedExperiences.find((e) => e.slug.includes("miami-gp-joes-stone-crab-"));
  const calleOcho = linkedExperiences.find((e) => e.slug.includes("miami-gp-little-havana-calle-ocho-"));
  const carboneBeach = linkedExperiences.find((e) => e.slug.includes("miami-gp-carbone-beach-dining-"));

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
      h1="A century-old seafood institution, real Cuban coffee, and the $3,000 supper club everyone talks about"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      ctaCopy="These three real picks are free above. The pack adds our direct verdict on which to prioritize if you only have one free evening, the realistic access path into Carbone Beach if you're not an Amex Centurion cardholder, and a reservation-timing tactic that actually works during the busiest dining week of Miami's year."
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Miami race week runs its own parallel dining scene — genuinely good, long-established restaurants and a
        genuinely unusual circuit-side food scene, alongside a temporary, high-profile pop-up culture that exists
        nowhere else on the calendar for one week a year. Below: what&apos;s actually inside the circuit itself,
        then three picks beyond it — an institution, a neighborhood worth a real visit, and the phenomenon that
        gets photographed more than almost anything else happening that week.
      </p>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Food inside the circuit itself</p>
      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5 mb-8">
        <p className="text-sm text-[#A3A3A3] leading-6 mb-3">
          Miami is genuinely unusual among F1 circuits in how much it treats on-site food as its own attraction, not
          an afterthought — past editions have run over 65 local and international restaurants across the grounds,
          far beyond standard stadium concessions. Named vendors have included Fuku, Benihana, and Bubba Ice fresh-rolled
          ice cream in the Hard Rock Stadium zone, Cuban food from Havana 1957, Cortadito for coffee, and Cafe
          Americano for Italian fare in other campus districts — each themed zone leans into a different culinary
          identity rather than running one generic food court.
        </p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          Each grandstand also runs its own fan zone with food from local restaurants, so you&apos;re rarely far
          from a real option rather than a standard hot dog stand — though the exact 2027 lineup won&apos;t be
          confirmed until closer to race week, check f1miamigp.com nearer the date for the year&apos;s specific
          vendors.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {stoneCrab && <SpokeExperienceCard eventSlug={eventSlug} experience={stoneCrab} isPro={isPro} />}
        {calleOcho && <SpokeExperienceCard eventSlug={eventSlug} experience={calleOcho} isPro={isPro} />}
        {carboneBeach && (
          <div className="sm:col-span-2">
            <SpokeExperienceCard eventSlug={eventSlug} experience={carboneBeach} isPro={isPro} />
          </div>
        )}
      </div>

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Where we&apos;d actually eat</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            If you only have one night to spend on a genuinely memorable meal, Joe&apos;s Stone Crab is the stronger
            pick over chasing Carbone Beach access — it&apos;s a real, bookable, century-old institution rather than
            a card-membership gamble, and race week falls right at the tail end of stone crab season, meaning
            you&apos;re catching the dish at its freshest. Arrive early; there are no reservations.
          </p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            Carbone Beach itself has historically opened individual tickets and a waitlist to the public once the
            American Express cardholder priority window closes — check the official Carbone Beach booking channel
            directly in the weeks before race week rather than assuming it&apos;s card-member-only for good. Even
            if you don&apos;t get in, several of Miami&apos;s established restaurants add race-week DJ programming
            and extended hours, which is a genuinely accessible taste of the same energy.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}
