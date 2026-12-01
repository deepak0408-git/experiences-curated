import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { eq } from "drizzle-orm";
import { sportingEvents } from "../schema/database.ts";

// Immediate fix, 1 Dec 2026 — founder caught this live via the /calendar
// page: Bahrain GP 2027's rolled-over row still had isHidden: false /
// packStatus: live carried over unchanged from the 2026 Malaysia edition,
// so Calendar's "See the full guide" linked straight to a public
// /event-pack/bahrain-grand-prix page that is still built entirely from
// the Malaysia edition's 12 hub-and-spoke spoke files (KL hotels, Sepang
// arrival/transit, Genting/Putrajaya day trips, etc.) — and now shows ZERO
// experiences on top of that, since all 16 Malaysia experiences were
// unlinked earlier this session (rollover-event-into-next-year skill §3).
// That combination is worse than before the rollover started.
//
// Hiding now stops public/Calendar visibility. The real fix — rebuilding
// all 12 spoke files for the actual Bahrain/Sakhir venue (skill §4a,
// explicitly deferred this session per founder instruction) plus a real
// experience list (experience-researcher) — is separate, later work.
// Re-activate (isHidden: false) only once that real content exists.
const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const BAHRAIN_GP_ID = "07e23597-720b-41e1-b8ff-419e004307ee";

const [before] = await db.select({ isHidden: sportingEvents.isHidden, packStatus: sportingEvents.packStatus }).from(sportingEvents).where(eq(sportingEvents.id, BAHRAIN_GP_ID));
console.log("Before:", before);

const [after] = await db
  .update(sportingEvents)
  .set({
    isHidden: true,
    packStatus: "building",
    updatedAt: new Date(),
  })
  .where(eq(sportingEvents.id, BAHRAIN_GP_ID))
  .returning({ isHidden: sportingEvents.isHidden, packStatus: sportingEvents.packStatus });

console.log("After:", after);

await client.end();
