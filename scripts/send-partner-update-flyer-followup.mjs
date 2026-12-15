import { config } from "dotenv";
config({ path: ".env.local" });

import { readFileSync } from "fs";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const SUBJECT = "Exploring a collaboration — Experiences | Curated update";

const FLYER_PATH = "Experiences_Curated_Sports_Travel_Planning_And_Intelligence.pdf";
const flyerBuffer = readFileSync(FLYER_PATH);

function buildBody() {
  return `
    <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:40px 24px;background:#0A0A0A">
      <p style="font-size:10px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;color:#AAFF00;margin-bottom:28px">Experiences | Curated</p>

      <p style="font-size:14px;color:#A3A3A3;line-height:1.6">Hi there,</p>

      <p style="font-size:14px;color:#A3A3A3;line-height:1.6">We reached out a little while back to introduce Experiences | Curated — at the time we were focused on curated experience guides for major sporting events. Wanted to follow up with where things stand now, because the platform has grown a lot since that first conversation.</p>

      <p style="font-size:14px;color:#ffffff;font-weight:900;margin-top:24px;margin-bottom:8px">We're now a full travel planning and intelligence platform for sports travel</p>

      <p style="font-size:14px;color:#A3A3A3;line-height:1.6">That now includes:</p>

      <p style="font-size:14px;color:#A3A3A3;line-height:1.6;margin-bottom:4px"><span style="color:#AAFF00;font-weight:900">→</span> An <strong style="color:#ffffff">F1 travel planning cockpit</strong> — trip intelligence and ticket intelligence tools purpose-built for Grand Prix travel</p>
      <p style="font-size:14px;color:#A3A3A3;line-height:1.6;margin-bottom:4px"><span style="color:#AAFF00;font-weight:900">→</span> A <strong style="color:#ffffff">tennis travel planning cockpit</strong> — the same depth of planning intelligence, built for Grand Slam and tour travel</p>
      <p style="font-size:14px;color:#A3A3A3;line-height:1.6;margin-bottom:4px"><span style="color:#AAFF00;font-weight:900">→</span> A genuine <strong style="color:#ffffff">end-to-end ecosystem</strong> for sports travel — from destination research and cost planning through to curated on-the-ground experiences and trip boards</p>

      <p style="font-size:14px;color:#A3A3A3;line-height:1.6">In short: what started as event guides is now a much broader layer of planning intelligence sitting underneath sports travel — the kind of thing we think could plug directly into what you already offer travellers.</p>

      <p style="font-size:14px;color:#A3A3A3;line-height:1.6">Our focus remains firmly on F1, tennis, cricket and golf — we're going deeper on these sports rather than spreading wide, which is part of why we think there's a real fit with the travel you already run.</p>

      <p style="font-size:14px;color:#A3A3A3;line-height:1.6">I've attached a short flyer that lays out the platform as it stands today — have a look when you get a chance.</p>

      <p style="font-size:14px;color:#A3A3A3;line-height:1.6">We'd genuinely like to explore a collaboration between us — whether that's content, referrals, or something more structured. Open to whatever makes sense on your side. Would you be open to a short call to talk through it?</p>

      <a href="mailto:hello@experiences-curated.com?subject=Re%3A%20Collaboration%20with%20Experiences%20%7C%20Curated" style="display:inline-block;margin-top:16px;padding:10px 20px;background:#AAFF00;color:#000;font-size:13px;font-weight:900;text-decoration:none;border-radius:2px">Reply to set up a call →</a>

      <p style="font-size:14px;color:#ffffff;font-weight:900;margin-top:32px">Looking forward to hearing from you.</p>

      <p style="font-size:11px;color:#6A6A6A;margin-top:24px">Experiences | Curated — experiences-curated.com</p>
    </div>
  `;
}

const recipients = [
  { company: "Gulliver's Sports Travel", to: "info@gulliversportstravel.co.uk" },
  { company: "BAC Sport", to: "hello@bacsport.co.uk" },
  { company: "Global Sports Travel", to: "hello@globalsports.travel" },
  { company: "Sport Tours Australia", to: "premium@sporttours.com.au" },
  { company: "SA Sports Tours", to: "info@sasportstours.co.za" },
  { company: "Follow On Tours", to: "hello@followontours.com" },
  { company: "Champions Travel", to: "sales@champions-travel.com" },
  { company: "Cutting Edge", to: "sales@cuttingedgein.com" },
  { company: "Dream Team Sports Tours", to: "info@dreamteamsportstours.com" },
  { company: "Roadtrips", to: "info@roadtrips.com" },
  { company: "GoIndiaHoliday", to: "info@goindiaholiday.net" },
  { company: "Vishwa Vihar Holidays", to: "smile@vishwaviharholidays.com" },
  { company: "Sports Net Holidays", to: "travel@sportsnetholidays.com" },
  { company: "World Sports Travels", to: "mehul@worldsportstravels.in" },
  { company: "Elegant Resorts", to: "enquiries@elegantresorts.co.uk" },
  { company: "Discovery Holidays", to: "info@discoveryholidays.in" },
  { company: "Beyond the Castle Travel", to: "info@beyondthecastletravel.com" },
  { company: "Cassidy Travel", to: "sports@cassidytravel.ie" },
  { company: "Celtic Horizon Tours", to: "info@celtichorizontours.com" },
  { company: "Bharat Army", to: "helpme@batravel.com" },
  { company: "TraveloSports", to: "info@travelosports.com" },
  { company: "GoSportTravel", to: "info@gosporttravel.com" },
];

// Standing rule: never send without an explicit test copy to the founder's own
// inbox first, and never send to the real list without explicit approval of
// this exact draft + this exact recipient list. TEST_MODE defaults to true —
// must be deliberately overridden to send to the real list.
const TEST_MODE = process.env.OUTREACH_TEST_MODE !== "false";
const TEST_RECIPIENT = "deepak0408@gmail.com";

const targets = TEST_MODE
  ? [{ company: recipients[0].company, to: TEST_RECIPIENT }]
  : recipients;

let sent = 0;
for (const r of targets) {
  try {
    await resend.emails.send({
      from: "Experiences | Curated <hello@experiences-curated.com>",
      to: r.to,
      subject: SUBJECT,
      html: buildBody(),
      attachments: [
        {
          filename: "Experiences-Curated-Sports-Travel-Planning-and-Intelligence.pdf",
          content: flyerBuffer.toString("base64"),
        },
      ],
    });
    console.log(`✓ Sent (${TEST_MODE ? "TEST" : "LIVE"}) to ${r.to} — ${r.company}`);
    sent++;
  } catch (err) {
    console.error(`✗ Failed to send to ${r.to}:`, err.message);
  }
}

console.log(`\nDone — sent: ${sent} / ${targets.length}${TEST_MODE ? " (TEST MODE — set OUTREACH_TEST_MODE=false to send to the real list)" : ""}`);
