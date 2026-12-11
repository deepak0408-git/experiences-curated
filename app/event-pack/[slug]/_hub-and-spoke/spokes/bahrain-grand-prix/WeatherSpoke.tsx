import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";

const SPOKE_ID = "weather";

// Rebuilt from scratch 3 Dec 2026 — the previous content here was stale
// Sepang/Malaysia (October monsoon, 2009 red-flagged race, weather.com link
// pointing at a Malaysian coordinate). Real content sourced from the
// seeded "Weather Guide — March in Sakhir" experience's own research:
// Bahrain Intl Airport + Bahrain Intl Circuit March readings, the real
// day/night swing (the genuine planning trap here, not rain or heat).
export default async function WeatherSpoke({ eventSlug }: { eventSlug: string }) {
  const { linkedExperiences, event } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const weatherGuide = linkedExperiences.find((e) => e.slug.includes("weather-guide-march-sakhir-bahrain-gp-"));
  const { hasPurchased, justPurchased } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;

  const month = new Date(event.startDate).toLocaleDateString("en-GB", { month: "long" });

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      eventName="Bahrain Grand Prix"
      status="public"
      h1={`Sakhir in ${month} — warm days, a real cold snap after dark`}
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        March in Sakhir is one of the more forgiving windows on the whole F1 calendar — genuinely warm, not yet into
        the brutal Gulf summer heat that makes outdoor race weekends elsewhere in the region a real endurance test.
        The real planning trap isn&apos;t heat or rain, it&apos;s the swing between a warm afternoon and a
        genuinely cold desert night.
      </p>

      <div className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">The day-to-night swing is the real story</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          Daytime highs through the month typically run from the low-to-mid 20s°C up into the low 30s°C on the
          hottest days — most race weekends sit well below that ceiling, a comfortable, dry heat rather than
          anything approaching summer conditions. Nights cool significantly once the sun goes down, with typical
          lows in the high teens Celsius — the circuit itself has recorded genuinely cold nights that beat nearby
          airport readings, with one March reading at the circuit coming in at 12.9°C. With Bahrain running as a
          Sprint weekend, that&apos;s a Saturday afternoon Sprint (3:00pm local) followed by Qualifying that same
          evening (7:00pm local), and a Sunday race starting at 6:00pm local that will run well into the cooler
          evening hours — pack for a genuinely wide temperature range across a single day, not one "Bahrain is
          hot" assumption.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">What to actually pack</p>
      <div className="flex flex-col gap-2 mb-8">
        <PackRow label="Layers you can add after dark" value="A warm-weather outfit alone isn't enough — bring something to layer on once the sun goes down, especially for a Friday evening session or the walk back to transport after dark." />
        <PackRow label="Sun protection for daytime" value="Sunscreen and a hat — daytime sessions sit in genuine, direct desert sun even at a comfortable temperature." />
        <PackRow label="Light, breathable clothing for the day" value="Daytime heat is real even on a mild March day — think layered trip, not one fixed outfit for all three days." />
        <PackRow label="A compact rain layer, just in case" value="Rain is a minor factor here, not a real planning risk — but a brief shower during a session is a real possibility even in a dry month." />
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">On rain</p>
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Sources differ on the exact average for the month — some put the figure below 10mm, others closer to
        18mm across roughly 5 days with any rain at all — so treat &quot;light, occasional rain, rarely
        disruptive&quot; as the honest takeaway rather than a precise number to plan around. When it does fall,
        it&apos;s typically brief rather than a sustained washout.
      </p>

      {weatherGuide?.insiderTips?.[0] && (
        <p className="text-sm text-[#A3A3A3] leading-7 mb-8">{weatherGuide.insiderTips[0]}</p>
      )}

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Check closer to your trip</p>
        <p className="text-sm text-[#A3A3A3] leading-6 mb-3">
          The figures above are March climate averages, not a forecast — for the real conditions on your actual
          travel dates, check a live 10-day forecast once you&apos;re within range of race weekend.
        </p>
        <a
          href="https://weather.metoffice.gov.uk/forecast/theuj6yef"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-xs text-[#AAFF00] hover:text-[#BBFF33] underline"
        >
          Sakhir 10-day forecast on the Met Office →
        </a>
      </div>

      {isUnlocked && weatherGuide?.whatToAvoid && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What we&apos;d actually watch for</p>
          <p className="text-sm text-[#A3A3A3] leading-7">{weatherGuide.whatToAvoid}</p>
        </div>
      )}
    </SpokeShell>
  );
}

function PackRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4">
      <p className="text-sm font-bold text-white mb-1">{label}</p>
      <p className="text-sm text-[#A3A3A3] leading-6">{value}</p>
    </div>
  );
}
