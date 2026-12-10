import "server-only";
import { db } from "@/lib/db";
import { withReadDbRetry } from "@/lib/db-retry";
import {
  sportingEvents,
  tennisTicketIntelligenceEditionStatus,
  tennisTicketIntelligenceOptions,
} from "@/schema/database";
import { eq, and, gte, asc, inArray } from "drizzle-orm";

export type CockpitEvent = {
  id: string;
  slug: string;
  name: string;
  startDate: string;
  endDate: string;
  venueName: string | null;
  heroImageUrl: string | null;
  // Event Guide is "available" (linkable) once packStatus is built_hidden/
  // live and isHidden is false — same eligibility rule the homepage "On the
  // Calendar" section and F1's getCockpitEvents.ts already use.
  eventGuideAvailable: boolean;
  // Unlike F1 (a bare circuit_seating_profile existence check), tennis
  // Ticket Intelligence is fail-closed behind an edition-activation +
  // editorial-ratification gate (tennisTicketIntelligenceEditionStatus).
  // Reuses hasTennisTicketIntelligence() directly rather than
  // re-implementing that gate here — skipping it would let an unratified/
  // un-activated event's quiz surface as "available" from the Cockpit,
  // bypassing the gate the Ticket Intelligence route itself enforces.
  ticketIntelligenceAvailable: boolean;
};

// Shared source for every Cockpit surface that needs "the current list of
// real tennis events" (event selector modal, Next on the Calendar section)
// — never a static/hardcoded list.
export async function getCockpitTennisEvents(): Promise<CockpitEvent[]> {
  const today = new Date().toISOString().split("T")[0];

  const rows = await withReadDbRetry(
    () =>
      db
        .select({
          id: sportingEvents.id,
          slug: sportingEvents.slug,
          name: sportingEvents.name,
          startDate: sportingEvents.startDate,
          endDate: sportingEvents.endDate,
          venueName: sportingEvents.venueName,
          heroImageUrl: sportingEvents.heroImageUrl,
          packStatus: sportingEvents.packStatus,
          isHidden: sportingEvents.isHidden,
          editionYear: sportingEvents.editionYear,
        })
        .from(sportingEvents)
        .where(and(eq(sportingEvents.sport, "tennis"), gte(sportingEvents.endDate, today)))
        .orderBy(asc(sportingEvents.startDate)),
    { operation: "getCockpitTennisEvents.rows" },
  );

  if (rows.length === 0) return [];

  const eventIds = rows.map((r) => r.id);

  // Batched replacement for per-row hasTennisTicketIntelligence() calls —
  // same gate logic (edition-status match + catalogueRatified + at least one
  // option row), just evaluated in-memory against two bulk-fetched lookups
  // instead of 2 queries per event (was causing an N+1 flagged by Sentry on
  // the homepage, JAVASCRIPT-NEXTJS-90, 10 Dec 2026). Reads still go
  // straight to Postgres on every call, same as before — no unstable_cache/
  // revalidateTag introduced here (see getSpokeData.ts's "Uncached 24 Nov
  // 2026" comment for why that mechanism was abandoned as unreliable).
  const editionStatusRows = await withReadDbRetry(
    () =>
      db
        .select()
        .from(tennisTicketIntelligenceEditionStatus)
        .where(inArray(tennisTicketIntelligenceEditionStatus.sportingEventId, eventIds)),
    { operation: "getCockpitTennisEvents.editionStatus" },
  );
  const editionStatusByEventId = new Map(editionStatusRows.map((s) => [s.sportingEventId, s]));

  const optionRows = await withReadDbRetry(
    () =>
      db
        .selectDistinct({ sportingEventId: tennisTicketIntelligenceOptions.sportingEventId })
        .from(tennisTicketIntelligenceOptions)
        .where(inArray(tennisTicketIntelligenceOptions.sportingEventId, eventIds)),
    { operation: "getCockpitTennisEvents.optionsCheck" },
  );
  const eventIdsWithOptions = new Set(optionRows.map((o) => o.sportingEventId));

  return rows.map((r) => {
    const editionStatus = editionStatusByEventId.get(r.id);
    const isPubliclyAvailable =
      !!editionStatus &&
      editionStatus.reviewedEditionYear === r.editionYear &&
      editionStatus.activatedAt !== null &&
      editionStatus.catalogueRatified === true;

    return {
      id: r.id,
      slug: r.slug,
      name: r.name,
      startDate: r.startDate,
      endDate: r.endDate,
      venueName: r.venueName,
      heroImageUrl: r.heroImageUrl,
      eventGuideAvailable: r.packStatus === "built_hidden" || r.packStatus === "live" ? !r.isHidden : false,
      ticketIntelligenceAvailable: isPubliclyAvailable && eventIdsWithOptions.has(r.id),
    };
  });
}

// "Next on the Calendar" shows the next 4 events in chronological order,
// already filtered to end-date-in-future by getCockpitTennisEvents()'s
// query. The event selector modal uses the full unsliced list directly.
export function getNextFourTennisEvents(events: CockpitEvent[]): CockpitEvent[] {
  return events.slice(0, 4);
}
