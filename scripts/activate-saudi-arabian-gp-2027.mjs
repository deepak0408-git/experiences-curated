import { config } from "dotenv";
config({ path: ".env.local" });

import postgres from "postgres";
const sql = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });

// Activates Saudi Arabian GP 2027 (isHidden: true -> false), per founder
// direction 10 Dec 2026, to unblock Ticket Intelligence's experience
// links/images (getSeatingData.ts's showExperienceLinks gate reads
// sportingEvents.isHidden directly). Founder explicitly confirmed this is a
// real go-live decision, not just a display fix — event pack itself is not
// yet built (packStatus still "planned", no experiences beyond the 6 Ticket
// Intelligence seat write-ups).

const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40";

// activated_at deliberately backdated to 1 Nov 2026 (not NOW()), per founder
// direction 10 Dec 2026 — avoids the newsletter-new-pack-announcement cron
// treating this as a fresh activation (it fires once an event's activatedAt
// is >=2 days old and newsletterAnnouncedAt is still null); a backdated
// activatedAt satisfies that age check immediately without the cron
// perceiving a "just activated" event worth announcing going forward.
const [result] = await sql`
  UPDATE sporting_events SET is_hidden = false, activated_at = '2026-11-01T00:00:00Z' WHERE id = ${EVENT_ID}
  RETURNING id, name, slug, is_hidden, pack_status, activated_at
`;
console.log("✓ Activated:", result);

await sql.end();
