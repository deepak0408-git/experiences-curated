import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "day-trips";

// Rebuilt from scratch 3 Dec 2026 — the previous content was entirely stale
// Malaysia (Genting Highlands, Putrajaya, Batu Caves, GYG links). Real
// Bahrain day-trip/cultural experiences: Manama Souq, Bahrain Fort, Al
// Fateh Grand Mosque, Tree of Life.
//
// GetYourGuide affiliate links added 8 Dec 2026 (founder-supplied, never
// constructed by Claude, per feedback_affiliate_link_generation), matching
// Miami GP's sibling spoke's BookTourLink pattern — Manama Souq and
// Bahrain Fort share one general city-tour link; Al Fateh Grand Mosque
// gets its own dedicated mosque-tour link; Tree of Life gets its own
// full-day Manama + Tree of Life combined-tour link.
export default async function DayTripsSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;

  const souq = linkedExperiences.find((e) => e.slug.includes("manama-souq-bab-al-bahrain-day-trip-"));
  const fort = linkedExperiences.find((e) => e.slug.includes("bahrain-fort-qalat-al-bahrain-"));
  const mosque = linkedExperiences.find((e) => e.slug.includes("al-fateh-grand-mosque-"));
  const treeOfLife = linkedExperiences.find((e) => e.slug.includes("tree-of-life-bahrain-"));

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
      h1="A working souq, a 2,000-year-old fort, a grand mosque, or a lone tree in the desert"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
      ctaCopy="All four sites are free above. The pack adds the real sequencing — which day of the Sprint weekend actually has free time, which site's opening hours can quietly rule out a day you'd otherwise pick, which pairing wastes half a day backtracking, and what genuinely deserves its own extra day — plus this same level of tactical detail across all 12 guides."
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        A race weekend usually has at least one real gap — a practice day, or a morning before qualifying — worth
        using rather than sitting in a hotel. Manama and its surroundings offer four genuinely different days out:
        a working market, a real archaeological site, the country&apos;s grandest mosque, and one of its strangest
        natural curiosities.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-3">
        {souq && <SpokeExperienceCard eventSlug={eventSlug} experience={souq} isPro={isPro} />}
        {fort && <SpokeExperienceCard eventSlug={eventSlug} experience={fort} isPro={isPro} />}
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <BookTourLink
          url="https://www.getyourguide.com/manama-l151830/manama-private-6-hour-city-tour-with-english-speaking-guide-t1467990/?partner_id=HCNITTS&utm_medium=online_publisher"
          label="Book the Manama city tour"
        />
        <BookTourLink
          url="https://www.getyourguide.com/manama-l151830/manama-private-6-hour-city-tour-with-english-speaking-guide-t1467990/?partner_id=HCNITTS&utm_medium=online_publisher"
          label="Book the Bahrain Fort tour"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-3">
        {mosque && <SpokeExperienceCard eventSlug={eventSlug} experience={mosque} isPro={isPro} />}
        {treeOfLife && <SpokeExperienceCard eventSlug={eventSlug} experience={treeOfLife} isPro={isPro} />}
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        <BookTourLink
          url="https://www.getyourguide.com/manama-l151830/manama-al-fateh-mosque-guided-tour-t1457961/?partner_id=HCNITTS&utm_medium=online_publisher"
          label="Book the Al Fateh Mosque tour"
        />
        <BookTourLink
          url="https://www.getyourguide.com/manama-l151830/bahrain-full-day-highlights-tour-manama-desert-tree-of-l-t879741/?partner_id=HCNITTS&utm_medium=online_publisher"
          label="Book the Tree of Life tour"
        />
      </div>

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">How we&apos;d actually sequence it</p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            Bahrain&apos;s 2027 weekend is a Sprint, which genuinely changes which day has real free time — Friday
            carries only one practice session before Sprint Qualifying takes over the afternoon/evening, so it&apos;s
            the one day with an actual free morning. Use it for Bahrain Fort specifically: it&apos;s the richer
            half-day of the four, and it&apos;s closed Mondays, so if your trip doesn&apos;t include a Thursday or
            Friday morning, you may not get a second chance at it. Saturday is the tightest day of the whole
            weekend — Sprint and qualifying both run — so don&apos;t plan anything beyond Manama Souq that morning;
            it&apos;s the one stop short enough to fit around a genuinely packed track schedule. Al Fateh Grand
            Mosque is the easiest to misjudge: it&apos;s closed to non-Muslim visitors on Friday specifically, which
            is exactly the day most visitors have free — plan it for Thursday or over the weekend instead, not the
            day you&apos;d naturally default to.
          </p>
          <p className="text-sm text-[#A3A3A3] leading-7 mb-6">
            The Tree of Life is the one genuinely worth an extra day rather than squeezing into race week at all —
            it sits out near Jebel Dukhan, close to the circuit itself rather than near the other three (all close
            together in or near Manama), so pairing it with a Manama day means real backtracking rather than one
            efficient loop. If you&apos;re staying the Monday after the race, that&apos;s the day to give it — go
            early before the desert heat builds, and don&apos;t treat it as a 20-minute photo stop; there&apos;s
            genuinely nothing else out there, which is most of the point of going.
          </p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            What we wouldn&apos;t do: try to combine Bahrain Fort and the Tree of Life in one day because both are
            &quot;outside the city&quot; — they sit in opposite directions from Manama, and the drive between them
            directly eats the half-day each one actually deserves. If your trip only has one real free morning,
            Bahrain Fort beats the souq for anyone who&apos;s done a city market before; if it&apos;s your first
            Gulf trip and city life itself is the novelty, flip that and take Manama Souq instead.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}

function BookTourLink({ url, label }: { url: string; label: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className="text-xs text-[#AAFF00] hover:text-[#BBFF33] underline"
    >
      {label} -&gt;
    </a>
  );
}
