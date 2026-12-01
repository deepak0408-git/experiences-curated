import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { withReadDbRetry } from "@/lib/db-retry";
import { sportingEvents } from "@/schema/database";
import { and, eq, inArray } from "drizzle-orm";
import { SPOKE_COMPONENTS, SPOKE_METADATA } from "../_hub-and-spoke/spokes/registry";

// Dynamic spoke route for any hub_and_spoke-format event — e.g.
// /event-pack/bahrain-grand-prix/tickets. Only reachable for events with
// packFormat="hub_and_spoke"; every classic event 404s here since it has
// no spoke content registered, which is the correct behaviour (classic
// packs don't have spoke sub-pages at all).
//
// packStatus gate added 1 Dec 2026 — this route previously checked only
// packFormat, not packStatus, so it never matched the main hub page's own
// gate (`page.tsx`'s `inArray(packStatus, ["built_hidden", "live"])`). Any
// event with packFormat="hub_and_spoke" but packStatus="planned"/"building"
// (unreachable via the main hub page, which 404s correctly) was still fully
// reachable here by direct URL, bypassing the exact gate that's supposed to
// hide an unbuilt/wrong-content pack. Caught live on Bahrain GP 2027: its
// hub page correctly 404s with packStatus="building", but
// /event-pack/bahrain-grand-prix/tickets (and every other spoke) still
// served the stale 2026 Malaysia-relocation content directly.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; spoke: string }>;
}): Promise<Metadata> {
  const { slug, spoke } = await params;
  const title = SPOKE_METADATA[slug]?.[spoke];
  return {
    title: title ?? "Event Guide",
    alternates: {
      canonical: `/event-pack/${slug}/${spoke}`,
    },
  };
}

export default async function SpokePage({
  params,
}: {
  params: Promise<{ slug: string; spoke: string }>;
}) {
  const { slug, spoke } = await params;

  const [event] = await withReadDbRetry(
    () =>
      db
        .select({ packFormat: sportingEvents.packFormat })
        .from(sportingEvents)
        .where(and(eq(sportingEvents.slug, slug), inArray(sportingEvents.packStatus, ["built_hidden", "live"])))
        .limit(1),
    { operation: "eventPackSpoke.packFormat" },
  );
  if (!event || event.packFormat !== "hub_and_spoke") notFound();

  const Component = SPOKE_COMPONENTS[slug]?.[spoke];
  if (!Component) notFound();

  return <Component eventSlug={slug} />;
}
