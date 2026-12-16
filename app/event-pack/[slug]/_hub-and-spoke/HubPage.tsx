import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import HomepageNav from "@/app/_components/HomepageNav";
import PostHogPageContext from "@/app/_components/PostHogPageContext";
import JourneyMap from "@/app/_components/JourneyMap";
import { getSpokeData, getLiveEventEndDate, getSpokesForEvent, getSpokeImage, getPurchaseStatus, isSpokeUnlocked, MINI_PACK_PRODUCT_TYPE_BY_SPOKE } from "./_lib/getSpokeData";
import { getPackPricing } from "./_lib/packPricing";
import { getMiniPackPricing } from "@/lib/packPricing";

// Mini-packs pilot — one short (<10 word) description per guide, shown on
// the "Or just what you need" cards below. Same 3 spoke ids across every
// piloted event, so this is generic rather than per-event.
const MINI_PACK_DESCRIPTION: Record<"tickets" | "hotels" | "itinerary", string> = {
  tickets: "Which grandstand to buy, and where to buy it",
  hotels: "Where to stay, and which area actually suits you",
  itinerary: "The full hour-by-hour shape of the trip",
};

// Ticket Intelligence — standalone $10 quiz+scoring tool, NOT a pack spoke
// (see app/ticket-intelligence/[slug]/page.tsx). Deliberately kept OUT of
// MINI_PACK_PRICING/MiniPackSpokeId above: those are tightly typed around 3
// real gated spoke pages with inline DodoCheckout on this hub page itself,
// while Ticket Intelligence's entire quiz → paywall → checkout → result
// flow lives in its own app. This card matches the mini-guide cards'
// visual style but links OUT to the quiz rather than checking out here.
// Whether to show it is data-driven (hasTicketIntelligence — does this
// event have any circuit_seating_profile rows?), NOT a hardcoded per-slug
// Set — fixed 26 Sep 2026, the day after the pilot (Brazilian GP), once it
// was clear this needed to scale to every F1 event without a code change
// per event. See feedback_avoid_hardcoded_per_entity_tables memory.
import { hasTicketIntelligence } from "@/app/ticket-intelligence/[slug]/_lib/getSeatingData";

// Tennis Ticket Intelligence — same "Find your seat" card pattern as F1's
// Ticket Intelligence above, but gated by hasTennisTicketIntelligence
// (tennis_ticket_intelligence_options rows AND the edition-activation +
// catalogue-ratification gate), not just row existence — see that
// function's own comment for why tennis needs the extra check F1 doesn't.
// Data-driven by event.sport + event.id, never a hardcoded per-slug Set —
// lights up automatically for any tennis event once seeded and activated.
import { hasTennisTicketIntelligence } from "@/app/ticket-intelligence/tennis/[slug]/_lib/getTennisOptionsData";

import { STATUS_LABEL, MINI_PACK_LABEL_BY_PRODUCT_TYPE, MINI_PACK_UNLOCK_DESCRIPTION_BY_PRODUCT_TYPE } from "./_components/SpokeShell";
import DodoCheckout from "../_components/DodoCheckout";
import LocalCurrencyHint from "../_components/LocalCurrencyHint";
import FavouriteToggle from "../_components/FavouriteToggle";
import ShareGuideButton from "../_components/ShareGuideButton";
import RateGuideButton from "../_components/RateGuideButton";
import AskCuratorForm from "../_components/AskCuratorForm";
import HubPackDownload from "./_components/HubPackDownload";
import EventTestimonial from "./_components/EventTestimonial";
import EventEndedBanner from "../_components/EventEndedBanner";
import { isEventPackSaved, getMyEventPackRating } from "../actions";
import { getArticlesForEvent } from "@/lib/queries/blog";
import { PDF_CONTENT_BY_EVENT } from "@/app/api/pack/pdf-hub/pdfContentRegistry";

// Hub index for any hub_and_spoke-format event, rendered from
// app/event-pack/[slug]/page.tsx when event.packFormat === "hub_and_spoke".
// Masthead/nav markup deliberately matches the classic pack's masthead
// (same file, ~line 636) exactly — same HomepageNav (no overlay), same
// hero height/gradient, same pill/title/date sizing — so the two pack
// formats read as one continuous product, not two different sites.
// Filmstrip picks and intro copy stay per-event (real atmosphere/context,
// not generic) — see FILMSTRIP_SLUGS_BY_EVENT and INTRO_BY_EVENT below.
const SPORT_LABELS: Record<string, string> = {
  tennis: "Tennis",
  cricket: "Cricket",
  football: "Football",
  rugby: "Rugby",
  golf: "Golf",
  formula_one: "Formula 1",
  cycling: "Cycling",
  athletics: "Athletics",
  other: "Sport",
};

const FILMSTRIP_SLUGS_BY_EVENT: Record<string, string[]> = {
  "bahrain-grand-prix": [
    "main-grandstand-sepang-start-finish",
    "f1-paddock-club-sepang-hospitality",
    "malaysia-f1-fans-nostalgia-2026-return",
    "petronas-twin-towers-kl-skybridge",
  ],
  "singapore-grand-prix": [
    "singapore-gp-turn1-grandstand",
    "singapore-gp-padang-stage-concerts",
    "singapore-gp-gardens-by-the-bay",
    "singapore-gp-waterfront-walk",
  ],
};

