import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

// Lusail Hill Lounge — whyItsSpecial + practicalInfo.howToBook
{
  const id = "c84fa5f9-4e60-4eb4-ab42-b8f03ceddae5";
  const [row] = await db.select({ whyItsSpecial: experiences.whyItsSpecial, practicalInfo: experiences.practicalInfo }).from(experiences).where(eq(experiences.id, id));
  let why = row.whyItsSpecial;
  let info = { ...row.practicalInfo };
  if (why?.includes("is already sold out for 2026. For anyone who wanted the Lusail Hill vantage point")) {
    why = why.replace(
      "is already sold out for 2026. For anyone who wanted the Lusail Hill vantage point",
      "tends to sell out well ahead of race week each year. For anyone who wants the Lusail Hill vantage point"
    );
    console.log("✓ Fixed whyItsSpecial");
  }
  if (info.howToBook?.includes("running approx. £3,449pp / US$4,300+ for 2025's package; expect 2026 to track similarly, confirm exact figure at inquiry")) {
    info.howToBook = info.howToBook.replace(
      "running approx. £3,449pp / US$4,300+ for 2025's package; expect 2026 to track similarly, confirm exact figure at inquiry",
      "running approx. £3,449pp / US$4,300+ in recent editions; confirm the exact current-year figure at inquiry"
    );
    console.log("✓ Fixed howToBook");
  }
  await db.update(experiences).set({ whyItsSpecial: why, practicalInfo: info }).where(eq(experiences.id, id));
}

// Where to Sit — Grandstand & Ticket Guide — bookingMethod (lookup by title)
{
  const rows = await db.select({ id: experiences.id, title: experiences.title, practicalInfo: experiences.practicalInfo }).from(experiences);
  const row = rows.find(r => r.title === "Where to Sit — Grandstand & Ticket Guide");
  if (row) {
    const info = { ...row.practicalInfo };
    if (info.bookingMethod?.includes("Most tiers still open as of Sep 2026 except General Admission and one Main Grandstand section, both sold out.")) {
      info.bookingMethod = info.bookingMethod.replace(
        "Most tiers still open as of Sep 2026 except General Admission and one Main Grandstand section, both sold out.",
        "Availability varies by tier and typically tightens as race week approaches — General Admission and some Main Grandstand sections have sold out early in past editions."
      );
      await db.update(experiences).set({ practicalInfo: info }).where(eq(experiences.id, row.id));
      console.log("✓ Fixed Where to Sit bookingMethod");
    } else {
      console.log("⚠ Where to Sit: pattern not found");
    }
  }

  const row2 = rows.find(r => r.title === "Paddock Club & Champions Club");
  if (row2) {
    const info2 = { ...row2.practicalInfo };
    if (info2.bookingMethod?.includes("Paddock Club sold out as of September 2026 — inquire on the waitlist or check resale.")) {
      info2.bookingMethod = info2.bookingMethod.replace(
        "Paddock Club sold out as of September 2026 — inquire on the waitlist or check resale.",
        "Paddock Club has sold out well ahead of race week in past editions — inquire on the waitlist or check resale if the current edition shows sold out."
      );
      await db.update(experiences).set({ practicalInfo: info2 }).where(eq(experiences.id, row2.id));
      console.log("✓ Fixed Paddock Club bookingMethod");
    } else {
      console.log("⚠ Paddock Club bookingMethod: pattern not found");
    }
  }

  const row3 = rows.find(r => r.title === "General Admission — Lusail Hill");
  if (row3) {
    const info3 = { ...row3.practicalInfo };
    if (info3.bookingMethod?.includes("It sold out on the official platform by late August 2026 for the 2026 race; check the official site directly for any releases")) {
      info3.bookingMethod = info3.bookingMethod.replace(
        "It sold out on the official platform by late August 2026 for the 2026 race; check the official site directly for any releases",
        "It has sold out on the official platform well ahead of race week in past editions; check the official site directly for any releases"
      );
      await db.update(experiences).set({ practicalInfo: info3 }).where(eq(experiences.id, row3.id));
      console.log("✓ Fixed General Admission bookingMethod");
    } else {
      console.log("⚠ General Admission bookingMethod: pattern not found");
    }
  }
}

await client.end();
