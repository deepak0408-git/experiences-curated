import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";

const SPOKE_ID = "weather";

// Real content sourced from the seeded "Weather Guide — What March in
// Jeddah Actually Feels Like" experience's own research (FIA official
// weather reports, Williams F1/Formula1.com weather previews, gpfans.com/
// khelnow.com race-weekend forecast coverage). Built 13 Dec 2026. Uses the
// skill's standing AccuWeather 10-day forecast rule (confirmed location
// code 299429).
export default async function WeatherSpoke({ eventSlug }: { eventSlug: string }) {
  const { linkedExperiences, event } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const weatherGuide = linkedExperiences.find((e) => e.slug.includes("saudi-gp-weather-guide-march-jeddah-"));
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
      eventName="Saudi Arabian Grand Prix"
      status="public"
      h1={`Jeddah in ${month} — hot afternoons, a genuinely comfortable night race`}
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Jeddah&apos;s desert climate makes the race&apos;s night format a genuine practical choice, not just
        spectacle — the real planning trap isn&apos;t the race itself, it&apos;s the daytime stretch before it, if
        your arrival or any daytime activity falls in the afternoon heat.
      </p>

      <div className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">The day-to-night swing is the real story</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          Track temperatures in afternoon sessions hit 35-40°C+, dropping to a genuinely comfortable 22-29°C air
          temperature by the time the main race starts after dark. Don&apos;t assume the evening race conditions
          mirror the daytime heat — pack for arrival and any daytime activity separately from the race itself.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">What to actually pack</p>
      <div className="flex flex-col gap-2 mb-8">
        <PackRow label="Sun protection for daytime" value="Sunscreen, a hat, and light, breathable clothing for any daytime arrival or support-race sessions — track temperatures genuinely hit 35-40°C+ in the afternoon." />
        <PackRow label="A light layer for after dark" value="Once the sun goes down, air temperature drops to a genuinely comfortable 22-29°C — expect to need little more than a light layer once the main race starts." />
        <PackRow label="Comfortable shoes" value="Grandstand-to-gate walking, Al-Balad's uneven old-town streets, and standing for long stretches around General Admission all add up — this isn't a circuit to break in new shoes at." />
        <PackRow label="Ear defenders" value="A street circuit means the cars are genuinely close at several stands — worth packing proper ear defenders or earplugs rather than relying on the venue to provide them." />
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">On rain</p>
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Jeddah&apos;s annual rainfall is low enough (around 53.5mm across the whole year) that weather delay simply
        isn&apos;t a realistic planning risk here, unlike at several European rounds — pack for heat management, not
        rain.
      </p>

      {weatherGuide?.insiderTips?.[0] && (
        <p className="text-sm text-[#A3A3A3] leading-7 mb-8">{weatherGuide.insiderTips[0]}</p>
      )}

      <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-5">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">Check closer to your trip</p>
        <p className="text-sm text-[#A3A3A3] leading-6 mb-3">
          The figures above are seasonal patterns from recent editions, not a forecast — for the real conditions on
          your actual travel dates, check a live 10-day forecast once you&apos;re within range of race weekend.
        </p>
        <a
          href="https://www.accuweather.com/en/sa/jeddah/299429/10-day-weather-forecast/299429"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-xs text-[#AAFF00] hover:text-[#BBFF33] underline"
        >
          Jeddah 10-day forecast on AccuWeather →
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