// "Quick Reference" — the classic pack's factual lookup table (address,
// official site, transport, emergencies). Added to the hub 1 Aug 2026 as a
// compact fact strip, same position as the classic pack (right after The
// Brief). address/ticketingUrl pull from the real event record where
// possible (see below); emergency numbers and hospital are real, sourced
// facts for the Sepang/KLIA area, not invented — see reference memory.
// Exported (27 Aug 2026) so the Travel Brief PDF route
// (app/api/pack/pdf-hub/route.ts) can reuse this table directly instead of
// hand-duplicating it — avoids the exact drift risk flagged in classic
// pack's PACK_EDITORIAL, which exists as two separately-maintained copies
// (PackView.tsx and lib/pack-content.ts).
export const QUICK_REFERENCE_BY_EVENT: Record<string, Array<{ label: string; value: string; href?: string; linkLabel?: string }>> = {
  // Added as part of the classic->hub-and-spoke migration, 12 Oct 2026, per
  // migrate-from-classic-to-hub-spoke skill 4d. Sourced from the event
  // row's own preTripBriefLines content and lib/pack-content.ts's existing
  // localInfo table for this event.
  // Added as part of the classic->hub-and-spoke migration + 2026->2027
  // rollover, 16 Oct 2026. Real facts sourced from F1's official 2027
  // calendar (no sprint marker for Hungary — confirmed standard weekend),
  // this event's own existing pre-trip-brief/localInfo content, the
  // Ticket Intelligence build (gate/bag policy), and hungaroring.hu's
  // official 2026 FAQ.
  "hungarian-grand-prix": [
    { label: "Weekend format", value: "2027 runs the standard weekend format, confirmed — no sprint session on F1's official 2027 calendar for Hungary. Two practice sessions Friday (1:30pm and 5:00pm local), final practice (12:30pm local) and qualifying (4:00pm local) Saturday, race Sunday (3:00pm local). Confirmed dates: 30 July - 1 August 2027." },
    { label: "Gate times", value: "Gates open 7:30am on Friday, Saturday, and Sunday. Closing times run later Friday/Saturday (19:30) than Sunday (20:00)." },
    { label: "Bag policy", value: "20 litres maximum per bag, including any camera and its accessories. Glass items, cool boxes, and cooking/camping chairs are banned. No bag storage at the gates." },
    { label: "Payment", value: "Fully cashless — load cash onto a Festipay card at the gate if you don't want to use a bank card directly; unused balance refunds fee-free at the end of the weekend." },
    { label: "Weather", value: "Late July regularly pushes past 30°C, with afternoon storms that can arrive without much warning.", href: "https://www.accuweather.com/en/hu/budapest/187423/10-day-weather-forecast/187423", linkLabel: "AccuWeather forecast" },
    { label: "Getting to the circuit", value: "M2 metro to Örs vezér tere, then HÉV suburban rail toward Kerepes, then a free shuttle bus to Gate 3. Standard BKK public transport ticket covers the metro and HÉV legs." },
    { label: "Emergencies", value: "Emergency services: 112 · Nearest major hospital: Péterfy Sándor Utcai Hospital and Trauma Center, Péterfy Sándor utca 8-20, Budapest" },
  ],
  "belgian-grand-prix": [
    { label: "Weekend format", value: "2027 runs the standard weekend format, confirmed, no sprint session, two practice sessions Friday (1:30pm and 5:00pm local), final practice (12:30pm local) and qualifying (4:00pm local) Saturday, race Sunday (3:00pm local). Confirmed dates: 23-25 July 2027." },
    { label: "Gate times", value: "Gates from around 06:00 on each race day. Check the official Formula 1 app for confirmed daily timings, these can shift session to session." },
    { label: "Weather", value: "July in the Ardennes typically runs 18-26 degrees Celsius, with genuine micro-climate variation, one part of the circuit can be dry while another is wet. Pack a waterproof regardless of the forecast.", href: "https://www.accuweather.com/en/be/spa/29281/weather-forecast/29281", linkLabel: "AccuWeather forecast" },
    { label: "Shuttles", value: "Day return coaches from 14 cities including Brussels, Liege, Namur and Antwerp, approx. EUR65-75 per day. Sales typically close around 26 June, book early. Book via spagrandprix.com.", href: "https://www.spagrandprix.com/en/tickets-city-shuttle", linkLabel: "Book shuttles" },
    { label: "Emergencies", value: "Belgium-wide emergency number: 112. Police non-emergency: 101. Nearest hospital: CHR de Verviers, Rue du Palais 211, 4800 Verviers." },
  ],
  "us-open-2026": [
    { label: "Gate times", value: "Day session gates 9:30am for most of the main draw, typically shifting later on the tournament's final days; evening session gates 6pm regardless of date. Confirm exact times via the official app closer to the event." },
    { label: "Bag policy", value: "One bag per guest, max 12\"W x 12\"H x 16\"L. Backpacks not permitted with very limited exceptions. Metal/plastic water bottles up to 24oz are allowed." },
    { label: "Weather", value: "Low-to-mid 80s°F, real humidity, afternoon thunderstorms a recurring feature. Ashe's roof seals more completely than Armstrong's naturally-ventilated design.", href: "https://www.accuweather.com/en/us/flushing-meadows-corona-park/11367/weather-forecast/2627464?type=locality", linkLabel: "AccuWeather forecast" },
    { label: "Emergencies", value: "US-wide emergency number: 911. NYC non-emergency: 311. Nearest major hospital to the grounds: NewYork-Presbyterian Queens, 56-45 Main St, Flushing." },
  ],
  // Mirror of "us-open-2026" above, under the evergreen "us-open" slug — DB
  // rename not done yet (Deploy A/B hard gate, migrate-from-classic-to-
  // hub-spoke skill §1).
  "us-open": [
    { label: "Gate times", value: "Day session gates 9:30am for most of the main draw, typically shifting later on the tournament's final days; evening session gates 6pm regardless of date. Confirm exact times via the official app closer to the event." },
    { label: "Bag policy", value: "One bag per guest, max 12\"W x 12\"H x 16\"L. Backpacks not permitted with very limited exceptions. Metal/plastic water bottles up to 24oz are allowed." },
    { label: "Weather", value: "Low-to-mid 80s°F, real humidity, afternoon thunderstorms a recurring feature. Ashe's roof seals more completely than Armstrong's naturally-ventilated design.", href: "https://www.accuweather.com/en/us/flushing-meadows-corona-park/11367/weather-forecast/2627464?type=locality", linkLabel: "AccuWeather forecast" },
    { label: "Emergencies", value: "US-wide emergency number: 911. NYC non-emergency: 311. Nearest major hospital to the grounds: NewYork-Presbyterian Queens, 56-45 Main St, Flushing." },
  ],
  "singapore-grand-prix": [
    { label: "Gates open", value: "F1 hasn't published exact 2027 gate-opening times yet, but the session schedule is confirmed: Friday brings Free Practice 1 (5:30pm local) and Free Practice 2 (9:00pm local), Saturday brings Free Practice 3 (5:30pm local) and Qualifying (9:00pm local), and the Grand Prix starts at 8:00pm local on Sunday. 2027 is a classic three-day weekend, not Sprint format (Singapore isn't on F1's published 2027 Sprint-venue list). Expect gates to open roughly 2-3 hours before each day's first session, based on the pattern from recent race weekends — confirm exact gate times closer to race week via the official F1 app." },
    { label: "Emergencies", value: "Police: 999. Fire/ambulance (SCDF): 995 — the same number covers both. Non-emergency ambulance: 1777. Nearest 24-hour A&E to the circuit: Raffles Hospital, 585 North Bridge Road, Singapore 188770." },
    { label: "Tourism Infoline", value: "Singapore Tourism Board visitor hotline (info, not emergency dispatch): 1800-736 2000 (Mon-Fri, 9am-6pm), or +65 6736 2000 from overseas." },
  ],
  "bahrain-grand-prix": [
    { label: "Weekend format", value: "Bahrain opens the 2027 season as a Sprint weekend — Friday Sprint Qualifying, Saturday Sprint plus Qualifying, Sunday the Grand Prix itself. First time Bahrain has run a Sprint format." },
    { label: "Emergencies", value: "General emergency (police/ambulance/fire): 999, toll-free from any phone in the Kingdom. Salmaniya Medical Complex Emergency: 999 or 17284080." },
  ],
  "atp-finals": [
    { label: "Session times", value: "Group stage (15-20 Nov): day session 11:30am, evening session 6pm. Semifinals (21 Nov): 12pm and evening. Final (22 Nov): single session, 3pm. Gate-opening times ahead of each session aren't published by the tournament yet — confirm closer to the event." },
    { label: "Emergencies", value: "Single European emergency number: 112 (free, no prefix needed, English-speaking operators available in major cities). Health-specific: 118. Nearest hospital to the arena's Santa Rita area: Ospedale Mauriziano Umberto I." },
    { label: "Tourism Infoline", value: "Turismo Torino e Provincia contact centre: +39 011 535181, info.torino@turismotorino.org." },
  ],
  "shanghai-masters": [
    { label: "Emergencies", value: "Police: 110. Fire: 119. Medical/ambulance: 120. All free, but English-speaking operators aren't guaranteed even in Shanghai — having your hotel call on your behalf, or using Alipay's SOS function, is more reliable than dialing directly." },
    { label: "Gate times", value: "Not yet published for the 2026 tournament — confirm closer to the event via the official ticketing site." },
  ],
  // Same real rows as PACK_EDITORIAL["wimbledon-2026"].localInfo in the
  // classic pack (PackView.tsx) — address/official-site are already
  // handled generically above from the DB record, so only the
  // event-specific rows (queue gates, weather, emergencies) are repeated
  // here, matching every other event's pattern of not duplicating what
  // the generic address/ticketing block already covers.
  wimbledon: [
    { label: "Queue gates open", value: "10:30am daily. Queue cards issued from mid-afternoon the day before." },
    { label: "What to bring", value: "Layers — London June weather swings 15°C–28°C. Waterproof. Good walking shoes. Picnic food (no alcohol, no glass). No large camera lenses." },
    { label: "Weather", value: "Variable. Rain likely. Centre Court and No. 1 Court roofs close automatically; outer courts may pause.", href: "https://www.accuweather.com/en/gb/wimbledon/sw19-4/weather-forecast/323341", linkLabel: "AccuWeather forecast" },
    { label: "Emergencies", value: "Emergency services: 999 · Non-emergency police: 101 · NHS urgent (non-emergency): 111 · Nearest A&E: St George's Hospital, Tooting SW17 0QT" },
  ],
  // Real, sourced facts for the 3 host cities in this pack's scope
  // (Nagpur, Chennai, Ahmedabad — Guwahati and Ranchi are excluded by
  // explicit founder decision, see project_border_gavaskar_trophy_2027_
  // confirmed_experience_list memory). No single "address" applies to a
  // multi-venue tour, so this table carries the venue-specific content the
  // generic address/ticketing block above can't (it only handles one venue).
  "border-gavaskar-trophy-2027": [
    // Founder-supplied, verified Google Maps place links (9 Oct 2026) —
    // replaces the earlier auto-generated text-search URLs, same reasoning
    // as the VENUE_MAP_LINK_OVERRIDE precedent (a name+address text search
    // doesn't always resolve to the correct pin).
    { label: "Address — Nagpur", value: "VCA Stadium, Wardha Road, Jamtha, Nagpur, Maharashtra 441108", href: "https://maps.app.goo.gl/2yHQvYxgab4keopk6", linkLabel: "Open in Maps" },
    { label: "Address — Chennai", value: "MA Chidambaram Stadium, Victoria Hostel Road, Chepauk, Chennai, Tamil Nadu 600005", href: "https://maps.app.goo.gl/3KffWYfY6xLAYdf58", linkLabel: "Open in Maps" },
    { label: "Address — Ahmedabad", value: "Narendra Modi Stadium, Motera, Ahmedabad, Gujarat 380005", href: "https://maps.app.goo.gl/3JNBmPcFGqwAX8Eb7", linkLabel: "Open in Maps" },
    { label: "Venues in this guide", value: "VCA Stadium, Jamtha (1st Test, Nagpur) · MA Chidambaram Stadium, Chepauk (2nd Test, Chennai) · Narendra Modi Stadium, Motera (5th Test, Ahmedabad)" },
    { label: "Gate times", value: "Play starts 9:30am IST at all three grounds. Gates typically open around 2 hours before the first ball — confirm exact timing via each ground's official channels closer to the match." },
    { label: "Visa", value: "Most nationalities need an e-Tourist visa (US$10-40 depending on duration) booked in advance online, entering via one of 33 designated airports. Check eligibility before booking flights.", href: "https://indianvisaonline.gov.in/evisa/tvoa.html", linkLabel: "Official e-Visa site" },
    { label: "What to bring", value: "Light, breathable clothing for Nagpur and Chennai's heat and humidity; a light jacket for Ahmedabad evenings in late February. Outside food, drinks, and large bags aren't permitted at any of the three grounds." },
    { label: "Emergencies", value: "India-wide emergency number: 112. Tourist helpline (24x7, multilingual): 1800111363, short code 1363." },
  ],
  // Real, sourced facts for all 4 host cities — no single "address" applies
  // to a 4-venue tour, so this table carries the venue-specific content the
  // generic address/ticketing block above can't (it only handles one venue).
  "new-zealand-in-australia-cricket-2026-27": [
    { label: "Venues", value: "Perth Stadium (1st Test) · Adelaide Oval (2nd) · MCG (3rd, Boxing Day) · SCG (4th)" },
    { label: "Gate times", value: "Not yet published for this 2026-27 series — expect roughly 1-2 hours before first session, confirm via cricket.com.au closer to each Test." },
    { label: "What to bring", value: "Sun protection every day (Australian UV is genuinely strong). Layers for Melbourne specifically. Light rain gear for Melbourne and Sydney. No glass or outside alcohol at any venue." },
    { label: "Emergencies", value: "Australia-wide emergency number: 000 (police/fire/ambulance). Non-emergency police: 131 444." },
  ],
  // Real facts sourced during experience seeding (Rod Laver Arena's real
  // Google rating/review count, the free tram 70/70a fact, the day/night
  // session split) — not invented. Gate times genuinely aren't published
  // for 2027 yet, stated honestly per skill §2a-3 rather than guessed.
  "australian-open": [
    { label: "Gate times", value: "Not yet published for the 2027 tournament. Based on the pattern in recent years, expect gates to open roughly 1-2 hours before the day session's first match — confirm exact times via ausopen.com closer to the tournament." },
    { label: "Free tram", value: "Trams 70 and 70a run free on the day of any valid Australian Open match ticket — no tap-on needed. All other Melbourne public transport requires a myki card." },
    { label: "Emergencies", value: "Australia-wide emergency number: 000 (police/fire/ambulance). Non-emergency police: 131 444." },
  ],
  // Real, sourced facts from experience research (closure timing pattern,
  // cashless event confirmation) — gate times genuinely not yet published
  // for 2026, stated honestly per skill §2a-3.
  "las-vegas-grand-prix": [
    { label: "Road closures", value: "Soft closures typically from 3pm, full closures from 5pm, each day Thu 18–Sat 20 Nov 2027 (exact 2027 timings not yet published), lifting into the early hours the next morning. Walking or the Monorail (running 24/7 race week) is far more reliable than driving or rideshare once closures begin." },
    { label: "Cashless event", value: "Every food, drink, and merchandise purchase on-site is card or mobile payment only — there's no cash fallback anywhere at the circuit." },
    { label: "Session times", value: "Confirmed 2027 local (Pacific) track times: Practice 1 Thu 4:30pm, Practice 2 Thu 8:00pm, Practice 3 Fri 4:30pm, Qualifying Fri 8:00pm, Race Sat 10:00pm. Specific gate-opening times aren't published separately — plan around beating the road closures above, well ahead of that day's first session." },
    { label: "Emergencies", value: "US-wide emergency number: 911. Closest 24-hour ER to the circuit: Elite Medical Center, 150 E Harmon Ave, Las Vegas, NV — right on the East Harmon Zone, tel (702) 546-0911." },
  ],
  // Real, sourced facts from experience research (twilight-race history,
  // AUH/DXB airport comparison, cashless norms confirmed for UAE venues
  // generally). Updated for the 2026->2027 rollover (rollover-event-into-
  // next-year skill §4a) — 2026 was a classic weekend; 2027 is confirmed
  // Sprint format per formula1.com/en/racing/2027/united-arab-emirates's
  // own Schedule page (screenshot, 16 Dec 2026, track-local time): Fri P1
  // 13:30-14:30, Sprint Qualifying 17:30-18:14; Sat Sprint 14:00-15:00,
  // Qualifying 18:00-19:00; Sun Race 17:00. Gate times still not published.
  "abu-dhabi-grand-prix": [
    { label: "Two airports", value: "AUH (Abu Dhabi International) is 8km from the circuit — the world's closest international airport to any F1 venue, ~15 min by taxi. DXB (Dubai) is ~90 min via the E11 but carries far more international routes for many long-haul origins — see the Getting There guide for the real comparison." },
    { label: "Sprint weekend", value: "2027 is a Sprint format: Friday is Practice 1 (13:30) + Sprint Qualifying (17:30), Saturday is the Sprint (14:00) + Qualifying (18:00), Sunday's Grand Prix starts at 17:00 — running through sunset into the floodlit finish." },
    { label: "Gate times", value: "Not yet published for the 2027 race — expect roughly 2-3 hours before each day's first session, based on the confirmed session schedule. Confirm exact times via abudhabigp.com closer to race week." },
    { label: "Emergencies", value: "UAE-wide emergency numbers: 999 (police), 998 (ambulance), 997 (fire) — 112 also reaches emergency services from any mobile, even with no SIM or signal. Yas Marina Circuit has its own on-site Medical Center, with National Ambulance as the exclusive emergency care provider at the venue." },
    { label: "Tourism Infoline", value: "Abu Dhabi Department of Culture and Tourism visitor line: 800 555 (toll-free within the UAE)." },
  ],
  // Real, sourced facts from experience research (roof-closing time, the
  // official FFT fraud-warning framing, the free tram is N/A for Paris so
  // omitted, RATP is the real transit operator). Gate times confirmed
  // directly from rolandgarros.com/en-us/page/safety-roland-garros-forbidden-objects
  // (checked 7 Sep 2026) — no longer a "not yet published" placeholder.
  "french-open": [
    { label: "Gate times", value: "Stadium gates open at 10am, except 9am from Monday 18 to Wednesday 20 May — arrive with plenty of time, as security checks (three mandatory perimeter checkpoints: PPO Auteuil, PPO Molitor, PPO Boulogne) can take a while. Bags over 15 litres aren't allowed inside and must be left at the cloakroom before the checkpoint. Source: rolandgarros.com." },
    { label: "Roof closing time", value: "Court Philippe-Chatrier and Suzanne-Lenglen's retractable roofs close in about 15 minutes once rain starts — if play is suspended, stay in your seat rather than heading for cover elsewhere." },
    { label: "Ticket resale warning", value: "The FFT publishes its own fraud warnings about counterfeit and black-market ticket resale sites. Buy only via tickets.rolandgarros.com, travel.rolandgarros.com, hospitality.rolandgarros.com, or the tournament's named official agencies — and use the FFT's own resale marketplace, not a third party, if you need a returned ticket." },
    { label: "Emergencies", value: "France-wide emergency number: 112 (works from any phone, free, English-speaking operators available). Police: 17. Ambulance (SAMU): 15. Fire: 18." },
  ],
  // Real, sourced facts from experience research (Grand PrixView Thursday
  // expansion, cashless-venue confirmation, physical GA wristband detail,
  // the standard post-race congestion window). Gate times genuinely not yet
  // published for 2026, stated honestly per skill §2a-3.
  "united-states-grand-prix": [
    { label: "Four-day weekend", value: "Grand PrixView Thursday (introduced 2026) adds a standalone fourth day — F1 Academy track action and early Fan Zone access, ticketed separately from the main Fri-Sun (22-24 Oct 2027) race weekend." },
    { label: "Gate times", value: "Not yet published for 2027 — gates have typically opened 9:00-10:00am each day of recent race weekends. Confirm exact times via circuitoftheamericas.com closer to the event." },
    { label: "Cashless venue", value: "COTA is entirely cashless — bring a card (Visa, Discover, Mastercard) for all food, drink, and merchandise on-site." },
    { label: "Emergencies", value: "US-wide emergency number: 911. Austin's own general non-emergency line: 311." },
  ],
  // Real, sourced facts from experience research this same session (dress
  // code sourced directly from Alieia's own official site, dry-country
  // status cross-referenced against this pack's Where to Eat/Luxury spokes,
  // non-Sprint session times confirmed via the FIA's 2027 start-time
  // announcement — see ItinerarySpoke's own comment for sourcing detail).
  // Gate times genuinely not yet locked on the circuit's own page at build
  // time, stated honestly per skill §2a-3.
  "saudi-arabian-grand-prix": [
    { label: "Weekend format", value: "A standard weekend, not a Sprint — Practice 1 & 2 Friday, Practice 3 & Qualifying Saturday, Race Sunday at 9:00pm local, the latest start on the 2027 calendar. Confirm exact times via the official site closer to race week." },
    { label: "Alcohol", value: "Saudi Arabia is a dry country nationwide — no exceptions for hospitality tiers including Paddock Club, restaurants, or hotels." },
    { label: "Dress code", value: "Dress expectations have genuinely relaxed for foreign visitors in recent years — shoulders and knees covered in public is the general guidance; modest dress is expected approaching mosques specifically." },
    { label: "Visa", value: "Most eligible nationalities apply for a tourist eVisa online in advance via visa.visitsaudi.com — not a visa-on-arrival process for most visitors.", href: "https://visa.visitsaudi.com", linkLabel: "Official eVisa portal" },
    { label: "Emergencies", value: "Ambulance (Saudi Red Crescent): 997 · Police: 999 · Civil Defence (fire/rescue): 998. Nearest major hospital: King Fahad Hospital-Jeddah." },
  ],
  // Real, sourced facts from experience research (altitude, Día de Muertos
  // overlap, race-day Metro closures). Gate times genuinely not yet
  // published for 2026, stated honestly per skill §2a-3.
  "mexico-city-grand-prix": [
    { label: "Altitude", value: "The circuit sits at over 2,200m above sea level, the highest venue on the F1 calendar — sun exposure is stronger than the temperature suggests, and some visitors feel short of breath for a day or two on arrival." },
    { label: "Día de Muertos overlap", value: "Race weekend falls in the same late-October/early-November window as the city's Día de Muertos Grand Parade most years — one of the biggest tourism weekends of the year, often overlapping with the race itself. The parade's exact date for the current year is typically confirmed by the city in summer; book hotels early regardless, since the season drives demand either way." },
    { label: "Gate times", value: "Check the current race weekend's published gate times before travelling — expect gates 2-3 hours before each day's first session, based on the pattern from recent race weekends. Confirm exact times via mexico.gp closer to race week." },
    { label: "Emergencies", value: "Mexico-wide emergency number: 911. Ángeles Verdes (roadside/traveler assistance, 24 hours): 078." },
  ],
  // Real, sourced facts from experience research (Interlagos has no General
  // Admission tier, the Día de Muertos-adjacent November timing doesn't
  // overlap here the way it does for Mexico City, São Paulo's variable
  // spring rain). Gate times genuinely not yet published for 2026, stated
  // honestly per skill §2a-3.
  "brazilian-grand-prix": [
    { label: "Grandstand-only", value: "Interlagos has no General Admission tier — every ticket is a reserved grandstand seat. See the Ticket Guide for the full grandstand-by-grandstand breakdown." },
    { label: "Gate times", value: "Not yet published for the 2027 race — expect gates 2-3 hours before each day's first session, based on the pattern from recent race weekends. Confirm exact times via formula1.com closer to race week." },
    { label: "Sprint format", value: "Interlagos returns to the Sprint calendar for 2027 after a classic weekend in 2026 — Friday Practice 1 (11:30am local) and Sprint Qualifying (3:30pm local), Saturday the Sprint (11:00am local) and Qualifying (3:00pm local), Sunday the Grand Prix (2:00pm local), confirmed against F1's official 2027 calendar." },
    { label: "Weather", value: "Late spring in São Paulo — variable, rain likely at some point across the weekend. Bring a light rain layer regardless of the forecast." },
    { label: "Emergencies", value: "Brazil-wide emergency numbers: 190 (police), 192 (ambulance/SAMU), 193 (fire). English-speaking operators aren't guaranteed — having your hotel call on your behalf is more reliable." },
  ],
  // Real, sourced facts from experience research (the free metro/shuttle
  // transit link). Session times are real and confirmed (founder-supplied
  // screenshot, formula1.com/en/racing/2026/qatar, 13 Sep 2026) — only
  // gate-opening times themselves remain unpublished, stated honestly per
  // skill §2a-3.
  // Updated for the 2026->2027 rollover (rollover-event-into-next-year
  // skill §4a) — 2026 was a classic weekend; 2027 is confirmed Sprint
  // format per formula1.com/en/racing/2027/qatar's own Schedule page
  // (screenshot, 16 Dec 2026, track-local/Doha AST time): Fri P1
  // 16:30-17:30, Sprint Qualifying 20:30-21:14; Sat Sprint 17:00-18:00,
  // Qualifying 21:00-22:00; Sun Race 19:00.
  "qatar-grand-prix": [
    { label: "Sprint weekend", value: "2027 is a Sprint format: every session still lands in the afternoon or evening. Friday is Practice 1 (16:30) + Sprint Qualifying (20:30); Saturday is the Sprint (17:00) + Qualifying (21:00); Sunday's Grand Prix starts at 19:00. There is no morning on-track activity across the whole weekend." },
    { label: "Free transit", value: "The Doha Metro Red Line to Lusail Station, plus the ticket-holder shuttle from the station to the circuit, is free with any race ticket — no separate transport cost to budget for." },
    { label: "Gate times", value: "Not yet officially published for 2027 — based on the confirmed session schedule above, expect roughly: Friday gates ~13:30-14:30 (P1 16:30), Saturday gates ~14:00-15:00 (Sprint 17:00), Sunday gates ~16:00-17:00 (race 19:00). Confirm exact times via formula1.com closer to race week." },
    { label: "Emergencies", value: "Qatar-wide emergency number: 999. Hamad International Airport and major hotels have English-speaking staff on call; Hamad Medical Corporation runs the country's main public hospitals." },
  ],
  // Real, sourced facts from experience research (free tram/train travel,
  // the seven-gate numbering, the Sprint format). Session times confirmed
  // 11 Dec 2026 directly from formula1.com/en/racing/2027/australia's
  // Schedule table (Track time toggle).
  "australian-grand-prix": [
    { label: "Sprint weekend", value: "2027 is a Sprint format: Friday is Practice 1 (12:30pm local) + Sprint Qualifying (4:30pm local), Saturday is the Sprint Race (12:00pm local) + Qualifying (4:00pm local), Sunday is the Grand Prix (3:00pm local)." },
    { label: "Free transit", value: "Tram and train travel to Albert Park is free on race day with a valid ticket — around 5,000 extra tram services run across the weekend. The nearest free-travel train stop is Anzac Station, an 8-minute walk from Gate 5." },
    { label: "Gates", value: "Seven entry gates, numbered 1, 2, 3, 5, 8, 9, and 10 (not sequential — there's no Gate 4 or 6). Gates typically open 8:30am Friday through Sunday; Thursday's practice day opens later, around 9:30am." },
    { label: "Emergencies", value: "Australia-wide emergency number: 000. Victoria's public hospital system and Melbourne's tourism information line (13 28 42) both operate in English." },
  ],
  // Real, sourced facts from experience research, 27 Sep 2026. This event's
  // row rolled forward to the 2027 edition (season_year: 2027, 3-5 Sep 2027)
  // — 2027 session/gate times aren't published yet, stated honestly per
  // skill §2a-3. The 2027 Sprint format is real and confirmed (monzanet.it's
  // own announcement) — Monza's first Sprint weekend since 2021, part of a
  // new 3-year deal through 2029. Weather is real seasonal climate data
  // (average September highs/rain-day count for Milan/Monza), not a single-
  // event forecast. No explicit "Address" row here, same as Brazilian GP —
  // it's already covered by the automatic DB-driven row above (line ~531),
  // now that venueAddress is set on this event's row (see
  // project_italian_gp_hub_page_intro_quickref_fix memory). Added
  // retroactively after this event's classic->hub-and-spoke migration
  // (Phase B, 20 Sep 2026) shipped without an entry here — see
  // migrate-from-classic-to-hub-spoke skill §4d.
  // Real, sourced facts from experience research, 17 Oct 2026 — session
  // clock times confirmed 11 Dec 2026 directly from
  // formula1.com/en/racing/2027/miami's Schedule table (Track time toggle).
  "miami-grand-prix": [
    { label: "Weekend structure", value: "Friday: 2 practice sessions (1:30pm and 5:00pm local). Saturday: practice (12:30pm local) + qualifying (4:00pm local). Sunday: the race (4:00pm local)." },
    { label: "Weather", value: "Late April into early May sits right on Miami's dry-to-wet season seam — daytime highs typically 83-88°F (28-31°C), high humidity, and a real possibility of a brief, sharp afternoon thunderstorm on any of the three days even after a clear morning." },
    { label: "Cashless venue", value: "The circuit runs fully cashless — every on-site purchase is card or mobile payment, with no cash fallback anywhere on the grounds." },
    { label: "Emergencies", value: "US nationwide emergency number: 911. Nearest major hospital to the circuit: HCA Florida Aventura Hospital, 20900 Biscayne Blvd, Aventura, FL 33180 — 24-hour emergency department, Level II trauma center." },
  ],
  "italian-grand-prix": [
    { label: "Sprint weekend", value: "2027 is Monza's first Sprint weekend since 2021, and the first of a new three-year deal running through 2029: Friday is Practice 1 (12:30pm local) + Sprint Qualifying (4:30pm local), Saturday is the Sprint Race (12:00pm local) + Grand Prix Qualifying (4:00pm local), Sunday is the Italian Grand Prix (3:00pm local)." },
    { label: "Gate times", value: "Not yet published for 2027 — in recent years gates have opened around 07:30 on Friday and 07:00 on Saturday and Sunday. Confirm exact times via monzanet.it closer to race week." },
    { label: "Weather", value: "Early September at Monza is late-summer Italian weather — average highs in the mid-20s°C (75-82°F), with some years spiking into the low 30s. Rain is genuinely unlikely: Milan averages only about 5 wet days across the whole month. Sun protection matters more than rain gear." },
    { label: "Tourism Infoline", value: "Monza Infopoint (Piazza Carducci): +39 039 323222 — city and event visitor information, not emergency dispatch." },
    { label: "Emergencies", value: "Italy-wide emergency number: 112 (free, English-speaking operators available). Health-specific: 118. Nearest hospital to the circuit: Ospedale San Gerardo, Via Pergolesi 33, Monza — 24-hour emergency department, tel 039 2331." },
  ],
  // Real, sourced facts from experience research and the ticket-intelligence
  // build (project_japanese_gp_ticket_intelligence memory) — Suzuka's first
  // Sprint weekend, the dual-airport reality (NGO primary, NRT/Shinkansen
  // secondary). Added retroactively 29 Sep 2026 — this entry was never
  // added during the japanese-grand-prix-2027 -> japanese-grand-prix slug
  // correction (22 Sep 2026), matching the same gap found in
  // PACK_PRICING_CONFIG. Session clock times confirmed 11 Dec 2026 directly
  // from formula1.com/en/racing/2027/japan's Schedule table (Track time
  // toggle).
  "japanese-grand-prix": [
    { label: "Sprint weekend", value: "2027 is Suzuka's first-ever Sprint format: Friday is Practice 1 (11:30am local) + Sprint Qualifying (3:30pm local), Saturday is the Sprint Race (11:00am local) + Grand Prix Qualifying (3:00pm local), Sunday is the Japanese Grand Prix (3:00pm local)." },
    { label: "Getting there", value: "Chubu Centrair (NGO) is the closest major airport, roughly 40km from the circuit. Narita (NRT) plus a Shinkansen connection is the practical alternative for most international routings." },
    { label: "Gate times", value: "Not yet published for 2027 — confirm exact times via the official Suzuka Circuit site (suzukacircuit.jp) or formula1.com closer to race week." },
    { label: "Weather", value: "Early April at Suzuka is Japan's spring — mild, changeable, with rain a real possibility across the weekend. Bring a light rain layer regardless of the forecast." },
    { label: "Emergencies", value: "Japan-wide emergency numbers: 110 (police), 119 (ambulance/fire). English-speaking operator support is not guaranteed on the standard line — the Japan Visitor Hotline (050-3816-2787) runs 24/7 in English." },
  ],
  // Real, sourced facts from experience research (Shanghai Intl Circuit's
  // regular-weekend format, confirmed directly by the founder). Added
  // retroactively 29 Sep 2026 — this entry was never actually added during
  // the 23 Sep 2026 build session despite the build-status memory claiming
  // it was (see project_chinese_gp_2027_build_status memory correction).
  // Session clock times confirmed 11 Dec 2026 directly from
  // formula1.com/en/racing/2027/china's Schedule table (Track time toggle).
  "chinese-grand-prix": [
    { label: "Regular weekend", value: "2027 is a standard (non-Sprint) format: Friday Practice 1 (1:30pm local) and Practice 2 (5:00pm local), Saturday Practice 3 (12:30pm local) and Qualifying (4:00pm local), Sunday the Chinese Grand Prix (3:00pm local)." },
    { label: "Getting there", value: "Shanghai Hongqiao (SHA) is closer to Jiading district and the circuit; Shanghai Pudong (PVG) handles most long-haul international arrivals. See the Getting There spoke for the full routing comparison." },
    { label: "Weather", value: "Mid-April in Shanghai is mild spring weather — variable, with rain a real possibility across the weekend. Bring a light rain layer regardless of the forecast." },
    { label: "Emergencies", value: "China-wide emergency numbers: 110 (police), 120 (ambulance), 119 (fire). English-speaking operator support is not guaranteed — having your hotel call on your behalf is more reliable." },
  ],
};

