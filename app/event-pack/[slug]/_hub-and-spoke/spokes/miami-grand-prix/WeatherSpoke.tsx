import { getSpokeData, getSpokeImage, getSpokesForEvent, getPurchaseStatus } from "../../_lib/getSpokeData";
import SpokeShell from "../../_components/SpokeShell";
import SpokeExperienceCard from "../../_components/SpokeExperienceCard";

const SPOKE_ID = "weather";

export default async function WeatherSpoke({ eventSlug }: { eventSlug: string }) {
  const { event, linkedExperiences } = await getSpokeData(eventSlug);
  const spoke = getSpokesForEvent(eventSlug).find((s) => s.id === SPOKE_ID)!;
  const heroImageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
  const { hasPurchased, justPurchased, isPro } = await getPurchaseStatus(eventSlug, event.id, event.isHidden);
  const isUnlocked = hasPurchased;

  const weather = linkedExperiences.find((e) => e.slug.includes("miami-gp-weather-"));

  return (
    <SpokeShell
      eventSlug={eventSlug}
      eventId={event.id}
      eventCurrency={event.packCurrency}
      eventSport={event.sport}
      spokeId={SPOKE_ID}
      justPurchased={justPurchased}
      eventName="Miami Grand Prix"
      status="public"
      h1="Hot, humid, and sitting right on the seam between dry season and Miami's first real storms"
      question={spoke.question}
      heroImageUrl={heroImageUrl}
      isUnlocked={isUnlocked}
    >
      <p className="text-sm text-[#A3A3A3] leading-7 mb-8">
        Race weekend, 30 April – 2 May, falls right at the boundary between Miami&apos;s dry season and the start
        of its wet one. Daytime highs typically run 83-88°F (28-31°C), with overnight lows only dropping into the
        low-to-mid 70s — there&apos;s no real cool-down at any point across the weekend. Humidity climbs through
        this stretch of the calendar, and that humidity is what actually makes the heat feel harder than the
        thermometer number suggests.
      </p>

      <div className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-5 mb-8">
        <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">The real risk: a brief, sharp afternoon storm</p>
        <p className="text-sm text-[#A3A3A3] leading-6">
          Plan for the possibility of a brief, intense thunderstorm on any of the three days, even if the morning
          looks completely clear. These storms tend to roll in fast, drop heavy rain for 20-40 minutes, and clear
          out again — exactly the pattern that catches people who assumed a sunny start meant a sunny day.
        </p>
      </div>

      <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">What to pack</p>
      <div className="flex flex-col gap-2 mb-8">
        <PackRow label="Sun protection" value="High-SPF sunscreen, reapplied through the day — humidity and sweat break it down faster than in a dry climate" />
        <PackRow label="Rain gear" value="A compact poncho or rain jacket, not a large umbrella — oversized umbrellas are restricted at circuit gates" />
        <PackRow label="Hydration" value="A refillable bottle — most grandstands cap bottle size at the gate, so plan to refill rather than bring one large container" />
        <PackRow label="Footwear" value="Something you can stand in for hours — Campus Pass (GA) is standing/roaming, and even grandstand seats mean long periods in direct sun" />
      </div>

      {weather && (
        <div className="mb-8">
          <SpokeExperienceCard eventSlug={eventSlug} experience={weather} isPro={isPro} />
        </div>
      )}

      <a
        href="https://www.accuweather.com/en/us/miami/33128/10-day-weather-forecast/347936"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center px-4 py-2 rounded-sm border border-[#AAFF00] text-[#AAFF00] text-xs font-black hover:bg-[#AAFF00] hover:text-black transition-colors"
      >
        Check the live 10-day forecast →
      </a>

      {isUnlocked && (
        <div className="mt-10 pt-10 border-t border-[#2A2A2A]">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-2">What we&apos;d actually do</p>
          <p className="text-sm text-[#A3A3A3] leading-7">
            Check your specific grandstand&apos;s coverage before race day, not just the general forecast — Miami&apos;s
            stands range from mostly-covered to fully open-air, and that detail matters more here than at almost
            any other circuit on the calendar given how fast an afternoon storm can roll in. If you&apos;re in
            Campus Pass or an uncovered grandstand row, build a mid-session break into your plan — Hard Rock
            Stadium&apos;s own structure and the West Campus area offer the most shade if you need to step out of
            direct sun.
          </p>
        </div>
      )}
    </SpokeShell>
  );
}

function PackRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] px-4 py-3">
      <p className="text-sm font-bold text-white mb-0.5">{label}</p>
      <p className="text-sm text-[#A3A3A3] leading-6">{value}</p>
    </div>
  );
}