// Exported (27 Aug 2026) — same reasoning as QUICK_REFERENCE_BY_EVENT above.
export const INTRO_BY_EVENT: Record<string, { displayName: string; venueLine: string; heroFallbackImageSlug: string; introText: string }> = {
  // Real intro drawn directly from this event's own classic-pack editorial
  // overview (PackView.tsx's PACK_EDITORIAL["hungarian-gp-2026"].brief,
  // founder-approved content, not invented) — rewritten for the hub-and-
  // spoke hub's intro format, 16 Oct 2026.
  "hungarian-grand-prix": {
    displayName: "Hungarian Grand Prix",
    venueLine: "Held at the Hungaroring, Mogyoród — a tight, technical circuit in a natural bowl outside Budapest, and the calendar's affordability outlier.",
    heroFallbackImageSlug: "hungaroring-grandstand-both-tiers-",
    introText:
      "The Hungarian Grand Prix is the calendar's affordability outlier, and once you're standing in the natural bowl the Hungaroring sits in, you understand why that matters more here than it would anywhere else. This is a tight, technical circuit outside Budapest, one reliable overtaking corner at Turn 1 — officially Piquet corner since 2025 — and terrain shaped like an amphitheatre that makes General Admission genuinely good rather than a fallback for people who couldn't afford a seat.\n\nThis pack is built around one idea: Hungary rewards people who don't over-plan the seating question. A General Admission ticket here costs a fraction of what the same tier runs at Spa or Monza, and the hillside gives real sightlines across multiple corners without a fixed seat. Grandstand options exist too, each rebuilt and renamed ahead of the 2025 race — T1 for the corner where overtakes actually happen, the covered main grandstand for shelter and a pit-straight view — but they're an upgrade on a strong base, not a rescue from a weak one.\n\nBudapest sits 25 minutes from the circuit, close enough that basing there and commuting by metro and suburban rail is the default choice most visitors make. Late July runs hot, regularly past 30°C, with afternoon storms that don't always announce themselves. Everything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  "us-open-2026": {
    displayName: "US Open",
    venueLine: "Held at the USTA Billie Jean King National Tennis Center, Flushing Meadows, Queens — the world's largest tennis stadium, and the loudest Grand Slam on the calendar.",
    heroFallbackImageSlug: "arthur-ashe-stadium",
    introText:
      "Two weeks in August heat in Queens, New York. The night sessions under the lights of Arthur Ashe Stadium. Grounds passes that get you within arm's reach of the world's best players on the outer courts. The US Open doesn't ask you to behave like you're at Wimbledon — there's no dress code, no enforced silence, and a crowd that's openly encouraged to be loud. It's the one Grand Slam that built its whole identity around rejecting the decorum the others expect.\n\nThis isn't a tournament you can see all of from one seat. A Grounds Admission pass gets you onto every court except Ashe — the outer courts, Louis Armstrong's general-admission sections, the practice facility where top players warm up a few feet from the rail. Add a city built around it — Queens' own genuinely diverse food scene in Jackson Heights and Flushing, a day trip to Atlantic City or the Hudson Valley, a cocktail that's sold three million servings since 2007 — and the tournament is only half the trip.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  // Mirror of "us-open-2026" above, under the evergreen "us-open" slug — DB
  // rename not done yet (Deploy A/B hard gate, migrate-from-classic-to-
  // hub-spoke skill §1).
  "us-open": {
    displayName: "US Open",
    venueLine: "Held at the USTA Billie Jean King National Tennis Center, Flushing Meadows, Queens — the world's largest tennis stadium, and the loudest Grand Slam on the calendar.",
    heroFallbackImageSlug: "arthur-ashe-stadium",
    introText:
      "Two weeks in August heat in Queens, New York. The night sessions under the lights of Arthur Ashe Stadium. Grounds passes that get you within arm's reach of the world's best players on the outer courts. The US Open doesn't ask you to behave like you're at Wimbledon — there's no dress code, no enforced silence, and a crowd that's openly encouraged to be loud. It's the one Grand Slam that built its whole identity around rejecting the decorum the others expect.\n\nThis isn't a tournament you can see all of from one seat. A Grounds Admission pass gets you onto every court except Ashe — the outer courts, Louis Armstrong's general-admission sections, the practice facility where top players warm up a few feet from the rail. Add a city built around it — Queens' own genuinely diverse food scene in Jackson Heights and Flushing, a day trip to Atlantic City or the Hudson Valley, a cocktail that's sold three million servings since 2007 — and the tournament is only half the trip.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  "bahrain-grand-prix": {
    displayName: "Bahrain Grand Prix",
    venueLine: "Held at Bahrain International Circuit, Sakhir — the Middle East's first purpose-built F1 circuit, and the race that opens the 2027 season.",
    heroFallbackImageSlug: "bahrain-international-circuit-overview-",
    // "The Brief" — the classic pack's editorial pack-opener, folded into
    // the hub's intro text. Rebuilt from scratch 3 Dec 2026 (previous
    // version was 2026 Sepang/Kuala Lumpur relocation content — the race
    // returns to its real home, Sakhir, for 2027). Built from real source
    // content already confirmed in this session's experience research
    // (bahrain-international-circuit-overview- experience's body/why-its-
    // special fields) — not invented.
    introText:
      "Bahrain International Circuit opened in 2004, the first purpose-built Formula 1 circuit anywhere in the Middle East — before Abu Dhabi, before Qatar, before any other Gulf round now on the calendar. Every race here has run under floodlights since 2014, only the second night race in F1 history after Singapore introduced the format in 2008. For 2027, Bahrain opens the season outright, and for the first time ever, it does so as a Sprint weekend.\n\nThe circuit's own 5.412km, 15-turn layout decides more races than it should — Turn 10's late-braking final corner is a genuine overtaking zone, not a parade lap. Off the track, Sakhir sits roughly 30 minutes from Manama, a real capital with a working gold souq, a UNESCO World Heritage fort, and a nightlife district built on licensing laws more liberal than most of the wider Gulf.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  "singapore-grand-prix": {
    displayName: "Singapore Grand Prix",
    venueLine: "Held at the Marina Bay Street Circuit — F1's original night race, run under floodlights through the streets of downtown Singapore.",
    heroFallbackImageSlug: "singapore-gp-turn1-grandstand",
    // Built from real sourced facts already researched during experience
    // seeding (F1's official heat-hazard designation, the concert lineup,
    // the night-race format) — not invented, matches the Bahrain GP
    // pattern of drawing The Brief from real underlying content.
    introText:
      "Singapore is F1's only true night race, run entirely under floodlights through the streets of Marina Bay, and it's officially been classified F1's first-ever \"heat hazard\" event — the humidity here is a real, documented part of the challenge, not just race-weekend colour.\n\nIt's also the one Grand Prix built as much around the music as the racing. Ten stages have run across the circuit park most weekends recently, with a past bill including Lana Del Rey's first-ever Singapore show, The Killers, and JJ Lin — the current edition's line-up hadn't been announced as of this writing — so a full race day genuinely runs from afternoon sessions through to a late-night set under the same lights.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  "atp-finals": {
    displayName: "Nitto ATP Finals",
    venueLine: "Held at Inalpi Arena — an Olympic ice hockey venue turned season-finale tennis arena in Turin, Italy.",
    heroFallbackImageSlug: "__no-image-yet__",
    // Built from real sourced facts researched during experience seeding
    // (round-robin format, the venue's Olympic/Games history, the Fan
    // Village's genuine free access) — not invented, matches the
    // Bahrain GP / Singapore GP pattern of drawing The Brief from real
    // underlying content.
    introText:
      "This is the only tournament all season where the eight best players in the world are guaranteed to show up — no qualifying rounds, no early upsets taking a name off the draw. Round-robin means every group-stage session gets a real match between top-8 players, not a filler contest, right through to the semifinals and final.\n\nInalpi Arena wasn't built for tennis — it went up in 2005 as the ice hockey venue for Turin's 2006 Winter Olympics, and the scale still shows. You're watching the season finale inside the largest indoor arena in Italy, a building that's since hosted Eurovision and stadium tours from Madonna and Harry Styles, not a boutique tennis venue.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  "shanghai-masters": {
    displayName: "Shanghai Masters",
    venueLine: "Held at Qizhong Forest Sports City Arena — the only ATP Masters 1000 not played in Europe or North America.",
    heroFallbackImageSlug: "qizhong-forest-sports-city-arena-",
    // Built from real sourced facts researched during experience seeding
    // (attendance figures, the magnolia-roof design, Federer's Shanghai
    // record) — not invented, matches the Bahrain GP/Singapore GP/ATP
    // Finals pattern of drawing The Brief from real underlying content.
    introText:
      "Shanghai draws more spectators than any other Masters 1000 on the calendar — over 220,000 across a single tournament, with more than 70% of that crowd travelling in from outside the city itself. This isn't a regional stop with a big venue; it's a genuine national event, and the atmosphere reflects it.\n\nQizhong Arena's eight-petal retractable roof, styled after Shanghai's magnolia city flower, opens and closes in a spiral over about eight minutes — the same building that hosted the year-end ATP Finals from 2005 to 2008 before Shanghai earned its own Masters 1000 in 2009. Roger Federer returns again this year for a celebrity exhibition on 16 October, extending a Shanghai record that includes two titles and a 77% win rate at this exact venue.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  // Wimbledon — hub intro text drawn directly from the real "brief" and
  // "On the grounds" copy already written for the classic pack
  // (PACK_EDITORIAL["wimbledon-2026"] in PackView.tsx), condensed to match
  // the hub's shorter 3-paragraph pattern — not new/invented copy.
  wimbledon: {
    displayName: "Wimbledon",
    venueLine: "Held at the All England Lawn Tennis Club, Church Road, SW19 — the only Grand Slam still played on grass.",
    heroFallbackImageSlug: "wimbledon-centre-court-",
    introText:
      "Wimbledon runs for two weeks in late June and early July, but the experience of it — the bit worth paying for — starts before you get on the train. The queue culture, the strawberry ritual, the SW19 neighbourhood that treats its famous visitor with relaxed familiarity: none of it is accidental, and none of it is in the official guide.\n\nThis pack is built around one idea: that the best version of Wimbledon isn't on Centre Court. It's a picnic on Henman Hill when a match has just turned, a pre-match breakfast on the village high street, a quiet pint in the local pub after the day's last result. The experiences here were chosen because they're the difference between attending a tennis tournament and actually experiencing one.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  // Built from real sourced facts researched during experience seeding
  // (VCA Jamtha's 2008 opening and solar power, Chepauk's 1916 origin and
  // 1933-34 first Test, Narendra Modi Stadium's 132,000 capacity as the
  // world's largest cricket ground, the real ~4-week gap between the
  // Chennai and Ahmedabad Tests in this pack's scope) — not invented,
  // matches every other hub-and-spoke event's pattern of drawing The Brief
  // from real underlying content. Pack scope is 3 of the 5 Test cities
  // (Nagpur, Chennai, Ahmedabad) — see confirmed-experience-list memory.
  "border-gavaskar-trophy-2027": {
    displayName: "Border-Gavaskar Trophy",
    venueLine: "Three Tests across three cities in this pack — VCA Stadium in Nagpur, Chepauk in Chennai, and the world's largest cricket ground in Ahmedabad.",
    heroFallbackImageSlug: "narendra-modi-stadium-mueclmpw",
    introText:
      "The Border-Gavaskar Trophy is the biggest rivalry in Test cricket outside the Ashes, and this edition runs across five Tests and five Indian cities over six weeks. This pack deliberately focuses on three of those five: Nagpur, where the series opens; Chennai, where it moves four days later; and Ahmedabad, where it closes after a nearly four-week gap. Guwahati and Ranchi, the series' other two Tests, aren't covered here.\n\nThe three grounds could hardly be more different. VCA Stadium is a modern, 2008-built ground on Nagpur's edge with no history to speak of and a pitch that provides the character instead. Chepauk has been Tamil Nadu's cricket ground since 1916, with the Bay of Bengal's sea breeze part of the experience. Narendra Modi Stadium in Ahmedabad is, at 132,000 seats, the largest cricket ground on earth — so large that reaching your block from the gate takes longer than you'd expect.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going — including the tiger safari, the lion safari, and the Gandhi memorial that make the gaps between Tests worth staying for.",
  },
  "new-zealand-in-australia-cricket-2026-27": {
    displayName: "New Zealand tour of Australia",
    venueLine: "Four Tests, four cities — Perth Stadium, Adelaide Oval, the MCG, and the SCG — the first-ever four-Test Trans-Tasman series.",
    heroFallbackImageSlug: "mcg-boxing-day-test-msvo4eko",
    // Built from real sourced facts researched during experience seeding
    // (the first-ever four-Test format, NZ's first Australia tour since
    // 2019-20, the Beige Brigade's real history, Boxing Day's real scale)
    // — not invented, matches every other hub-and-spoke event's pattern of
    // drawing The Brief from real underlying content.
    introText:
      "This is the first-ever four-Test Trans-Tasman series between New Zealand and Australia — a genuinely historic scale for a rivalry that's never been given this much room before. New Zealand's first tour of Australia since 2019-20 runs across five weeks, four cities, and roughly 4,300km of internal travel if you follow the whole thing.\n\nEach ground tells a different story. Perth Stadium opens the series as the newest, most purpose-built venue on the tour. Adelaide Oval pairs Test cricket with a cathedral spire in the same sightline. The MCG hosts Boxing Day — the single biggest date on the Southern Hemisphere cricket calendar, full stop. The SCG closes it out with more than 140 years of the sport's own history inside its walls, and a heritage changeroom hospitality experience no other ground on this tour can match.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  // Built from real sourced facts researched during experience seeding
  // (Rod Laver Arena's real 4.7/7,876-review Google rating, the free tram
  // 70/70a fact, the day/night session structure, the "Happy Slam"
  // branding that's genuinely how the tournament markets itself) — not
  // invented, matches every other hub-and-spoke event's pattern of drawing
  // The Brief from real underlying content.
  "australian-open": {
    displayName: "Australian Open",
    venueLine: "Held at Melbourne Park — the first Grand Slam of the tennis season, played on hard courts under a roof that closes on demand.",
    heroFallbackImageSlug: "rod-laver-arena-inside-main-court-o0lvsc",
    introText:
      "The Australian Open calls itself the Happy Slam, and the description holds up: this is the loosest, most festival-like of the four majors, with a real live-music program running alongside the tennis and a home crowd that's louder and more willing to get behind an outsider than most Grand Slam galleries. Rod Laver Arena has anchored the tournament since 1988, and it still rates 4.7 from nearly 8,000 Google reviews — a rare thing for a stadium that's been standing for almost four decades.\n\nMelbourne Park is genuinely built for a full day, not just a match. A single Rod Laver Arena reserved seat also gets you into Margaret Court Arena's neighbour John Cain Arena, Show Court 3, and every outside court on the same day, and the free tram 70/70a on any match-ticket day removes the one logistical headache most first-timers worry about. What you do with the rest of the day — the outside courts in the first week, the food village, the AO Live stages — is most of what separates a good trip from a great one.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  // Built from real sourced facts researched during experience seeding
  // (Liberty Media's ~$500M land/pit-building investment, the circuit's
  // literal route past the Bellagio Fountains and Sphere, the entirely
  // night-session structure) — not invented, matches every other
  // hub-and-spoke event's pattern of drawing The Brief from real
  // underlying content.
  "las-vegas-grand-prix": {
    displayName: "Las Vegas Grand Prix",
    venueLine: "Held on the Las Vegas Strip Circuit — a 3.85-mile street circuit built through the middle of the Strip itself, past the Bellagio Fountains and the Sphere.",
    heroFallbackImageSlug: "las-vegas-gp-sphere-f1-grandstands",
    introText:
      "Liberty Media didn't drop a circuit into Las Vegas — it spent roughly $500 million buying land and building a permanent pit and paddock facility specifically to run a Grand Prix down a street that wasn't built for one. This is the first Grand Prix Liberty has promoted itself rather than handing to a third-party promoter, and every session runs entirely at night, timed specifically to show off the Strip lit up after dark.\n\nNo other Grand Prix on the calendar lets you watch the race from a hotel balcony. The circuit runs directly past the Bellagio Fountains, the Sphere, and a stretch of the Strip's biggest resorts — three of them (Bellagio, Aria, Paris Las Vegas) sell track-view rooms that book out months ahead. This isn't a circuit you travel to; for a lot of visitors, it's one you're already standing inside the moment you leave your hotel.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  // Built from real sourced facts researched during experience seeding and
  // the ticket-intelligence build (Honda's 1962 origin, John Hugenholtz's
  // figure-8 design, the 13-titles-decided-at-Suzuka record, Suzuka's
  // first-ever Sprint weekend in 2027) — not invented, matches every other
  // hub-and-spoke event's pattern of drawing The Brief from real underlying
  // content. Added retroactively 29 Sep 2026 — this entry was never added
  // during the japanese-grand-prix-2027 -> japanese-grand-prix slug
  // correction (22 Sep 2026), which silently left the pack with no intro
  // write-up (see project_japanese_gp_2027_build_status memory).
  "japanese-grand-prix": {
    displayName: "Japanese Grand Prix",
    venueLine: "Held at Suzuka Circuit, Mie Prefecture — the sport's only figure-8 track, and the layout every driver still calls the hardest on the calendar.",
    heroFallbackImageSlug: "suzuka-circuit-main-gate",
    introText:
      "Honda built Suzuka in 1962 as a test track for its own cars, not a race circuit, and hired Dutch designer John Hugenholtz to lay it out — the result is the only figure-8 layout left in F1, crossing over itself via a bridge between Turn 8 and Turn 9. More world championships have been decided here than at any other circuit on the calendar: 13 titles settled at Suzuka, including some of the sport's most famous rivalries.\n\n2027 marks Suzuka's first-ever Sprint weekend, adding a Saturday Sprint Race and second qualifying session to a circuit that already asks more of drivers than almost anywhere else — the flowing Esses, the high-speed 130R, and the technical final chicane are still driven flat-out by only the most confident. Mie Prefecture itself sits between Nagoya and Osaka, giving you a genuine choice of base city rather than a single circuit town.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  // Built from real sourced facts researched during experience seeding and
  // the ticket-intelligence build (Shanghai Intl Circuit's role as F1's
  // first mainland China venue since 2004, the 2027 regular-weekend
  // format, the Jiading/Anting district location distinct from downtown
  // Shanghai) — not invented, matches every other hub-and-spoke event's
  // pattern. Added retroactively 29 Sep 2026 — never actually added during
  // the 23 Sep 2026 build session despite the build-status memory claiming
  // it was (see project_chinese_gp_2027_build_status memory correction).
  "chinese-grand-prix": {
    displayName: "Chinese Grand Prix",
    venueLine: "Held at Shanghai International Circuit, Jiading District — F1's return to mainland China after a five-year gap, on a circuit built in the shape of the Chinese character 上 (\"shang,\" for Shanghai).",
    heroFallbackImageSlug: "__no-image-yet__",
    introText:
      "Shanghai International Circuit opened in 2004 as F1's first venue on mainland China, and its layout is deliberately symbolic — the track traces the shape of the Chinese character 上 (\"shang\"), the first character in Shanghai's name. The circuit's signature Turn 1-2-3 complex is a long, tightening spiral that keeps widening the racing line long after most corners would have resolved, and it's one of the longest back straights on the calendar, built specifically to reward a bold overtake into Turn 14.\n\nThe circuit sits in Jiading District, in Shanghai's northwest, a genuinely different part of the city from the downtown Bund and French Concession most first-time visitors picture — this pack treats both as real options, with dedicated Jiading-area and downtown accommodation and dining content depending on how you want to split your trip. 2027 is a standard, non-Sprint weekend.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  // Built from real sourced facts researched during experience seeding
  // (Yas Marina Circuit's 2009 debut as the world's first F1 twilight race,
  // the ~4,700-fixture/600-million-lumen lighting installation, the
  // season-finale framing, the AUH/DXB dual-airport reality) — not
  // invented, matches every other hub-and-spoke event's pattern of drawing
  // The Brief from real underlying content.
  "abu-dhabi-grand-prix": {
    displayName: "Abu Dhabi Grand Prix",
    venueLine: "Held at Yas Marina Circuit — the season finale, and the race that started F1's twilight-to-night format in 2009.",
    heroFallbackImageSlug: "main-grandstand-yas-marina",
    introText:
      "Abu Dhabi closes the Formula 1 season, and it's done that every year since Yas Marina Circuit opened in 2009 as the sport's first-ever twilight race — a start in daylight, a finish under floodlights, powered by roughly 4,700 light fixtures switched on across less than 300 days of construction. Titles have been settled here more than once, and the crowd on a season-finale Sunday carries a different charge than any mid-season round.\n\nThis is also the one weekend on the F1 calendar built as much around off-track spectacle as the racing itself — Yasalam's after-race concerts run every night of the weekend on the same ticket, and the marina scene around the circuit's own superyacht harbour has become as much a part of Abu Dhabi's identity as the race. Season's-end atmosphere, headline music, and a genuine luxury layer beyond any single ticket product — all in one place.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  // Built from real sourced facts researched during experience seeding
  // (Chatrier's 1928 origin and 2020 retractable-roof rebuild, the red-clay
  // surface unchanged since 1928, Philippe Chatrier's own Olympic-tennis
  // advocacy behind the court's naming) — not invented, matches every other
  // hub-and-spoke event's pattern of drawing The Brief from real underlying
  // content.
  "french-open": {
    displayName: "French Open",
    venueLine: "Held at Stade Roland-Garros, in the 16th arrondissement of Paris — the only Grand Slam played on red clay.",
    heroFallbackImageSlug: "court-philippe-chatrier-suzanne-lenglen",
    introText:
      "Roland-Garros has been playing on the same red clay since 1928, and that surface changes everything about the tennis you're watching — higher bounces, longer rallies, a match that can run three and a half hours in the tournament's second week. Court Philippe-Chatrier still carries the name of the man who spent the 1970s and 80s fighting to get tennis back into the Olympics, and its 2020 rebuild added a retractable roof that turned this into the newest experience a 99-year-old tournament has ever created.\n\nThis isn't a tournament you can see all of from one seat. Grounds Pass holders can watch a top-10 player warm up ten feet away on a practice court before the crowds arrive, Court 14's semi-sunken bowl turns into the loudest room at the venue whenever a French player is drawn there, and the greenhouse-wrapped Court Simonne-Mathieu sits built directly into a working botanical garden. Add a city built around it — Auteuil's hidden Art Nouveau villas, Montmartre's hilltop views, a jazz cellar that's run every night since 1949 — and the tournament is only half the trip.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  // Built from real sourced facts researched during experience seeding
  // (COTA's 2012 opening, the Grand PrixView Thursday four-day expansion for
  // 2026, the Super Stage concert lineup, COTA sitting inside Austin itself
  // rather than needing a satellite day-trip city) — not invented, matches
  // every other hub-and-spoke event's pattern of drawing The Brief from real
  // underlying content.
  "united-states-grand-prix": {
    displayName: "United States Grand Prix",
    venueLine: "Held at Circuit of the Americas — the only purpose-built F1 circuit in the United States, a 15-minute drive from downtown Austin.",
    heroFallbackImageSlug: "us-gp-main-grandstand",
    introText:
      "Circuit of the Americas opened in 2012 as America's first purpose-built Formula 1 track in a generation, and since 2026 the weekend has included a genuine first of its own: Grand PrixView Thursday, a standalone fourth day of the race weekend built around F1 Academy track action and early Fan Zone access — on top of the usual Friday-Sunday structure. Austin didn't inherit this race from anywhere; it built the circuit specifically to bring F1 back to American soil, and the city has spent over a decade building an entire weekend's worth of culture around it.\n\nThis is also the one Grand Prix where the concerts are close to as big a draw as the racing — every headline set included on the same race ticket, no separate purchase needed (the 2027 line-up hadn't been announced as of this writing; 2026's bill was Maroon 5, Post Malone, and Alesso). And because COTA sits inside Austin itself rather than a satellite town, the whole city — Franklin Barbecue's line, South Congress, Sixth Street, Lady Bird Lake — is genuinely part of the trip, not a separate day-trip decision.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  // Built from real sourced facts researched during experience seeding
  // (Foro Sol's baseball-stadium origin threaded through the circuit's
  // final sector, the Rodríguez brothers' history behind the venue's name,
  // the altitude, and the genuine 2026 Día de Muertos calendar collision)
  // — not invented, matches every other hub-and-spoke event's pattern of
  // drawing The Brief from real underlying content.
  "mexico-city-grand-prix": {
    displayName: "Mexico City Grand Prix",
    venueLine: "Held at the Autódromo Hermanos Rodríguez — the highest-altitude circuit on the F1 calendar, where the final sector runs straight through a converted baseball stadium.",
    heroFallbackImageSlug: "foro-sol-mexico-city-gp-",
    introText:
      "F1's return to Mexico in 2015 came with one strange new addition: a section of track diverted straight through Foro Sol, a baseball stadium built inside the circuit in the 1990s. Nobody else on the calendar races through a stadium built for another sport entirely, and the noise it produces — every seat filled, every session, not just the race — is why Mexico City is consistently named one of the loudest weekends in F1.\n\nThe circuit itself carries real weight beyond the spectacle. It's named after Ricardo and Pedro Rodríguez, Mexico's first F1 stars, both killed racing years apart — the track's own history is a genuine part of what makes race weekend here feel different. Add the highest altitude of any circuit on the calendar, and race weekend falling in the same late-October/early-November window as the city's Día de Muertos Grand Parade most years — one of the biggest cultural weekends in Mexico, often overlapping with the Grand Prix rather than needing a separate trip — and this is a genuinely distinctive race on its own terms.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  // Built from real sourced facts researched during experience seeding
  // (Interlagos' Senna history and the S do Senna corner, the circuit's
  // 1990 shortening, Interlagos' no-GA grandstand-only ticket structure,
  // São Paulo's genuine scale as a standalone city rather than a satellite
  // town) — not invented, matches every other hub-and-spoke event's pattern
  // of drawing The Brief from real underlying content.
  "brazilian-grand-prix": {
    displayName: "São Paulo Grand Prix",
    venueLine: "Held at Autódromo José Carlos Pace (Interlagos) — one of F1's oldest and most demanding circuits, and Ayrton Senna's home track.",
    heroFallbackImageSlug: "interlagos-autodromo-jose-carlos-pace-venue-",
    introText:
      "Interlagos is one of the few circuits left on the calendar that hasn't been sanitized into a modern, run-off-heavy layout — the elevation changes are real, the bowl-shaped grandstands put fans genuinely close to the cars, and the S do Senna, named for the corner where Ayrton Senna made his opening move in the 1990s, still carries the weight of Brazil's biggest sporting hero. This is his home circuit, in his home city, and the crowd treats every race weekend accordingly.\n\nSão Paulo itself is not a satellite city built around a race — it's one of the largest cities in the world, with its own neighborhoods, food scene, and day-trip country beyond the circuit gates. Interlagos sells no General Admission ticket at all; every seat here is a reserved grandstand, which changes how you should think about buying in compared to most other Grands Prix.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  // Built from real sourced facts researched during experience seeding
  // (Lusail's 2004 MotoGP-era origin and the 2023 rebuild into a
  // 52,000-capacity venue, the world's-longest pit lane building fact, the
  // free metro-and-shuttle transit link, GA's real sellout by late Aug
  // 2026) — not invented, matches every other hub-and-spoke event's pattern
  // of drawing The Brief from real underlying content.
  "qatar-grand-prix": {
    displayName: "Qatar Grand Prix",
    venueLine: "Held at Lusail International Circuit — a 2004 motorcycle track rebuilt into the world's longest pit lane building, on the outskirts of Doha.",
    heroFallbackImageSlug: "qatar-gp-inside-lusail-circuit-mtymp2ma",
    introText:
      "Lusail ran real motorsport history — MotoGP's first-ever night race — nearly two decades before F1 arrived. The 2023 rebuild that turned it into today's 52,000-capacity venue, with a 402-metre pit lane building and 50 pit boxes, the largest on the calendar, didn't touch the layout underneath it. You're racing on a track that earned its reputation before this sport ever noticed it.\n\nThis is also a genuinely affordable race by F1 standards. Getting to the circuit costs nothing extra either: the Doha Metro Red Line plus the ticket-holder shuttle is free with any race ticket, a rarity on this calendar.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  // Built from real sourced facts researched during experience seeding
  // (the 2021 reprofile and its near-5-second-faster lap record, the
  // circuit reverting to public parkland/running paths 361 days a year, the
  // Piastri Grandstand's 2026 opening opposite the McLaren garage, the 2027
  // Sprint format) — not invented, matches every other hub-and-spoke
  // event's pattern of drawing The Brief from real underlying content.
  "australian-grand-prix": {
    displayName: "Australian Grand Prix",
    venueLine: "Held at Albert Park Circuit, a 5.278km lakeside street circuit three kilometres south of Melbourne's CBD — public parkland 361 days a year, an FIA Grade 1 racetrack for one week each April.",
    heroFallbackImageSlug: "albert-park-circuit-inside-the-track-mu9c6dq0",
    introText:
      "Albert Park is unusual among street circuits because it doesn't trade racing quality for spectacle — the 2021 reprofile turned it into a genuinely fast, flowing 14-turn layout, nearly five seconds a lap quicker than the old configuration managed in over two decades. For 361 days a year the same tarmac is a running and cycling path around the lake; for one week each April, it's a Grand Prix circuit with a world championship's worth of history layered into ordinary parkland — Senna's last win, Webber's first point, Brundle's Turn 3 cartwheel, all happened on roads most Melburnians jog past every other week of the year.\n\n2027 brings a real first for the circuit's newest chapter: the Piastri Grandstand, opened in 2026 directly opposite the McLaren garage, named for a driver who came up through Melbourne's own local karting scene before most of the world had heard of him. It's also a Sprint weekend — Practice 1 and Sprint Qualifying on Friday, the Sprint Race and Qualifying on Saturday, the Grand Prix on Sunday — a genuinely different rhythm from a standard three-day race weekend.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  // Real, sourced facts from experience research, 27 Sep 2026 (Monza's 1922
  // banked-oval origin, Verstappen's 2025 pole/Barrichello's 2003 race-speed
  // records, Italy's unbroken F1-calendar presence since 1950, the confirmed
  // 2027 Sprint-format return) — not invented, matches every other
  // hub-and-spoke event's pattern of drawing The Brief from real underlying
  // content. Added retroactively after this event's classic->hub-and-spoke
  // migration (Phase B, 20 Sep 2026) shipped without an entry here — see
  // migrate-from-classic-to-hub-spoke skill §4d.
  // Added as part of the classic->hub-and-spoke migration, 12 Oct 2026 —
  // per migrate-from-classic-to-hub-spoke skill §4d, added in the SAME
  // session as the spoke build, not deferred (the exact gap that bit
  // Italian GP 5 weeks late). introText draws from the event row's real
  // editorialOverview and preTripBriefLines content.
  "belgian-grand-prix": {
    displayName: "Belgian Grand Prix",
    venueLine: "Held at Circuit de Spa-Francorchamps, the longest circuit on the F1 calendar, and the one most drivers on the current grid name as their favourite.",
    heroFallbackImageSlug: "eau-rouge-raidillon-gold3-",
    introText:
      "Spa-Francorchamps is 7.004 kilometres of road climbing and dropping through the Ardennes forest, corners named after the villages and landmarks they pass through, not a letter or a number. It's the longest circuit on the calendar, and the one most drivers on the current grid cite as their favourite, for a simple reason: nowhere else combines this much elevation change, this much genuine high-speed commitment, with weather that can turn in the time it takes to drive from one corner to the next.\n\nThis pack is built around one idea: Spa is not a single experience, it's a circuit you roam. A Bronze General Admission ticket unlocks most of the 7km lap, the Kemmel Straight bank, the Pouhon mound, the Fan Zone at the base of Raidillon. Grandstand tickets, Gold 3 at Raidillon above all, give you a fixed, covered seat at one specific corner. The choice between them shapes what kind of weekend this actually is.\n\nThe Ardennes micro-climate is worth knowing before you arrive, July temperatures typically run 18 to 26 degrees Celsius, but it's genuinely possible for one part of the circuit to be dry while another, a few kilometres away, is in a downpour. Everything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  "miami-grand-prix": {
    displayName: "Miami Grand Prix",
    venueLine: "Held at the Miami International Autodrome, a 19-turn circuit built fresh every year around Hard Rock Stadium's own car parks in Miami Gardens.",
    heroFallbackImageSlug: "miami-gp-autodrome-circuit-",
    introText:
      "There's no permanent racetrack under any of this. The Miami International Autodrome is built each year in and around Hard Rock Stadium's parking lots, a 5.41-kilometre, 19-turn lap that Apex Circuit Design simulated 36 different versions of before settling on the one that's run since 2022. It splits into two distinct halves — a fast, flowing opening sector, then a tight, technical stadium maze with real elevation change threaded between parking structures and flyovers — which is why Miami consistently produces some of the calendar's most unpredictable racing rather than a procession.\n\nMiami race week runs on two tracks at once: the actual Grand Prix, and a parallel entertainment and dining scene genuinely significant enough to be the reason some visitors fly in at all. Carbone Beach's supper club on the sand, Hard Rock Beach Club's trackside concert lineup, and a free beachfront Fan Fest at Lummus Park all run alongside the sessions themselves — South Beach, roughly 30-45 minutes from the circuit, is where most of that happens.\n\nEverything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  "italian-grand-prix": {
    displayName: "Italian Grand Prix",
    venueLine: "Held at Autodromo Nazionale Monza — F1's fastest circuit, and the only Grand Prix run every season since the World Championship began in 1950.",
    heroFallbackImageSlug: "monza-inside-the-venue-mu7cm8il",
    introText:
      "Monza opened in 1922, built in just 110 days specifically to combine a road course with a banked oval — the banking is still standing inside the park today, unused by F1 since a fatal 1961 accident but never demolished. Nobody calls it by its full name. It's the Temple of Speed, and the title is earned: this is still the fastest circuit on the calendar, with Max Verstappen's 2025 pole lap averaging over 164mph and Rubens Barrichello's 2003 race win still standing as the fastest Grand Prix ever run, over two decades later.\n\nItaly is one of only two countries — alongside Britain — that has had a round on every single F1 calendar since the World Championship started in 1950, and Monza has hosted every one of them but a single year at Imola. The result is a crowd unlike any other stop on the calendar: this is Ferrari's home race, and the tifosi's red takes over the grandstands and the forest around them in a way no other venue replicates.\n\n2027 adds a genuine first in Monza's modern era — its return to the Sprint format for the first time since 2021, as part of a three-year deal running through 2029. Everything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
  "saudi-arabian-grand-prix": {
    displayName: "Saudi Arabian Grand Prix",
    venueLine: "Held at Jeddah Corniche Circuit — the fastest street circuit in the world, run entirely after dark directly on the Red Sea waterfront.",
    heroFallbackImageSlug: "saudi-gp-circuit-overview-",
    introText:
      "Jeddah Corniche Circuit is 6.174km with 27 corners, threaded along the Corniche waterfront — the fastest street circuit on the entire calendar, run on concrete pillars where the surrounding water genuinely shapes the view from several vantage points around the lap. A night race under floodlights isn't just spectacle here; it's a practical response to the region's daytime heat, and it reshapes everything from gate times to what you pack for the weekend.\n\nFor most international visitors, this will be a first trip to Saudi Arabia, which only opened fully to tourism in recent years. That makes the basics worth sorting before you land, not during: a tourist eVisa applied for in advance, the reality of a nationwide dry country with no hospitality-tier exception, and a dress code that's genuinely relaxed for foreign visitors but still calls for modest coverage in public. None of it is difficult once you know about it ahead of time.\n\nThe circuit sits directly inside Jeddah itself, not out in the desert — the Corniche waterfront corridor also holds the Floating Mosque, an open-air sculpture promenade, and Al-Balad's UNESCO-listed old town, all genuinely reachable on foot or a short ride from the gates. Everything you need to plan the trip: costs, tickets, where to stay, where to eat, and the detail that only matters once you're actually going.",
  },
};

export default async function HubPage({ slug, from }: { slug: string; from?: string }) {
  const { event, dateRange, linkedExperiences } = await getSpokeData(slug);
  const spokes = getSpokesForEvent(slug);
  const config = INTRO_BY_EVENT[slug];

  // Evergreen-slug events (seasonYear set, e.g. "wimbledon") need the year
  // appended dynamically wherever displayName renders — INTRO_BY_EVENT's
  // displayName strings stay year-free by design (same static string every
  // edition), since hardcoding "Wimbledon 2027" here would just recreate
  // next year's version of the same staleness problem this field already
  // caused once. Non-evergreen events (no seasonYear) render unchanged.
  //
  // seasonYear still gates WHETHER a year is appended (only evergreen-slug
  // events set it — appending editionYear unconditionally here would wrongly
  // add a year suffix to every other INTRO_BY_EVENT entry, e.g. Bahrain GP,
  // which has editionYear set but no seasonYear and should render with no
  // year at all). But the VALUE appended must be event.editionYear, not
  // event.seasonYear — found live, 24 Nov 2026, on Singapore GP's 2026->2027
  // rollover: the rollover script correctly rolls editionYear forward every
  // time, but seasonYear (semantically "the edition this row was seeded
  // under" at the Wimbledon evergreen-slug migration) is a separate column
  // the rollover process never touches, so this line kept appending the
  // stale 2026 seasonYear to the hero h1 while every date-driven field
  // elsewhere on the same page correctly showed 2027.
  const displayEventName = config?.displayName
    ? event.seasonYear ? `${config.displayName} ${event.editionYear}` : config.displayName
    : event.name;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { hasPurchased, justPurchased, justPurchasedProductType, isPro, purchasedProductTypes } = await getPurchaseStatus(slug, event.id, event.isHidden);

  // Past-event purchase gate — same end-of-day UTC compare as the classic
  // pack (app/event-pack/[slug]/page.tsx), so a pack whose event already
  // happened stops offering new purchases but stays readable for anyone who
  // already bought it. endDate is a bare date string ("2026-07-12"), which
  // JS parses as UTC midnight — comparing directly against `new Date()`
  // would flip the pack to "past" for the entire final day.
  //
  // Deliberately NOT read from `event.endDate` above — that comes from
  // getSpokeData()'s unstable_cache (1-hour revalidate, shared tag), and a
  // stale cached endDate here means a pack for a real, live, rescheduled-
  // or-rolled-over event could wrongly show "Event ended" and hide the
  // purchase CTA for up to an hour — a silent revenue loss, not just a
  // cosmetic staleness issue. The rest of getSpokeData()'s payload (pricing
  // config, experience lists, etc.) is fine to stay cached; endDate is the
  // one field whose staleness has direct purchase-gating consequences, so
  // it gets its own tiny uncached lookup instead. Same reasoning + pattern
  // as SpokeShell.tsx's own endDate query. Founder decision, 21 Nov 2026.
  const liveEndDate = await getLiveEventEndDate(event.id);
  const isEventPast = !!liveEndDate && new Date() > new Date(`${liveEndDate}T23:59:59Z`);
  const pricing = await getPackPricing(slug, event.packCurrency);
  // Mini-packs pilot — null for every event outside the 3 piloted slugs, so
  // the "OR JUST WHAT YOU NEED" block and per-spoke tile badges below both
  // no-op automatically for every other hub-and-spoke event.
  const miniPackPricing = getMiniPackPricing(slug);
  const showTicketIntelligence = await hasTicketIntelligence(event.id);
  const showTennisTicketIntelligence =
    event.sport === "tennis" && (await hasTennisTicketIntelligence(event.id, event.editionYear));
  const initiallySaved = user ? await isEventPackSaved(event.id) : false;
  const myRating = user ? await getMyEventPackRating(event.id) : null;

  // Full-gate pilot (Bahrain GP, 29 Sep 2026) — same env-var-driven flag as
  // SpokeShell.tsx. Blank/unset FULLY_GATED_EVENTS → isFullyGated always
  // false → tile badges render exactly as before this change. Kept in sync
  // with SpokeShell's own copy of this check so a locked spoke never shows
  // "Free" on the hub grid while its own page shows "Guide exclusive".
  const fullyGatedEvents = (process.env.FULLY_GATED_EVENTS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const isFullyGated = fullyGatedEvents.includes(slug);

  const hubHeroUrl = event.heroImageUrl ?? (config ? getSpokeImage(linkedExperiences, config.heroFallbackImageSlug) : null);

  // "Worth Reading" — pack-side counterpart to the blog's own "Get the full
  // guide" sidebar link. Event-tagged articles first, same-sport fallback,
  // capped at 3, renders nothing if truly empty — see getArticlesForEvent.
  const relatedArticles = await getArticlesForEvent(event.id, event.sport);

  // Quick reference rows — address and official ticketing link are built
  // from the real sportingEvents record (not hardcoded), prepended to any
  // event-specific rows (emergencies, etc.) from QUICK_REFERENCE_BY_EVENT.
  const quickReference: Array<{ label: string; value: string; href?: string; linkLabel?: string }> = [];
  // Multi-venue events whose own QUICK_REFERENCE_BY_EVENT entry already
  // provides real per-venue "Address — <city>" rows (border-gavaskar-
  // trophy-2027) suppress this generic single-Address block entirely —
  // otherwise it would show a confusing 4th, combined-string Address row
  // alongside the 3 real per-venue ones. Added 9 Oct 2026, same reasoning
  // as the "Venues in this guide" row already carrying multi-venue content
  // this generic block can't.
  const SUPPRESS_GENERIC_ADDRESS_ROW = new Set(["border-gavaskar-trophy-2027"]);
  if (event.venueName && event.venueAddress && !SUPPRESS_GENERIC_ADDRESS_ROW.has(slug)) {
    // A text-search Maps URL built from name+address doesn't always resolve
    // to the correct pin (confirmed broken for COTA, 5 Sep 2026) — per-slug
    // override with a verified, real Google Maps place link where needed.
    const VENUE_MAP_LINK_OVERRIDE: Record<string, string> = {
      "united-states-grand-prix": "https://maps.app.goo.gl/zN7GPcSxKsSMYH3i6",
      "brazilian-grand-prix": "https://maps.app.goo.gl/msfgaF4VXueyb4FX8",
      "italian-grand-prix": "https://maps.app.goo.gl/jfZbSWM55Be2HoJY7",
      // Founder-supplied, verified correct link — the auto-generated
      // text-search URL wasn't resolving to Suzuka Circuit correctly.
      "japanese-grand-prix": "https://maps.app.goo.gl/Z8KTdpjkhmYV7qg66",
      // Founder-supplied, verified correct link — the auto-generated
      // text-search URL wasn't resolving to Shanghai International Circuit
      // correctly (2 Oct 2026).
      "chinese-grand-prix": "https://maps.app.goo.gl/H5NmBHZFqcPXr2neA",
    };
    quickReference.push({
      label: "Address",
      value: `${event.venueName}, ${event.venueAddress}`,
      href: VENUE_MAP_LINK_OVERRIDE[slug] ?? `https://maps.google.com/?q=${encodeURIComponent(`${event.venueName}, ${event.venueAddress}`)}`,
      linkLabel: "Open in Maps",
    });
  }
  if (event.ticketingUrl) {
    quickReference.push({ label: "Official ticketing", value: new URL(event.ticketingUrl).hostname.replace("www.", ""), href: event.ticketingUrl, linkLabel: "Visit" });
  }
  quickReference.push(...(QUICK_REFERENCE_BY_EVENT[slug] ?? []));

  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <PostHogPageContext sport={event.sport} eventSlug={event.slug} eventName={event.name} />
      <HomepageNav email={user?.email ?? null} />

      {/* Hero — same structure, sizes, and gradient as the classic pack's
          masthead (app/event-pack/[slug]/page.tsx) so a visitor moving
          between a classic pack and a hub-and-spoke pack sees continuous
          site chrome, not two different products. */}
      <div className="relative h-[38vh] min-h-[220px] overflow-hidden bg-[#0A0A0A]">
        {hubHeroUrl && (
          <Image
            src={hubHeroUrl}
            alt={displayEventName}
            fill
            className={`object-cover opacity-90 ${slug === "shanghai-masters" ? "lg:object-[center_65%]" : ""} ${slug === "brazilian-grand-prix" ? "lg:object-[center_70%]" : ""} ${slug === "australian-grand-prix" ? "lg:object-[center_75%]" : ""} ${slug === "hungarian-grand-prix" ? "lg:object-[center_35%]" : ""} ${slug === "miami-grand-prix" ? "lg:object-[center_15%]" : ""}`}
            sizes="100vw"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 px-8 pb-8 max-w-5xl mx-auto">
          <span className="inline-block text-xs font-black tracking-widest uppercase text-black bg-[#AAFF00] px-3 py-1 rounded-sm mb-3">
            {SPORT_LABELS[event.sport] ?? event.sport} · Event Guide
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight tracking-tight max-w-2xl">
            {displayEventName}
          </h1>
          <p className="mt-1.5 text-white/70 text-sm">{dateRange}</p>
          <p className="mt-0.5 text-white/50 text-xs">
            {event.venueName}
            {event.venueAddress ? ` · ${event.venueAddress.split(",").slice(2).join(",").trim()}` : ""}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 sm:px-8 py-10">
        {/* One-time celebratory banner — justPurchased is derived
            server-side from the real purchases.createdAt timestamp (see
            getPurchaseStatus), never from a client-controlled query param.
            A ?purchased=1-style flag would be trivially fakeable by hand-
            editing the URL; this can't be, since it's checked against our
            own DB write.

            Mini-packs pilot — copy now branches on justPurchasedProductType
            instead of always claiming the whole event pack is unlocked.
            Caught live by the founder, 15 Sep 2026: buying only the Ticket
            Guide showed "Bahrain Grand Prix... is unlocked", which wrongly
            implied Hotels/Itinerary and everything else was unlocked too. */}
        {justPurchased && (
          <div className="mb-8 rounded-sm border border-[#AAFF00]/40 bg-[#AAFF00]/10 px-5 py-4 max-w-2xl">
            {justPurchasedProductType === "full_pack" ? (
              <>
                <p className="text-sm font-black text-[#AAFF00]">🎉 You&apos;re in — {displayEventName} is unlocked</p>
                <p className="text-xs text-[#A3A3A3] mt-1">Every guide below now shows our full curated picks and booking detail.</p>
              </>
            ) : (
              <>
                <p className="text-sm font-black text-[#AAFF00]">
                  🎉 You&apos;re in — {MINI_PACK_LABEL_BY_PRODUCT_TYPE[justPurchasedProductType] ?? "your guide"} is unlocked
                </p>
                <p className="text-xs text-[#A3A3A3] mt-1">
                  That guide now shows {MINI_PACK_UNLOCK_DESCRIPTION_BY_PRODUCT_TYPE[justPurchasedProductType] ?? "our full curated picks and booking detail"}. Every other guide stays as it was —
                  get the full Event Guide for everything at once.
                </p>
              </>
            )}
          </div>
        )}

        {isEventPast && <EventEndedBanner hasAccess={hasPurchased} />}

        {/* Journey Map, Plan stage — per the UX Journey Map spec (20 Nov
            2026). Cross-sport surface (hub-and-spoke spans F1, tennis,
            cricket, golf, etc.), so variant="neutral", same grouping as
            Trip Planner/Trip Board. No generic "Prepare" commentary here —
            spec is explicit the landing page gets the map only, not
            continuation copy. */}
        <div className="mb-8">
          <p className="text-xs font-black tracking-widest uppercase text-[#AAFF00] mb-3">Where You Are in the Journey</p>
          <JourneyMap currentStage="plan" variant="neutral" />
        </div>

        {/* Favourite/Share row — per beta feedback 4 Aug 2026. Favouriting
            requires sign-in (same as saving an experience); a signed-out
            visitor sees only Share, not a toggle they can't use. */}
        <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
          <div className="flex items-center gap-3 flex-wrap">
            {user && <FavouriteToggle sportingEventId={event.id} slug={slug} initiallySaved={initiallySaved} />}
            <ShareGuideButton slug={slug} eventName={event.name} />
            {user && <RateGuideButton sportingEventId={event.id} slug={slug} initialRating={myRating} />}
          </div>
          {from === "cockpit" && (
            <Link
              href="/formula-1"
              className="flex-shrink-0 text-xs text-[#AAFF00] hover:text-[#BBFF33] font-semibold underline underline-offset-2 transition-colors"
            >
              ← Back to F1 Cockpit
            </Link>
          )}
          {from === "tennis-cockpit" && (
            <Link
              href="/tennis"
              className="flex-shrink-0 text-xs text-[#AAFF00] hover:text-[#BBFF33] font-semibold underline underline-offset-2 transition-colors"
            >
              ← Back to Tennis Cockpit
            </Link>
          )}
        </div>

        {/* Intro + purchase CTA — same 2-column layout as the classic pack
            (page.tsx ~line 622: lg:grid lg:grid-cols-3 lg:gap-12, text in
            lg:col-span-2, pricing aside sticky in the 3rd column). Fixed
            1 Aug 2026 — this previously stacked the CTA below Quick
            Reference/Pre-trip brief instead of docking it beside the
            intro, pushing it far down the page compared to every classic
            pack event. */}
        <div className="lg:grid lg:grid-cols-3 lg:gap-12">
          <div className="lg:col-span-2">
            {config?.venueLine && (
              <p className="text-sm text-[#A3A3A3] leading-7 mb-3 max-w-2xl">{config.venueLine}</p>
            )}
            {config?.introText && (
              <div className="max-w-2xl">
                {config.introText.split("\n\n").map((para, i) => (
                  <p key={i} className="text-sm text-[#A3A3A3] leading-7 mb-3 last:mb-0">{para}</p>
                ))}
              </div>
            )}
          </div>

          {/* Purchase CTA — real Dodo checkout, gated by the same
              server-verified hasPurchased check every spoke uses (see
              getPurchaseStatus in _lib/getSpokeData.ts). Not shown once
              purchased — the spoke tiles below already read "Unlocked"
              content for a returning buyer, so a second buy prompt here
              would be redundant. Free-event branch mirrors the classic
              pack's exact markup (page.tsx ~line 731) — an anonymous
              visitor still needs to sign in to actually get free access
              (grantFreeAccess only runs for a logged-in user), so this is
              a real "Sign in for free access" CTA, not a no-button dead
              end. Label style matches Quick Reference/Pre-trip brief
              (font-semibold, not font-black) for visual consistency. */}
          {!hasPurchased && pricing && !isEventPast && (
            <aside className="mt-8 lg:mt-0">
              <div className="rounded-sm border border-[#AAFF00]/30 bg-[#AAFF00]/5 p-5 lg:sticky lg:top-6">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#AAFF00] mb-2">Unlock the full guide</p>
                <p className="text-sm text-[#A3A3A3] leading-6 mb-4">
                  Buying the Event Guide unlocks our curated picks, tactical booking detail, and the full day-by-day itinerary across all of them.
                </p>
                {pricing.freeAccessEnabled ? (
                  <>
                    <p className="text-2xl font-black text-white mb-1">Free</p>
                    <p className="text-xs text-[#6A6A6A] mb-4">Free access, no card needed</p>
                    <Link
                      href={`/sign-in?next=/event-pack/${slug}`}
                      className="w-full inline-flex items-center justify-center px-6 py-3 rounded-sm bg-[#AAFF00] text-black text-sm font-black hover:bg-[#BBFF33] transition-colors"
                    >
                      Sign in for free access
                    </Link>
                  </>
                ) : (
                  <>
                    <p className="text-2xl font-black text-white mb-4">
                      {pricing.priceDisplay}
                      <LocalCurrencyHint baseAmount={parseFloat(pricing.priceDisplay.replace(/[^0-9.]/g, ""))} baseCurrency={pricing.currency} />
                    </p>
                    {pricing.isEarlyBird && pricing.earlyBirdDisplay !== pricing.standardDisplay && (
                      <p className="-mt-3 mb-4 text-xs text-[#6A6A6A]">
                        Rises to {pricing.standardDisplay} after{" "}
                        {new Date(pricing.earlyBirdCutoff).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                      </p>
                    )}
                    {pricing.dodoProductId ? (
                      <DodoCheckout
                        productId={pricing.dodoProductId}
                        sportingEventId={event.id}
                        eventSlug={slug}
                        eventName={displayEventName}
                        priceTier={pricing.isEarlyBird ? "early_bird" : "standard"}
                        successUrl={user?.email
                          ? `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/event-pack/${slug}`
                          : `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/event-pack/${slug}/welcome`}
                        buttonClassName="w-full inline-flex items-center justify-center px-6 py-3 rounded-sm bg-[#AAFF00] text-black text-sm font-black hover:bg-[#BBFF33] transition-colors"
                        label="Get the Guide"
                      />
                    ) : (
                      <p className="text-xs text-[#6A6A6A]">Checkout coming soon.</p>
                    )}
                    {/* Annual Pro upsell — same placement/copy pattern as the
                        classic pack's own CTA (page.tsx ~line 709-716), just
                        without the price per founder instruction (25 Aug
                        2026) — the price already lives on /pro itself.
                        Gated on !isPro same as the classic pack, so an
                        existing Pro subscriber never sees this. */}
                    {!isPro && (
                      <p className="mt-4 text-xs text-[#6A6A6A] text-center">
                        Or get this + every future pack with{" "}
                        <Link href="/pro" className="underline hover:text-[#AAFF00] transition-colors">
                          Annual Pro subscription
                        </Link>
                      </p>
                    )}
                  </>
                )}
              </div>
            </aside>
          )}
        </div>

        {/* Event-specific testimonial pull-quote — curator-flagged via
            featuredTestimonial on event_pack_feedback, filtered to this
            event. Same !hasPurchased gate as the CTA box above and the
            mini-packs section below: it exists to support the purchase
            decision, so it disappears the moment someone has already
            bought, exactly like those two sections. Renders nothing if
            this event has no featured testimonial yet — most events don't,
            so this is expected to be invisible on most packs for now. */}
        {!hasPurchased && <EventTestimonial sportingEventId={event.id} />}

        {/* Mini-packs pilot (Bahrain GP / Singapore GP / Shanghai Masters,
            Sep 2026) — 3 individual-spoke guides sold alongside the full
            pack. Deliberately pulled OUT of the 2-column intro/CTA grid
            above and rendered as its own full-width strip — that grid is a
            CSS Grid row, and stacking these 3 rows inside the sidebar
            column made it taller than the intro-text column, which Grid
            then stretched to match, leaving a large dead gap in the intro
            column before "Plan your trip" (caught live by the founder, 15
            Sep 2026 screenshot). This section has no such pairing to
            stretch against, so it can't reproduce that bug. Only renders
            for a slug in MINI_PACK_PRICING; every other hub-and-spoke
            event's layout here is unchanged. Each card swaps its buy
            button for an owned/coming-soon state — same per-product logic
            as before, just relaid out as cards instead of list rows.

            !hasPurchased gate added 15 Sep 2026 — a full-pack owner already
            has every mini-pack's content unlocked (isSpokeUnlocked treats
            hasPurchased as unlocking all 3), so offering to buy them
            individually here was a real bug, not just visual clutter: a
            full-pack buyer's own account still showed 3 "Get the Guide"
            buttons for content they already owned. Matches the exact gate
            the full-pack box above already uses. */}
        {miniPackPricing && !hasPurchased && !isEventPast && (
          <div className="mt-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#AAFF00] mb-4">Or just what you need</p>
            {/* Deliberately quieter than "Unlock the full guide" above —
                plain dark surface (no green tint/border), muted label
                instead of a green uppercase eyebrow, outline button instead
                of solid fill. First pass matched the full-pack box's
                styling exactly, which made all 4 boxes compete as equals
                and read as cluttered (caught live by the founder, 15 Sep
                2026 screenshot) — lightening these 3 restores "one clear
                primary offer, three quiet secondary ones" without changing
                the underlying Option C layout (still its own full-width
                section, not nested in the sidebar grid). */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {(Object.keys(miniPackPricing) as Array<keyof typeof miniPackPricing>).map((spokeId) => {
                const entry = miniPackPricing[spokeId];
                const productType = MINI_PACK_PRODUCT_TYPE_BY_SPOKE[spokeId];
                const owned = purchasedProductTypes.has(productType);
                return (
                  <div key={spokeId} className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4 flex flex-col gap-2">
                    <div>
                      <p className="text-sm font-semibold text-white mb-1">{entry.label}</p>
                      <p className="text-xs text-[#6A6A6A] leading-5">{MINI_PACK_DESCRIPTION[spokeId]}</p>
                    </div>
                    <p className="text-base font-black text-white mt-1">
                      {entry.priceDisplay}
                      <LocalCurrencyHint baseAmount={parseFloat(entry.priceDisplay.replace(/[^0-9.]/g, ""))} baseCurrency={pricing?.currency ?? "USD"} />
                    </p>
                    {owned ? (
                      <span className="text-xs font-black text-[#AAFF00]">✓ You have this</span>
                    ) : entry.dodoProductId ? (
                      <DodoCheckout
                        productId={entry.dodoProductId}
                        sportingEventId={event.id}
                        eventSlug={slug}
                        eventName={displayEventName}
                        priceTier="standard"
                        productType={productType}
                        successUrl={user?.email
                          ? `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/event-pack/${slug}/${spokeId}`
                          : `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/event-pack/${slug}/welcome`}
                        buttonClassName="w-full inline-flex items-center justify-center px-4 py-2 rounded-sm border border-[#AAFF00]/50 text-[#AAFF00] text-xs font-black hover:bg-[#AAFF00]/10 transition-colors"
                        label="Get the Guide"
                      />
                    ) : (
                      <span className="text-xs text-[#6A6A6A]">Checkout coming soon.</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Ticket Intelligence card — showTicketIntelligence is a real
            data-driven check (does this event have any
            circuit_seating_profile rows?), not a hardcoded per-slug list —
            see the hasTicketIntelligence import comment above for why.
            Separate block from the mini-pack grid below.
            Deliberately its OWN "Or just what you need"-style header when
            the mini-pack grid isn't rendered for this event (Brazilian GP
            has no miniPackPricing entry), so it doesn't look orphaned; when
            both exist for the same event in future, this renders as its
            own section immediately after the mini-pack grid rather than
            forcing a 4th card into that grid's 3-column layout. No
            !hasPurchased gate — see founder decision 26 Sep 2026: a
            full-pack buyer hasn't purchased this separately and it isn't
            bundled in, so it stays visible and simply reads "✓ You have
            this" once purchasedProductTypes actually contains
            "ticket_intelligence".

            Title/copy sharpened 26 Sep 2026 per founder — when the Ticket
            Guide mini-spoke ALSO exists for an event, "Ticket Guide" (a
            static, same-for-everyone editorial write-up) and "Ticket
            Intelligence" (a personalized quiz result) read as two
            competing products with no obvious reason to pick one. "Your
            Personalized Seat Match" as the title, plus copy that leads
            with "personalized"/"your answers" rather than "ticket," makes
            the distinction legible without relying on a shopper reading
            both one-line descriptions closely enough to spot it
            themselves.

            "Find your seat" section header added 27 Sep 2026 per founder —
            previously this block rendered with NO section title at all
            when miniPackPricing existed for the event (only the
            "Or just what you need" label shown when it didn't), so the
            card looked orphaned/unlabeled under the mini-pack grid. Always
            show a "Find your seat" header now, regardless of whether
            miniPackPricing exists. */}
        {showTicketIntelligence && (
          <div className="mt-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#AAFF00] mb-4">Find your seat</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4 flex flex-col gap-2">
                <div>
                  <p className="text-sm font-semibold text-white mb-1">Your Personalized Seat Match</p>
                  <p className="text-xs text-[#6A6A6A] leading-5">
                    Answer 6 questions about how YOU want to watch — get matched to the exact seat that fits
                  </p>
                </div>
                {purchasedProductTypes.has("ticket_intelligence") ? (
                  // Real link, not a dead-end span — the quiz page itself
                  // already redirects an already-purchased signed-in buyer
                  // straight to /result (see ticket-intelligence/[slug]/
                  // page.tsx's alreadyPurchased gate), so this correctly
                  // lands on the real result rather than the quiz. Bug
                  // found live 26 Sep 2026: the 3 mini-guide cards use a
                  // plain <span> here too, which is fine for them since
                  // their content is reachable via the spoke tile grid
                  // below — Ticket Intelligence has no equivalent
                  // always-visible tile elsewhere on this page, so its own
                  // "✓ You have this" was a genuine dead end.
                  <Link
                    href={`/ticket-intelligence/${slug}`}
                    className="w-full inline-flex items-center justify-center px-4 py-2 rounded-sm border border-[#AAFF00]/50 text-[#AAFF00] text-xs font-black hover:bg-[#AAFF00]/10 transition-colors"
                  >
                    ✓ View Your Match
                  </Link>
                ) : (
                  <Link
                    href={`/ticket-intelligence/${slug}`}
                    className="w-full inline-flex items-center justify-center px-4 py-2 rounded-sm border border-[#AAFF00]/50 text-[#AAFF00] text-xs font-black hover:bg-[#AAFF00]/10 transition-colors"
                  >
                    Get Your Match
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tennis Ticket Intelligence card — same visual pattern as F1's
            above, but no purchase gate (this pilot has no commerce layer —
            see Stage 2 Authorization §7), so always a plain "Get Your
            Match" link. Copy says "7 questions"/"seating option" to match
            the tennis quiz's real question count and its arena+stage+
            seating (not single-grandstand) result shape — founder
            direction, 20 Oct 2026. */}
        {showTennisTicketIntelligence && (
          <div className="mt-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#AAFF00] mb-4">Find your seat</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-sm border border-[#2A2A2A] bg-[#141414] p-4 flex flex-col gap-2">
                <div>
                  <p className="text-sm font-semibold text-white mb-1">Your Personalized Ticket Match</p>
                  <p className="text-xs text-[#6A6A6A] leading-5">
                    Answer 7 questions about how YOU want to watch — get matched to the exact ticket option that fits
                  </p>
                </div>
                <Link
                  href={`/ticket-intelligence/tennis/${slug}?from=${slug}`}
                  className="w-full inline-flex items-center justify-center px-4 py-2 rounded-sm border border-[#AAFF00]/50 text-[#AAFF00] text-xs font-black hover:bg-[#AAFF00]/10 transition-colors"
                >
                  Get Your Match
                </Link>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center gap-4 mt-10 mb-4">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#AAFF00]">Plan your trip</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {spokes.map((spoke) => {
            const imageUrl = spoke.imageOverride ?? getSpokeImage(linkedExperiences, spoke.imageSlug);
            return (
              <Link
                key={spoke.id}
                href={`/event-pack/${slug}/${spoke.id}`}
                className={`group relative rounded-sm overflow-hidden border transition-colors min-h-[180px] flex flex-col justify-end ${
                  isSpokeUnlocked(spoke.id, { hasPurchased, purchasedProductTypes }) ? "border-[#AAFF00]/60 hover:border-[#AAFF00]" : "border-[#2A2A2A] hover:border-[#AAFF00]"
                }`}
              >
                {imageUrl && (
                  <Image
                    src={imageUrl}
                    alt=""
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/10" />

                {/* Unlocked state applies uniformly to every tile once
                    hasPurchased is true, regardless of each spoke's own
                    status (public/teaser/gated) — the whole grid should
                    visibly read as transformed post-purchase, not just
                    individual spoke pages. Solid fill (not just an outline)
                    is the deliberate visual difference from the free-state
                    badges below.

                    Mini-packs pilot — for tickets/hotels/itinerary only,
                    isSpokeUnlocked also treats owning just that spoke's own
                    mini-pack as unlocked, so a Tickets-Guide-only buyer sees
                    that one tile read "✓ Unlocked" while Hotels/Itinerary
                    (and everything else) still show the locked badge. For
                    every other spoke id this is identical to hasPurchased. */}
                {isSpokeUnlocked(spoke.id, { hasPurchased, purchasedProductTypes }) ? (
                  <span className="absolute top-3 right-3 text-[9px] font-black tracking-widest uppercase rounded-sm px-2 py-0.5 bg-[#AAFF00] text-black">
                    ✓ Unlocked
                  </span>
                ) : (
                  <span
                    className={`absolute top-3 right-3 text-[9px] font-black tracking-widest uppercase rounded-sm px-2 py-0.5 border backdrop-blur-sm ${
                      miniPackPricing && MINI_PACK_PRODUCT_TYPE_BY_SPOKE[spoke.id]
                        ? "text-amber-400 border-amber-400/50 bg-black/30"
                        : isFullyGated
                        ? "text-amber-400 border-amber-400/50 bg-black/30"
                        : spoke.status === "teaser"
                        ? "text-violet-400 border-violet-400/50 bg-black/30"
                        : spoke.status === "public"
                        ? "text-[#AAFF00] border-[#AAFF00]/50 bg-black/30"
                        : "text-white/70 border-white/20 bg-black/30"
                    }`}
                  >
                    {/* Mini-packs pilot — STATUS_LABEL's "teaser" copy
                        ("Free preview") is now wrong for
                        Tickets/Hotels/Itinerary: whole-spoke gating means
                        these 3 are no longer free at all (caught live by
                        the founder, 15 Sep 2026 — tile still read "Free"
                        after the content itself had already been locked).
                        Show the real mini-pack price instead whenever one
                        exists for this spoke; every other teaser/public
                        spoke keeps the original STATUS_LABEL copy.

                        Amber for the fully-gated/mini-pack price states —
                        this page's own "needs attention" color (see the
                        Pre-trip brief live-state block below). Violet for
                        the teaser state, distinct from both the green
                        "Free" badge and the amber "Unlock for US$X" badge
                        (founder-chosen 3-way color scheme, 19 Nov 2026). */}
                    {miniPackPricing && MINI_PACK_PRODUCT_TYPE_BY_SPOKE[spoke.id]
                      ? `Unlock for ${miniPackPricing[spoke.id as keyof typeof miniPackPricing].priceDisplay}`
                      : isFullyGated
                      ? "Guide exclusive"
                      : STATUS_LABEL[spoke.status]}
                  </span>
                )}

                <div className="relative p-5">
                  <p className="text-base font-black text-white group-hover:text-[#AAFF00] transition-colors leading-tight">
                    {spoke.label}
                  </p>
                  <p className="text-xs text-white/60 mt-1.5 leading-5">&quot;{spoke.question}&quot;</p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Want to see more — bordered mini-panel linking to site-wide tools
            (Price Radar, Custom Itinerary), not pack content. Deliberately
            styled to match the Quick reference bordered-box directly below
            it, so it reads as a sibling module rather than loose text (a
            plain text-link version tested too easy to miss — founder
            feedback, 19 Sep 2026; option 3 of 4 mocked in an artifact).

            Planner entry REMOVED 25 Sep 2026 — having both Planner and
            Price Radar here read as confusing/redundant (founder feedback):
            Price Radar is the deeper, event-specific tool (real per-city
            flight/hotel/ticket/food/local-travel data for THIS event, no
            dead-end), while /planner is a generic multi-event intake form
            that historically couldn't even deep-link into one event (see
            ArticleActionSidebar.tsx's "Compare costs" comment — it only
            ever sent `eventId`, which /planner/results never read). Price
            Radar now carries the exact label/subtitle Planner used to use
            here ("Budget your trip" / "Real flight, hotel and ticket
            costs") since that copy was fine — only the destination needed
            to change, same pattern as the sidebar components. Back to a
            2-column grid. */}
        <div className="mt-10">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#AAFF00] mb-3">Planning tools</p>
          <div className="rounded-sm border border-[#2A2A2A] overflow-hidden grid grid-cols-1 sm:grid-cols-2">
            <Link
              href={`/price-radar/${slug}`}
              className="flex items-center justify-between gap-3 px-4 sm:px-5 py-4 sm:py-[18px] sm:border-r border-[#2A2A2A] hover:bg-[#141414] transition-colors"
            >
              <span>
                <span className="block text-sm font-bold text-white">Budget your trip</span>
                <span className="block text-xs text-[#6A6A6A] mt-0.5">Real flight, hotel and ticket costs</span>
              </span>
              <span className="text-[#AAFF00] text-base flex-shrink-0">→</span>
            </Link>
            <Link
              href="/custom-itinerary"
              className="flex items-center justify-between gap-3 px-4 sm:px-5 py-4 sm:py-[18px] border-t sm:border-t-0 border-[#2A2A2A] hover:bg-[#141414] transition-colors"
            >
              <span>
                <span className="block text-sm font-bold text-white">Build a custom itinerary</span>
                <span className="block text-xs text-[#6A6A6A] mt-0.5">Tell us your trip, we&apos;ll shape it</span>
              </span>
              <span className="text-[#AAFF00] text-base flex-shrink-0">→</span>
            </Link>
          </div>
        </div>

        {/* Quick reference — compact fact strip. Address/ticketing link are
            real event-record data; other rows are real, sourced facts (see
            QUICK_REFERENCE_BY_EVENT above) — never invented. Moved below
            the spoke tile grid per user feedback, 1 Aug 2026 — was
            crowding the main intro/CTA area near the top, same reasoning
            as the Pre-trip brief move. */}
        {quickReference.length > 0 && (
          <div className="mt-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#AAFF00] mb-3">Quick reference</p>
            <div className="rounded-sm border border-[#2A2A2A] divide-y divide-[#2A2A2A]">
              {quickReference.map((row) => (
                <div key={row.label} className="flex gap-4 px-4 py-3 sm:items-start">
                  <dt className="w-[30%] sm:w-32 flex-shrink-0 text-xs font-semibold text-[#6A6A6A] pt-0.5">{row.label}</dt>
                  <dd className="text-sm text-[#A3A3A3] leading-6 flex-1 break-words min-w-0">
                    {row.value}
                    {row.href && (
                      <a href={row.href} target="_blank" rel="noopener noreferrer" className="ml-2 text-xs text-[#AAFF00] underline hover:text-[#BBFF33] transition-colors">
                        {row.linkLabel} ↗
                      </a>
                    )}
                  </dd>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pre-trip brief — same underlying system as the classic pack
            (sportingEvents.preTripBriefLines/LiveAt/UpdatedAt, curator
            approval-token flow, cron activation ~7 days before the event).
            No new mechanism added here, 1 Aug 2026 — just rendered as a
            strip on the hub. Moved below the spoke tile grid per user
            feedback (was crowding the main intro/CTA/Quick Reference
            elements near the top). Body-text sizing (text-sm/leading-6)
            matches Quick Reference exactly — was text-[15px]/leading-8,
            a real mismatch. Dormant/live dual state (grey vs amber)
            still matches PackView.tsx's classic-pack markup. */}
        {event.preTripBriefLines && event.preTripBriefLines.length > 0 && (
          <div className={`mt-10 rounded-sm border p-5 ${event.preTripBriefLiveAt ? "border-amber-400/30 bg-amber-400/5" : "border-[#2A2A2A] bg-[#141414]"}`}>
            <div className="flex items-center justify-between mb-3">
              <p className={`text-xs font-semibold tracking-widest uppercase ${event.preTripBriefLiveAt ? "text-amber-400" : "text-[#AAFF00]"}`}>
                Pre-trip brief
              </p>
              {event.preTripBriefUpdatedAt && (
                <p className={`text-xs ${event.preTripBriefLiveAt ? "text-amber-400/60" : "text-[#6A6A6A]"}`}>
                  Updated {new Date(event.preTripBriefUpdatedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                </p>
              )}
            </div>
            <ul className="space-y-2">
              {event.preTripBriefLines.map((line, i) => (
                <li key={i} className={`flex gap-2.5 text-sm leading-6 ${event.preTripBriefLiveAt ? "text-amber-200" : "text-[#A3A3A3]"}`}>
                  <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${event.preTripBriefLiveAt ? "bg-amber-400" : "bg-[#6A6A6A]"}`} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Worth Reading — the reverse direction of the blog article
            sidebar's "Get the full guide" link (see Blog Design
            Document.txt's cross-linking model). Event-tagged articles
            first, same-sport fallback, capped at 3 — see
            getArticlesForEvent. Always public/unlocked, same job as the
            blog itself (engagement/SEO, not a purchased perk). Renders
            nothing if the event's sport genuinely has zero published
            articles yet — no placeholder. */}
        {relatedArticles.length > 0 && (
          <div className="mt-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#AAFF00] mb-3">Worth reading</p>
            <div className="grid sm:grid-cols-3 gap-4">
              {relatedArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/blog/${article.slug}`}
                  className="group flex flex-col rounded-sm border border-[#2A2A2A] bg-[#141414] overflow-hidden hover:border-[#AAFF00] transition-colors"
                >
                  <div className="relative h-36 w-full overflow-hidden bg-[#1A1A1A]">
                    {article.heroImageUrl ? (
                      <Image
                        src={article.heroImageUrl}
                        alt={article.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                    ) : (
                      <div className="w-full h-full bg-neutral-800" />
                    )}
                  </div>
                  <div className="flex flex-col flex-1 px-4 py-3.5">
                    <p className="text-sm font-semibold text-white group-hover:text-[#AAFF00] transition-colors leading-snug">
                      {article.title}
                    </p>
                    <p className="mt-1.5 text-xs text-[#A3A3A3] leading-5 line-clamp-2 flex-1">{article.excerpt}</p>
                    {article.readMinutes && (
                      <span className="mt-2 text-xs text-[#6A6A6A]">{article.readMinutes} min read</span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Take it offline + Ask the Curator — Pro-only, same section
          structure as the classic pack's PackView.tsx (~line 1643): one
          bg-[#0A0A0A] border-t wrapper, max-w-5xl container, space-y-12,
          a divider between the two blocks. "Take it offline" only renders
          once this event has a real PDF content bundle built (see
          build-pro-pdf skill) — gated on PDF_CONTENT_BY_EVENT so a
          hub-and-spoke event without one yet doesn't show a broken
          button. Ask-the-curator renders for every hub-and-spoke event
          regardless, same as before. */}
      {isPro && (
        <div className="bg-[#0A0A0A] border-t border-[#2A2A2A]">
          <div className="max-w-5xl mx-auto px-6 sm:px-8 py-12 space-y-12">

            {slug in PDF_CONTENT_BY_EVENT && (
              <>
                <div className="max-w-xl">
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#AAFF00] mb-3">
                    Pro
                  </p>
                  <h2 className="text-lg font-black text-white mb-2">
                    Take it offline
                  </h2>
                  <p className="text-sm text-[#A3A3A3] mb-6 leading-relaxed">
                    Download the guide as a PDF — for the plane, inside the stadium, or anywhere without signal. Travel Brief is a quick-reference digest covering local travel logistics, weather and arrival information. Full Pack includes everything.
                  </p>
                  <HubPackDownload eventSlug={slug} />
                </div>

                <div className="border-t border-[#2A2A2A]" />
              </>
            )}

            <div className="max-w-xl">
              {!(slug in PDF_CONTENT_BY_EVENT) && (
                <p className="text-xs font-semibold tracking-widest uppercase text-[#AAFF00] mb-3">
                  Pro
                </p>
              )}
              <h2 className="text-lg font-black text-white mb-2">
                Ask the curator
              </h2>
              <p className="text-sm text-[#A3A3A3] mb-6 leading-relaxed">
                Something not covered in the guide? Ask anything — a specific venue, a logistics question, what&apos;s actually worth it. A human reply within 48 hours.
              </p>
              <AskCuratorForm eventName={displayEventName} />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
