import type { SpokeConfig } from "./getSpokeData";

// One entry per hub_and_spoke-format event. Always the same 12 spoke ids
// (see hub-and-spoke-event-pack skill) — only label/question/imageSlug
// change per event. href is derived from the slug at render time, not
// stored here, so this config never goes stale if a route moves.
//
// imageSlug values are substrings matched against real seeded experience
// slugs (see getSpokeImage) — confirmed against the real Bahrain GP
// experience list before being wired in (29 Jul 2026).
export const SPOKES_BY_EVENT: Record<string, SpokeConfig[]> = {
  // Belgian Grand Prix — classic->hub-and-spoke migration, 12 Oct 2026. All
  // 20 experiences real/seeded and published (see project_belgian_gp_experiences
  // memory). Weather/Arrival/Tickets use the skill's standing cross-event
  // default images (imageOverride), set here at config-creation time per
  // the skill's explicit rule.
  // Hungarian Grand Prix — classic->hub-and-spoke migration + 2026->2027
  // rollover, 16 Oct 2026. 20 real experiences, all published — 7 covering
  // grandstands/tickets/hospitality (rewritten/expanded same session after
  // the Ticket Intelligence build surfaced real seat-coverage gaps), plus
  // transit, camping, a neighbourhood guide, 2 hotels, 2 dining, 2
  // activity/culture, 1 day trip. imageSlug values assigned from each
  // spoke's own linked-experience hero images (no net-new sourcing needed —
  // every experience already had a hero), one distinct experience per spoke,
  // no reuse. Weather/Arrival/Tickets keep the standing cross-event default
  // images (imageOverride) set here at config-creation time per the skill's
  // explicit rule.
  "hungarian-grand-prix": [
    { id: "cost", label: "Cost Guide", question: "How much does a Hungarian Grand Prix weekend cost?", status: "teaser", imageSlug: "hungaroring-grandstand-both-tiers-" },
    { id: "tickets", label: "Ticket Guide", question: "Which Hungaroring grandstand is the best buy?", status: "teaser", imageSlug: "hungarian-gp-ticket-guide-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the Hungarian Grand Prix?", status: "teaser", imageSlug: "four-seasons-gresham-palace-" },
    { id: "getting-there", label: "Getting There", question: "How do I get to the Hungaroring?", status: "public", imageSlug: "getting-to-hungaroring-" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at the Hungarian Grand Prix, and what should I pack?", status: "public", imageSlug: "general-admission-fan-zone-hungaroring-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first Hungarian Grand Prix?", status: "public", imageSlug: "f1-fan-lounge-hungaroring-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/hungarian-grand-prix-first-timer-spoke.jpg" },
    // where-to-eat imageOverride: "Goulash in Budapest" by Asif Masimov
    // (masimov.de), CC BY 3.0 Unported, via Wikimedia Commons —
    // https://commons.wikimedia.org/wiki/File:Goulash_in_Budapest.jpg
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat in Budapest during race weekend?", status: "teaser", imageSlug: "getto-gulyas-jewish-quarter-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/hungarian-grand-prix-where-to-eat-spoke.jpg" },
    // day-trips imageOverride: "Széchenyi Chain Bridge in Budapest at night"
    // by Wilfredo R. Rodriguez H. (Wilfredor), CC0 1.0 (public domain), via
    // Wikimedia Commons — https://commons.wikimedia.org/wiki/File:Sz%C3%A9chenyi_Chain_Bridge_in_Budapest_at_night.jpg
    { id: "day-trips", label: "Day Trips", question: "What are the best things to do in Budapest beyond the race?", status: "teaser", imageSlug: "a-day-in-budapest-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/hungarian-grand-prix-day-trips-spoke.jpg", heroImagePosition: "center 45%" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a Hungarian Grand Prix weekend actually look like?", status: "teaser", imageSlug: "szimpla-kert-jewish-quarter-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/hungarian-grand-prix-schedule-spoke.jpg" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at Hungaroring gates?", status: "public", imageSlug: "t1-grandstand-piquet-corner-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at the Hungaroring?", status: "public", imageSlug: "pit-exit-1-grandstand-" },
    { id: "luxury", label: "Luxury Guide", question: "What's the best hospitality option at the Hungarian Grand Prix?", status: "teaser", imageSlug: "paddock-club-hungaroring-" },
  ],
  "belgian-grand-prix": [
    { id: "cost", label: "Cost Guide", question: "How much does a Belgian Grand Prix weekend cost?", status: "teaser", imageSlug: "pouhon-corner-silver3-" },
    { id: "tickets", label: "Ticket Guide", question: "Which Spa grandstand is the best buy?", status: "teaser", imageSlug: "eau-rouge-raidillon-gold3-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the Belgian Grand Prix?", status: "teaser", imageSlug: "romantik-hotel-le-val-dambleve-" },
    { id: "getting-there", label: "Getting There", question: "How do I get to Spa-Francorchamps?", status: "public", imageSlug: "getting-to-circuit-belgian-gp-" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at the Belgian Grand Prix, and what should I pack?", status: "public", imageSlug: "spa-francorchamps-track-experiences-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first Belgian Grand Prix?", status: "public", imageSlug: "fan-zone-raidillon-" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat at Spa during race weekend?", status: "teaser", imageSlug: "domino-steak-house-spa-" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips around Spa and the Ardennes?", status: "teaser", imageSlug: "ardennes-beyond-the-circuit-" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a Belgian Grand Prix weekend actually look like?", status: "teaser", imageSlug: "kemmel-straight-general-admission-" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at Spa-Francorchamps gates?", status: "public", imageSlug: "fan-zone-raidillon-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at Spa-Francorchamps?", status: "public", imageSlug: "spa-francorchamps-track-experiences-" },
    { id: "luxury", label: "Luxury Guide", question: "What's the best hospitality option at the Belgian Grand Prix?", status: "teaser", imageSlug: "paddock-club-belgian-gp-" },
  ],
  "bahrain-grand-prix": [
    // Rebuilt from scratch 3 Dec 2026 — the previous entries above were all
    // stale 2026 Sepang/Kuala Lumpur relocation content (wrong country, wrong
    // circuit). The race returns to its real home, Bahrain International
    // Circuit, Sakhir, for the 2027 season opener. Every imageSlug below
    // points to a real, distinct, already-hero-imaged experience — no
    // placeholder/blank-sentinel needed since all 20 experiences already
    // have real chosen hero images as of this rebuild.
    //
    // Fixed 4 Dec 2026 (founder instruction): Tickets/Weather/Arrival now use
    // the skill's standing cross-event default images (imageOverride) like
    // every other event — Bahrain had never adopted this pattern since these
    // three images were originally sourced from/for this exact event. Cost
    // picked up Tickets' former real circuit-overview image instead of
    // losing it.
    { id: "cost", label: "Cost Guide", question: "How much does a Bahrain GP weekend cost?", status: "teaser", imageSlug: "main-grandstand-start-finish-podium-" },
    { id: "tickets", label: "Ticket Guide", question: "Which Bahrain grandstand ticket is the best buy?", status: "teaser", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    // hotels imageOverride: "Manama at Night" by Ahmed Ali, CC BY 3.0
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the Bahrain GP?", status: "teaser", imageSlug: "staying-in-manama-city-base-bahrain-gp-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/bahrain-grand-prix-hotels-spoke.jpg" },
    { id: "getting-there", label: "Getting There", question: "How do I get to Sakhir, and how close is it really to Manama?", status: "public", imageSlug: "getting-to-sakhir-bahrain-gp-" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at Sakhir, and what should I pack?", status: "public", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first Bahrain GP?", status: "public", imageSlug: "first-timers-guide-bahrain-gp-" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat in Manama during race weekend?", status: "teaser", imageSlug: "eating-in-manama-gulf-cuisine-fine-dining-" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips and attractions around Sakhir and Manama?", status: "teaser", imageSlug: "al-fateh-grand-mosque-" },
    // itinerary imageOverride: "Bahrain International Circuit" by Derek Morrison, CC BY 2.0
    { id: "itinerary", label: "Trip Schedule", question: "What does a Bahrain GP Sprint weekend actually look like?", status: "teaser", imageSlug: "fan-village-post-race-concerts-bahrain-gp-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/bahrain-grand-prix-itinerary-spoke.jpg" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at Bahrain International Circuit gates?", status: "public", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at Bahrain International Circuit?", status: "public", imageSlug: "bahrain-international-circuit-overview-" },
    { id: "luxury", label: "Luxury Guide", question: "What's the best hospitality option at the Bahrain GP?", status: "teaser", imageSlug: "f1-hospitality-sakhir-paddock-champions-club-" },
  ],
  "singapore-grand-prix": [
    // Every imageSlug below is a distinct experience, chosen for real
    // thematic fit to that spoke's actual content — not a placeholder
    // reused across multiple spokes. Fixed 1 Aug 2026 after the curator
    // caught 4 spokes (Weather/First-Timer/Arrival/Map) sharing one image
    // and 3 spokes (Day Trips/Trip Schedule/Luxury) sharing another —
    // same class of bug also seen on the Bahrain GP build. See
    // feedback_spoke_image_assignment_unclear memory before touching this
    // table again.
    { id: "cost", label: "Cost Guide", question: "How much does a Singapore GP weekend cost?", status: "teaser", imageSlug: "singapore-gp-turn1-grandstand", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/singapore-gp-2026-cost-spoke.jpg" },
    { id: "tickets", label: "Ticket Guide", question: "Which Singapore GP ticket offers the best value?", status: "teaser", imageSlug: "singapore-gp-ticket-guide", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the Singapore GP?", status: "teaser", imageSlug: "singapore-gp-trackside-hotels" },
    { id: "getting-there", label: "Getting There", question: "How do I get around Singapore during race weekend?", status: "public", imageSlug: "singapore-gp-getting-around" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at the Singapore GP, and what should I pack?", status: "public", imageSlug: "singapore-gp-waterfront-walk", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first Singapore GP?", status: "public", imageSlug: "singapore-gp-first-timer-orientation" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat during Singapore GP race weekend?", status: "teaser", imageSlug: "singapore-gp-lau-pa-sat" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips during a Singapore GP weekend?", status: "teaser", imageSlug: "singapore-gp-gardens-by-the-bay" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a Singapore GP race weekend actually look like?", status: "teaser", imageSlug: "singapore-gp-padang-stage-concerts" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at Marina Bay Street Circuit gates?", status: "public", imageSlug: "singapore-gp-stamford-grandstand", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at Marina Bay Street Circuit?", status: "public", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/singapore-gp-marina-bay-street-circuit.jpg" },
    { id: "luxury", label: "Luxury Guide", question: "What does a genuinely luxury Singapore GP weekend look like?", status: "teaser", imageSlug: "singapore-gp-paddock-club", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/singapore-grand-prix-luxury.jpg" },
  ],
  "atp-finals": [
    // Real experience slugs assigned 6 Aug 2026, once hero images existed
    // to draw from — see feedback_hub_and_spoke_missing_tripboard_and_pro_gate
    // and project_atp_finals_experiences memory for build history. No
    // dedicated spoke-tile imageOverride assets exist for this event yet;
    // these map each spoke to its closest-fit real, image-bearing experience.
    { id: "cost", label: "Cost Guide", question: "How much does an ATP Finals trip to Turin cost?", status: "teaser", imageSlug: "atp-finals-royal-palace-" },
    { id: "tickets", label: "Ticket Guide", question: "Which ATP Finals ticket is the best buy?", status: "teaser", imageSlug: "atp-finals-ticket-guide-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg", heroImagePosition: "center 25%" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the ATP Finals in Turin?", status: "teaser", imageSlug: "atp-finals-luxury-hotels-", heroImagePosition: "center 88%" },
    { id: "getting-there", label: "Getting There", question: "How do I get to Inalpi Arena, and around Turin?", status: "public", imageSlug: "atp-finals-getting-to-inalpi-arena-" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like in Turin in November, and what should I pack?", status: "public", imageSlug: "atp-finals-inalpi-arena-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first ATP Finals?", status: "public", imageSlug: "atp-finals-mole-antonelliana-" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat in Turin during the ATP Finals?", status: "teaser", imageSlug: "atp-finals-piedmontese-dining-" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips from Turin?", status: "teaser", imageSlug: "atp-finals-barolo-langhe-daytrip-" },
    { id: "itinerary", label: "Trip Schedule", question: "What does an ATP Finals week in Turin actually look like?", status: "teaser", imageSlug: "atp-finals-piazza-san-carlo-" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at Inalpi Arena?", status: "public", imageSlug: "atp-finals-inalpi-arena-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at Inalpi Arena?", status: "public", imageSlug: "atp-finals-inalpi-arena-" },
    { id: "luxury", label: "Luxury Guide", question: "What's the best hospitality option at the ATP Finals?", status: "teaser", imageSlug: "atp-finals-gianduja-chocolate-" },
  ],
  // Shanghai Masters 2026 — built overnight 8-9 Aug 2026, 18 experiences
  // seeded (status: in_review, not yet published — spoke tiles will show no
  // experience cards until the curator publishes via /curator/review).
  // imageSlug values match real seeded experience slugs; no dedicated
  // spoke-tile imageOverride assets exist yet (hero images not yet sourced
  // as of this scaffolding — see project memory).
  "shanghai-masters": [
    { id: "cost", label: "Cost Guide", question: "How much does a Shanghai Masters trip cost?", status: "teaser", imageSlug: "lujiazui-skyline-shanghai-" },
    { id: "tickets", label: "Ticket Guide", question: "Which Shanghai Masters ticket is the best buy?", status: "teaser", imageSlug: "qizhong-forest-sports-city-arena-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the Shanghai Masters?", status: "teaser", imageSlug: "where-to-stay-shanghai-masters-" },
    { id: "getting-there", label: "Getting There", question: "How do I get to Qizhong, and is the metro enough?", status: "public", imageSlug: "getting-to-qizhong-shanghai-masters-" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like in Shanghai in October?", status: "public", imageSlug: "the-bund-shanghai-dusk-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know before my first trip to China?", status: "public", imageSlug: "china-visa-apps-payments-guide-" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat in Shanghai during Masters week?", status: "teaser", imageSlug: "xiaolongbao-shanghai-guide-" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips from Shanghai?", status: "teaser", imageSlug: "hangzhou-west-lake-day-trip-" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a Shanghai Masters week actually look like?", status: "teaser", imageSlug: "shanghai-masters-crowds-atmosphere-" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "Pudong or Hongqiao, and how do I get into the city?", status: "public", imageSlug: "shanghai-maglev-airport-question-" },
    { id: "map", label: "Venue Map", question: "What facilities are available at Qizhong?", status: "public", imageSlug: "qizhong-forest-sports-city-arena-" },
    { id: "luxury", label: "Luxury Guide", question: "What's the best luxury hospitality in Shanghai?", status: "teaser", imageSlug: "luxury-shanghai-peninsula-bulgari-" },
  ],
  // Wimbledon — classic-to-hub-and-spoke conversion, 14 Aug 2026 (bundled
  // with the evergreen-slug migration per the hub-and-spoke skill's standing
  // rule). All 19 experiences are real, published, pack-ranked, and already
  // hero-imaged (this pack shipped under the old classic format first, so
  // unlike a brand-new build, real images already exist — no
  // "__no-image-yet__" sentinel needed here). imageSlug values are distinct
  // real experience slugs, one per spoke, no forced duplication (see
  // feedback_spoke_image_assignment_unclear memory).
  //
  // Weather/Arrival/Tickets use the skill's standing cross-event default
  // images (imageOverride) — same 3 fixed Bahrain GP-sourced files every
  // hub-and-spoke event uses for these 3 spokes, confirmed 1 Aug 2026.
  // Missed on Wimbledon's first pass (14 Aug 2026, caught by the founder
  // reviewing the rendered hub) — fixed here.
  wimbledon: [
    { id: "cost", label: "Cost Guide", question: "How much does a Wimbledon trip cost?", status: "teaser", imageSlug: "wimbledon-centre-court-" },
    { id: "tickets", label: "Ticket Guide", question: "Which Wimbledon ticket is the best buy — Centre Court, No. 1 Court, or the grounds?", status: "teaser", imageSlug: "wimbledon-no1-court-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for Wimbledon?", status: "teaser", imageSlug: "wimbledon-cannizaro-house-" },
    { id: "getting-there", label: "Getting There", question: "How do I get to the All England Club?", status: "public", imageSlug: "traveling-to-the-all-england-club-" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at Wimbledon, and what should I pack?", status: "public", imageSlug: "wimbledon-when-it-rains-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first Wimbledon?", status: "public", imageSlug: "preparing-for-your-wimbledon-visit-" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat at and around Wimbledon during the Fortnight?", status: "teaser", imageSlug: "wimbledon-eating-" },
    { id: "day-trips", label: "Day Trips", question: "What's the best day trip during Wimbledon — Windsor, or a day in London?", status: "teaser", imageSlug: "windsor-castle-long-walk-" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a Wimbledon Fortnight trip actually look like?", status: "teaser", imageSlug: "sw19-during-the-fortnight-" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I join the Wimbledon Queue?", status: "public", imageSlug: "the-wimbledon-queue-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at the All England Club?", status: "public", imageSlug: "wimbledon-outer-courts-" },
    { id: "luxury", label: "Luxury Guide", question: "What's the best hospitality option at Wimbledon?", status: "teaser", imageSlug: "wimbledon-the-lawn-hospitality-" },
  ],
  // New Zealand tour of Australia 2026-27 — 4-Test cricket series across
  // Perth, Adelaide, Melbourne, and Sydney. Scaffolded 16 Aug 2026, all 24
  // experiences already real/seeded/hero-imaged (built before this spoke
  // config, see project_nz_in_australia_experiences memory) — real
  // imageSlug values used directly, no "__no-image-yet__" sentinel needed.
  // Weather/Arrival/Tickets use the skill's standing cross-event default
  // images (imageOverride), same 3 fixed Bahrain-GP-sourced files every
  // hub-and-spoke event uses for these 3 spokes.
  "new-zealand-in-australia-cricket-2026-27": [
    { id: "cost", label: "Cost Guide", question: "How much does a full NZ-Australia series trip cost?", status: "teaser", imageSlug: "mcg-boxing-day-test-msvo4eko" },
    { id: "tickets", label: "Ticket Guide", question: "Which NZ-Australia Test ticket is the best buy?", status: "teaser", imageSlug: "nz-australia-series-ticket-guide-msvod4sn", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay across the four Test cities?", status: "teaser", imageSlug: "where-to-stay-melbourne-boxing-day-msvp80zu" },
    { id: "getting-there", label: "Getting There", question: "How do I get between Perth, Adelaide, Melbourne, and Sydney?", status: "public", imageSlug: "getting-between-four-cities-flights-not-trains-msvrvq4aq2" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like across an Australian summer tour, and what should I pack?", status: "public", imageSlug: "perth-stadium-series-opener-msvnyanm", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first NZ-Australia Test series?", status: "public", imageSlug: "beige-brigade-nz-traveling-support-msvrvq4a15" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat across Perth, Adelaide, Melbourne, and Sydney during the series?", status: "teaser", imageSlug: "where-nz-fans-actually-eat-city-guide-msvrvq4acy" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips across a four-city Australian tour?", status: "teaser", imageSlug: "fremantle-day-trip-from-perth-msvq3fc0" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a full four-Test NZ-Australia series trip actually look like?", status: "teaser", imageSlug: "blue-mountains-day-trip-from-sydney-msvq9l5b" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at each Test venue?", status: "public", imageSlug: "adelaide-oval-most-beautiful-ground-msvo1gxa", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at each of the four Test grounds?", status: "public", imageSlug: "scg-fourth-test-sydney-summer-msvoaji7" },
    { id: "luxury", label: "Luxury Guide", question: "What does a genuinely luxury NZ-Australia series trip look like?", status: "teaser", imageSlug: "scg-luxury-invincibles-lounge-members-pavilion-msvosomt" },
  ],
  // Australian Open 2027 — built 24 Aug 2026. All 20 experiences already
  // real/seeded/hero-imaged (research + hero-image passes both completed
  // before this scaffolding), so real imageSlug values are used directly,
  // no "__no-image-yet__" sentinel needed. Weather/Arrival/Tickets use the
  // skill's standing cross-event default images (imageOverride), same 3
  // fixed Bahrain-GP-sourced files every hub-and-spoke event uses for these
  // 3 spokes — set here at config-creation time, not deferred.
  "australian-open": [
    { id: "cost", label: "Cost Guide", question: "How much does an Australian Open trip cost?", status: "teaser", imageSlug: "rod-laver-arena-inside-main-court-o0lvsc", heroImagePosition: "center 75%" },
    { id: "tickets", label: "Ticket Guide", question: "Which Australian Open ticket is the best buy — grounds pass, reserved seat, or finals?", status: "teaser", imageSlug: "ao-ticket-guide-grounds-session-finals-p0773j", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the Australian Open?", status: "teaser", imageSlug: "where-to-stay-melbourne-boxing-day-msvp80zu" },
    { id: "getting-there", label: "Getting There", question: "How do I get to Melbourne Park?", status: "public", imageSlug: "getting-to-melbourne-park-transit-ddujvz" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at the Australian Open, and what should I pack?", status: "public", imageSlug: "melbourne-january-heat-what-to-pack-df5qwz", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first Australian Open?", status: "public", imageSlug: "first-timers-guide-etiquette-crowd-culture-fdp4b7" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat at and around the Australian Open?", status: "teaser", imageSlug: "melbourne-coffee-food-culture-guide-bt5u1c" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips during the Australian Open?", status: "teaser", imageSlug: "great-ocean-road-twelve-apostles-daytrip-msxbk23p" },
    { id: "itinerary", label: "Trip Schedule", question: "What does an Australian Open trip actually look like?", status: "teaser", imageSlug: "late-night-melbourne-park-midnight-finishes-svfimc", heroImagePosition: "center 32%" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at Melbourne Park?", status: "public", imageSlug: "outside-courts-grounds-pass-strategy-cxqxp7", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at Melbourne Park?", status: "public", imageSlug: "margaret-court-john-cain-arenas-cnqerg" },
    { id: "luxury", label: "Luxury Guide", question: "What's the best hospitality option at the Australian Open?", status: "teaser", imageSlug: "corporate-hospitality-premium-suites-qspcms" },
  ],
  // Las Vegas GP 2026 — scaffolded 29 Aug 2026. All 20 experiences real/
  // seeded (status: in_review), 16 of 20 hero-imaged as of this scaffolding
  // — 4 grandstand/GA experiences (Main Grandstand, Turn 3, West Harmon,
  // Flamingo GA) have no image yet, founder searching separately. Real
  // imageSlug values used for the 16 image-bearing experiences; the 4
  // ticket-tier spokes/cards without images render with no image (honest
  // gap, not forced). Weather/Arrival/Tickets use the skill's standing
  // cross-event default images (imageOverride), set here at
  // config-creation time per the skill's explicit rule.
  "las-vegas-grand-prix": [
    { id: "cost", label: "Cost Guide", question: "How much does a Las Vegas GP weekend cost?", status: "teaser", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/las-vegas-gp-cost-spoke.jpg" },
    { id: "tickets", label: "Ticket Guide", question: "Which Las Vegas GP ticket is the best buy?", status: "teaser", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the Las Vegas Grand Prix?", status: "teaser", imageSlug: "las-vegas-gp-trackside-hotels" },
    { id: "getting-there", label: "Getting There", question: "How do I get around Las Vegas during race weekend?", status: "public", imageSlug: "las-vegas-gp-getting-around" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at the Las Vegas GP, and what should I pack?", status: "public", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first Las Vegas GP?", status: "public", imageSlug: "las-vegas-gp-first-timer-orientation" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat during Las Vegas GP race weekend?", status: "teaser", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/las-vegas-gp-where-to-eat-spoke.jpg" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips during Las Vegas GP weekend?", status: "teaser", imageSlug: "las-vegas-gp-red-rock-canyon" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a Las Vegas GP race weekend actually look like?", status: "teaser", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/las-vegas-gp-itinerary-spoke.jpg" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at the Las Vegas Strip Circuit?", status: "public", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at the Las Vegas Strip Circuit?", status: "public", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/las-vegas-gp-map-spoke.jpg" },
    { id: "luxury", label: "Luxury Guide", question: "What's the best hospitality option at the Las Vegas GP?", status: "teaser", imageSlug: "las-vegas-gp-paddock-club" },
  ],
  // Abu Dhabi Grand Prix 2026 — classic-to-hub-and-spoke conversion,
  // 30 Aug 2026. Slug already evergreen ("abu-dhabi-grand-prix", no year
  // suffix) so no separate slug migration needed, per the skill's standing
  // rule. All 26 experiences real/seeded (status: in_review — publish via
  // /curator/review before spoke cards will render, per founder decision to
  // build now/publish later), all 26 hero-imaged and founder-reviewed
  // (30 Aug 2026). Real imageSlug values used directly. Weather/Arrival/
  // Tickets use the skill's standing cross-event default images
  // (imageOverride), set here at config-creation time per the skill's
  // explicit rule — not deferred to a later pass.
  "abu-dhabi-grand-prix": [
    { id: "cost", label: "Cost Guide", question: "How much does an Abu Dhabi GP weekend cost?", status: "teaser", imageSlug: "main-grandstand-yas-marina" },
    { id: "tickets", label: "Ticket Guide", question: "Which Abu Dhabi GP grandstand is the best buy?", status: "teaser", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the Abu Dhabi GP?", status: "teaser", imageSlug: "crowne-plaza-yas-island" },
    { id: "getting-there", label: "Getting There", question: "AUH or DXB — which airport should I fly into for the Abu Dhabi GP?", status: "public", imageSlug: "auh-vs-dxb-getting-there" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at the Abu Dhabi GP, and what should I pack?", status: "public", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first Abu Dhabi GP?", status: "public", imageSlug: "first-timer-orientation-abu-dhabi" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat during Abu Dhabi GP race weekend?", status: "teaser", imageSlug: "garage-w-abu-dhabi" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips during Abu Dhabi GP weekend — Abu Dhabi city or Dubai?", status: "teaser", imageSlug: "burj-khalifa-dubai-day-trip" },
    { id: "itinerary", label: "Trip Schedule", question: "What does an Abu Dhabi GP season-finale weekend actually look like?", status: "teaser", imageSlug: "yasalam-after-parties" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at Yas Marina Circuit gates?", status: "public", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at Yas Marina Circuit?", status: "public", imageSlug: "yas-marina-circuit-facilities" },
    { id: "luxury", label: "Luxury Guide", question: "What does a genuinely luxury Abu Dhabi GP season finale look like?", status: "teaser", imageSlug: "f1-paddock-club-yas-marina" },
  ],
  // French Open 2027 — built 4 Sep 2026. All 20 experiences real/seeded
  // (status: in_review — publish via /curator/review before spoke cards
  // will render), all 20 hero-imaged and founder-reviewed same session.
  // Real imageSlug values used directly. Weather/Arrival/Tickets use the
  // skill's standing cross-event default images (imageOverride), set here
  // at config-creation time per the skill's explicit rule — not deferred.
  // US Open — migrated from classic to hub-and-spoke, 5 Oct 2026. No fresh
  // hero-image sourcing pass needed since the migrated event already had
  // 16 hero-imaged experiences from its classic-pack life (see
  // migrate-from-classic-to-hub-spoke skill §3b). The 6 new experiences
  // added for this migration (Atlantic City, Hudson Valley, Arrival,
  // Luxury, First-Timer's Guide, Weather) all have real hero images as of
  // 5 Oct 2026 — no pending-image gap remains. Mirrored under the
  // evergreen "us-open" slug below — DB rename not done yet (Deploy A/B
  // hard gate, migrate-from-classic-to-hub-spoke skill §1).
  "us-open-2026": [
    { id: "cost", label: "Cost Guide", question: "How much does a US Open trip to New York cost?", status: "teaser", imageSlug: "where-to-stay-us-open", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/experiences/hero/us-open-arrival-guide-tennis-center.jpg" },
    { id: "tickets", label: "Ticket Guide", question: "Which US Open ticket is the best buy?", status: "teaser", imageSlug: "arthur-ashe-stadium", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the US Open?", status: "teaser", imageSlug: "where-to-stay-us-open", heroImagePosition: "center 75%" },
    { id: "getting-there", label: "Getting There", question: "How do I get to the USTA Billie Jean King National Tennis Center?", status: "public", imageSlug: "the-7-train-to-flushing" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at the US Open, and what should I pack?", status: "public", imageSlug: "us-open-weather-packing", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first US Open?", status: "public", imageSlug: "us-open-first-timer-guide" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat during the US Open?", status: "teaser", imageSlug: "jackson-heights-food-mile", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/experiences/hero/us-open-eating-where-to-eat.jpg" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips during the US Open — Atlantic City, the Hudson Valley, or Queens itself?", status: "teaser", imageSlug: "atlantic-city-day-trip" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a US Open trip to New York actually look like?", status: "teaser", imageSlug: "us-open-rooftop-night-session" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at the US Open gates?", status: "public", imageSlug: "us-open-arrival-guide", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at the USTA Billie Jean King National Tennis Center?", status: "public", imageSlug: "flushing-meadows-corona-park" },
    { id: "luxury", label: "Luxury Guide", question: "What does a genuinely luxury US Open trip look like?", status: "teaser", imageSlug: "us-open-luxury-hospitality" },
  ],
  "us-open": [
    { id: "cost", label: "Cost Guide", question: "How much does a US Open trip to New York cost?", status: "teaser", imageSlug: "where-to-stay-us-open", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/experiences/hero/us-open-arrival-guide-tennis-center.jpg" },
    { id: "tickets", label: "Ticket Guide", question: "Which US Open ticket is the best buy?", status: "teaser", imageSlug: "arthur-ashe-stadium", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the US Open?", status: "teaser", imageSlug: "where-to-stay-us-open", heroImagePosition: "center 75%" },
    { id: "getting-there", label: "Getting There", question: "How do I get to the USTA Billie Jean King National Tennis Center?", status: "public", imageSlug: "the-7-train-to-flushing" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at the US Open, and what should I pack?", status: "public", imageSlug: "us-open-weather-packing", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first US Open?", status: "public", imageSlug: "us-open-first-timer-guide" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat during the US Open?", status: "teaser", imageSlug: "jackson-heights-food-mile", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/experiences/hero/us-open-eating-where-to-eat.jpg" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips during the US Open — Atlantic City, the Hudson Valley, or Queens itself?", status: "teaser", imageSlug: "atlantic-city-day-trip" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a US Open trip to New York actually look like?", status: "teaser", imageSlug: "us-open-rooftop-night-session" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at the US Open gates?", status: "public", imageSlug: "us-open-arrival-guide", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at the USTA Billie Jean King National Tennis Center?", status: "public", imageSlug: "flushing-meadows-corona-park" },
    { id: "luxury", label: "Luxury Guide", question: "What does a genuinely luxury US Open trip look like?", status: "teaser", imageSlug: "us-open-luxury-hospitality" },
  ],
  "french-open": [
    { id: "cost", label: "Cost Guide", question: "How much does a French Open trip to Paris cost?", status: "teaser", imageSlug: "court-philippe-chatrier-suzanne-lenglen" },
    { id: "tickets", label: "Ticket Guide", question: "Which Roland-Garros ticket is the best buy?", status: "teaser", imageSlug: "roland-garros-grounds-pass-tickets", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for Roland-Garros?", status: "teaser", imageSlug: "ibis-boulogne-billancourt-midrange-stay" },
    { id: "getting-there", label: "Getting There", question: "How do I get to Stade Roland-Garros?", status: "public", imageSlug: "roland-garros-travel-official-packages" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at Roland-Garros, and what should I pack?", status: "public", imageSlug: "everyday-parisian-eating-baguette-jambon-beurre", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first Roland-Garros?", status: "public", imageSlug: "paris-icons-eiffel-tower-seine-arc-de-triomphe" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat in and around Roland-Garros?", status: "teaser", imageSlug: "what-to-eat-inside-roland-garros" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips during the French Open — Versailles, Auteuil, or Montmartre?", status: "teaser", imageSlug: "versailles-day-trip" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a French Open trip to Paris actually look like?", status: "teaser", imageSlug: "moulin-rouge-show" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at Roland-Garros gates?", status: "public", imageSlug: "roland-garros-practice-courts-outside-courts", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at Stade Roland-Garros?", status: "public", imageSlug: "roland-garros-stadium-tour-tenniseum" },
    { id: "luxury", label: "Luxury Guide", question: "What does a genuinely luxury Roland-Garros trip look like?", status: "teaser", imageSlug: "roland-garros-official-hospitality" },
  ],
  // United States Grand Prix 2026 — built 5 Sep 2026. All 20 experiences
  // real/seeded (status: in_review — publish via /curator/review before
  // spoke cards render), all 20 hero-imaged and founder-reviewed same
  // session. Real imageSlug values used directly. Weather/Arrival/Tickets
  // use the skill's standing cross-event default images (imageOverride),
  // set here at config-creation time per the skill's explicit rule. NOTE:
  // zero planner_hotel_tier_cost/planner_ticket_tier_cost/
  // planner_destination_bands/planner_flight_cost rows exist for Austin as
  // of this build — Cost and Tickets spokes ship as honest "not live yet"
  // placeholders per the founder's explicit decision; planner-data-researcher
  // still needs to run before launch. Spoke-to-experience mapping agreed
  // with the founder before this build started (see project memory).
  "united-states-grand-prix": [
    { id: "cost", label: "Cost Guide", question: "How much does a United States GP weekend in Austin cost?", status: "teaser", imageSlug: "us-gp-main-grandstand" },
    { id: "tickets", label: "Ticket Guide", question: "Which US GP grandstand is the best buy?", status: "teaser", imageSlug: "us-gp-turn-1-big-red", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the United States Grand Prix?", status: "teaser", imageSlug: "us-gp-where-to-stay" },
    { id: "getting-there", label: "Getting There", question: "How do I get to COTA, and around Austin during race weekend?", status: "public", imageSlug: "us-gp-getting-to-cota" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at the US GP, and what should I pack?", status: "public", imageSlug: "us-gp-weather-what-to-pack", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first Austin GP weekend?", status: "public", imageSlug: "us-gp-first-timer-guide" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat during US GP race weekend?", status: "teaser", imageSlug: "us-gp-franklin-barbecue" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips and things to do during US GP weekend?", status: "teaser", imageSlug: "us-gp-hill-country-fredericksburg" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a US GP weekend in Austin actually look like?", status: "teaser", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/united-states-grand-prix-day-trips.jpg" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at COTA gates?", status: "public", imageSlug: "us-gp-general-admission", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at Circuit of the Americas?", status: "public", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/united-states-grand-prix-map-spoke-hero.jpg" },
    { id: "luxury", label: "Luxury Guide", question: "What's the best hospitality option at the US GP?", status: "teaser", imageSlug: "us-gp-paddock-club", heroImagePosition: "center 75%" },
  ],
  // Mexico City Grand Prix 2026 — built 6 Sep 2026. All 21 experiences real/
  // seeded (status: in_review — publish via /curator/review before spoke
  // cards render), all 21 hero-imaged and founder-reviewed same session.
  // Real imageSlug values used directly. Weather/Arrival/Tickets use the
  // skill's standing cross-event default images (imageOverride), set here
  // at config-creation time per the skill's explicit rule. NOTE: zero
  // planner_ticket_tier_cost/planner_hotel_tier_cost/planner_destination_bands/
  // planner_flight_cost rows exist for Mexico City as of this build — Cost
  // spoke ships as an honest "not live yet" placeholder per the founder's
  // explicit decision (6 Sep 2026); planner-data-researcher still needs to
  // run before launch.
  "mexico-city-grand-prix": [
    { id: "cost", label: "Cost Guide", question: "How much does a Mexico City GP weekend cost?", status: "teaser", imageSlug: "foro-sol-mexico-city-gp-" },
    { id: "tickets", label: "Ticket Guide", question: "Which Mexico City GP grandstand is the best buy?", status: "teaser", imageSlug: "mexico-city-gp-ticket-guide-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the Mexico City Grand Prix?", status: "teaser", imageSlug: "mexico-city-where-to-stay-roma-norte-" },
    { id: "getting-there", label: "Getting There", question: "How do I get to the Autódromo Hermanos Rodríguez?", status: "public", imageSlug: "mexico-city-gp-getting-there-" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at the Mexico City GP, and what should I pack?", status: "public", imageSlug: "mexico-city-weather-packing-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first Mexico City GP?", status: "public", imageSlug: "autodromo-hermanos-rodriguez-venue-" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat during Mexico City GP race weekend?", status: "teaser", imageSlug: "mexico-city-tacos-al-pastor-" },
    { id: "day-trips", label: "Day Trips", question: "What are the best things to do in Mexico City beyond the race?", status: "teaser", imageSlug: "mexico-city-teotihuacan-day-trip-" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a Mexico City GP race weekend actually look like?", status: "teaser", imageSlug: "mexico-city-dia-de-muertos-" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at the Autódromo Hermanos Rodríguez?", status: "public", imageSlug: "mexico-city-gp-arrival-queue-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at the Autódromo Hermanos Rodríguez?", status: "public", imageSlug: "mexico-city-gp-where-to-sit-" },
    { id: "luxury", label: "Luxury Guide", question: "What's the best hospitality option at the Mexico City GP?", status: "teaser", imageSlug: "mexico-city-gp-paddock-club-", heroImagePosition: "center 75%" },
  ],
  // Brazilian Grand Prix 2026 — scaffolded 12 Sep 2026. All 24 experiences
  // real/seeded (status: in_review — publish via /curator/review before
  // spoke cards render). Hero images: 13/24 done as of this scaffolding, 11
  // still missing (batch scripts exist on disk, unrun) — per founder
  // decision this session, hero images are finished in a later pass, not
  // blocking this build, so every imageSlug below is set to the real seeded
  // experience slug it belongs to (not the blank sentinel) even though some
  // will render with no image until their hero image lands — an honest gap,
  // not a placeholder. Weather/Arrival/Tickets use the skill's standing
  // cross-event default images (imageOverride), set here at config-creation
  // time per the skill's explicit rule. No planner_hotel_tier_cost/
  // planner_ticket_tier_cost/planner_destination_bands/planner_flight_cost
  // rows exist for São Paulo as of this build — Cost, Tickets, and Hotels
  // spokes' data-driven sections will render their real "no data yet" empty
  // states; planner-data-researcher still needs to run before launch.
  // Interlagos has no General Admission tier — grandstand-only.
  "brazilian-grand-prix": [
    { id: "cost", label: "Cost Guide", question: "How much does a São Paulo Grand Prix weekend cost?", status: "teaser", imageSlug: "interlagos-autodromo-jose-carlos-pace-venue-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/brazilian-grand-prix-cost-spoke.jpg" },
    { id: "tickets", label: "Ticket Guide", question: "Which Interlagos grandstand is the best buy?", status: "teaser", imageSlug: "brazilian-gp-ticket-guide-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the São Paulo Grand Prix?", status: "teaser", imageSlug: "brazilian-gp-hotel-emiliano-" },
    { id: "getting-there", label: "Getting There", question: "How do I get to Interlagos?", status: "public", imageSlug: "brazilian-gp-getting-to-interlagos-" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at the São Paulo Grand Prix, and what should I pack?", status: "public", imageSlug: "brazilian-gp-weather-packing-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first São Paulo Grand Prix?", status: "public", imageSlug: "brazilian-gp-first-timer-guide-" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat in São Paulo during race weekend?", status: "teaser", imageSlug: "brazilian-gp-figueira-rubaiyat-" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips and things to do in São Paulo during race weekend?", status: "teaser", imageSlug: "brazilian-gp-sao-roque-wine-route-" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a São Paulo Grand Prix weekend actually look like?", status: "teaser", imageSlug: "brazilian-gp-bar-brahma-" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at Interlagos gates?", status: "public", imageSlug: "brazilian-gp-arrival-queue-guide-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at Interlagos?", status: "public", imageSlug: "interlagos-autodromo-jose-carlos-pace-venue-" },
    { id: "luxury", label: "Luxury Guide", question: "What's the best hospitality option at the São Paulo Grand Prix?", status: "teaser", imageSlug: "brazilian-gp-hospitality-paddock-club-" },
  ],
  // Qatar Grand Prix 2026 — scaffolded 13 Sep 2026. All 22 experiences real/
  // seeded (status: in_review — publish via /curator/review before spoke
  // cards render), all 22 already hero-imaged (63 candidates researched,
  // curator review in progress as of this scaffolding — see project memory).
  // Real imageSlug values used directly since images already exist, per the
  // skill's §3 rule for packs where hero images predate spoke-building.
  // Weather/Arrival/Tickets use the skill's standing cross-event default
  // images (imageOverride), set here at config-creation time per the
  // skill's explicit rule. Spoke-mapping agreed with the founder 13 Sep
  // 2026: sightseeing (museums, Pearl/Katara, Souq Waqif, desert safari)
  // all on Day Trips; Fan Zone on Arrival (not Tickets).
  "qatar-grand-prix": [
    { id: "cost", label: "Cost Guide", question: "How much does a Qatar Grand Prix weekend cost?", status: "teaser", imageSlug: "qatar-gp-inside-lusail-circuit-mtymp2ma", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/qatar-grand-prix-cost-spoke.jpg" },
    { id: "tickets", label: "Ticket Guide", question: "Which Lusail grandstand is the best buy?", status: "teaser", imageSlug: "qatar-gp-ticket-guide-mtymjjwm", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the Qatar Grand Prix?", status: "teaser", imageSlug: "qatar-gp-lusail-marina-hotels-mtymsd31" },
    { id: "getting-there", label: "Getting There", question: "How do I get to Lusail Circuit?", status: "public", imageSlug: "qatar-gp-getting-there-mtymqst2", heroImagePosition: "center 75%" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at the Qatar Grand Prix, and what should I pack?", status: "public", imageSlug: "qatar-gp-khor-al-adaid-mtyn3hq9", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first Qatar Grand Prix?", status: "public", imageSlug: "qatar-gp-pearl-katara-mtyn4luu" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat in Doha during Qatar Grand Prix race weekend?", status: "teaser", imageSlug: "qatar-gp-qatari-cuisine-souq-mtymxb0w" },
    { id: "day-trips", label: "Day Trips", question: "What are the best things to do in Doha beyond the race?", status: "teaser", imageSlug: "qatar-gp-museum-islamic-art-mtyn1cdh" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a Qatar Grand Prix race weekend actually look like?", status: "teaser", imageSlug: "qatar-gp-doha-fan-city-tour-mtyn7fqi" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at Lusail Circuit gates?", status: "public", imageSlug: "qatar-gp-fan-zone-mtympq8u", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at Lusail International Circuit?", status: "public", imageSlug: "qatar-gp-inside-lusail-circuit-mtymp2ma" },
    { id: "luxury", label: "Luxury Guide", question: "What's the best hospitality option at the Qatar Grand Prix?", status: "teaser", imageSlug: "qatar-gp-paddock-champions-club-mtymkynt" },
  ],
  // Italian Grand Prix — Phase B hub-and-spoke build, 19 Sep 2026. 20 real
  // experiences exist for this event (12 pre-existing, published, with real
  // hero images from the earlier classic-format pack; 6 newly seeded this
  // session — Arrival & Queue Guide, First-Timer's Guide, Monza — Inside
  // the Venue, Grandstand 1 — Centrale, Grandstand 5 — Piscina, General
  // Admission — Lesmo & Ascari — all status in_review, heroImageUrl null;
  // publish via /curator/review and set hero images before launch). Final
  // spoke mapping, confirmed against the real DB content:
  //   tickets: Grandstand 1, Grandstand 5, GA Lesmo & Ascari, Grandstand 22
  //     (Parabolica), Grandstand 26 (pit/grid/podium), Curva Grande GA —
  //     Monza sells both GA (Prato) and reserved grandstands, unlike
  //     Interlagos' grandstand-only structure.
  //   luxury: Paddock Club & Champions Club hospitality.
  //   map: Monza — Inside the Venue, The History of Monza (old banking).
  //   first-timer-guide: First-Timer's Guide, The Tifosi (Ferrari fan
  //     culture is core first-timer orientation here, unlike sibling events
  //     where Tifosi-equivalent content doesn't exist).
  //   arrival: Arrival & Queue Guide, The Fan Zone.
  //   getting-there: Getting to the Circuit — Train, Walk & Parking.
  //   hotels: Hotel de la Ville (Monza), Staying in Milan.
  //   where-to-eat: Eating in Milan, Eating in Monza, Aperitivo Before the
  //     Race.
  //   day-trips: Monza Town & the Royal Villa (in-park, 2km from circuit),
  //     Alfa Romeo Museum (Arese), Lake Como.
  //   cost / itinerary / weather: no dedicated source experience exists for
  //     these three (unlike Brazilian GP, which had a weather-packing
  //     experience) — all three spokes render real general content without
  //     a linked SpokeExperienceCard, an honest gap rather than a forced
  //     card assignment.
  // No planner_hotel_tier_cost/planner_ticket_tier_cost/
  // planner_destination_bands/planner_flight_cost rows exist for Milan yet
  // — Cost spoke renders its real "no data yet" empty state, matching every
  // sibling event's pattern when planner data hasn't been sourced.
  // Weather/Arrival/Tickets use the skill's standing cross-event default
  // images (imageOverride). imageSlug for the 6 new (no-image) experiences
  // is set to "__no-image-yet__" per the founder's explicit instruction —
  // hero images are being chosen separately, never auto-picked. The 12
  // pre-existing experiences already have real hero images from the prior
  // classic-format pack, so their real slugs are used directly.
  // Miami Grand Prix — built from scratch (not a classic migration), 17 Oct
  // 2026. All 24 experiences real/seeded, status in_review (see
  // project_miami_gp_2027_experiences memory). Hero images not yet sourced —
  // every imageSlug below is the blank sentinel per the skill's §3 rule,
  // except the Weather/Arrival/Tickets trio which use the standing
  // cross-event default images (imageOverride), set here at
  // config-creation time per that same rule.
  "miami-grand-prix": [
    { id: "cost", label: "Cost Guide", question: "How much does a Miami Grand Prix weekend cost?", status: "teaser", imageSlug: "miami-gp-grandstand-pass-" },
    { id: "tickets", label: "Ticket Guide", question: "Which Miami grandstand is the best buy?", status: "teaser", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the Miami Grand Prix?", status: "teaser", imageSlug: "miami-gp-south-beach-stay-" },
    { id: "getting-there", label: "Getting There", question: "How do I get to Hard Rock Stadium?", status: "public", imageSlug: "miami-gp-getting-there-" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at the Miami Grand Prix, and what should I pack?", status: "public", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first Miami Grand Prix?", status: "public", imageSlug: "miami-gp-first-timer-guide-" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat in Miami during race weekend?", status: "teaser", imageSlug: "miami-gp-joes-stone-crab-" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips and things to do around Miami?", status: "teaser", imageSlug: "miami-gp-everglades-" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a Miami Grand Prix weekend actually look like?", status: "teaser", imageSlug: "miami-gp-wynwood-walls-" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at Hard Rock Stadium?", status: "public", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at Hard Rock Stadium?", status: "public", imageSlug: "miami-gp-autodrome-circuit-" },
    { id: "luxury", label: "Luxury Guide", question: "What's the best hospitality option at the Miami Grand Prix?", status: "teaser", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/brazilian-grand-prix-paddock-club.jpg" },
  ],
  "italian-grand-prix": [
    { id: "cost", label: "Cost Guide", question: "How much does an Italian Grand Prix weekend cost?", status: "teaser", imageSlug: "monza-inside-the-venue-mu7cm8il" },
    { id: "tickets", label: "Ticket Guide", question: "Which Monza grandstand is the best buy?", status: "teaser", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the Italian Grand Prix?", status: "teaser", imageSlug: "staying-in-milan-city-base-strategy-mrbv33on" },
    { id: "getting-there", label: "Getting There", question: "How do I get to Monza?", status: "public", imageSlug: "getting-to-the-circuit-monza-mqz786l4" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at the Italian Grand Prix, and what should I pack?", status: "public", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first Italian Grand Prix?", status: "public", imageSlug: "the-tifosi-ferraris-red-army-mrbuads9" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat in Milan and Monza during race weekend?", status: "teaser", imageSlug: "eating-in-milan-serious-italians-mrbxw8xs" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips and things to do around Monza and Milan?", status: "teaser", imageSlug: "lake-como-race-weekend-from-the-lake-mrbw7ctf" },
    { id: "itinerary", label: "Trip Schedule", question: "What does an Italian Grand Prix weekend actually look like?", status: "teaser", imageSlug: "monza-town-royal-villa-mqzf83fr" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at Monza gates?", status: "public", imageSlug: "__no-image-yet__", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at Monza?", status: "public", imageSlug: "history-of-monza-walking-old-banking-mrc4ka26" },
    { id: "luxury", label: "Luxury Guide", question: "What's the best hospitality option at the Italian Grand Prix?", status: "teaser", imageSlug: "paddock-club-champions-club-hospitality-mrbsb3a1", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/brazilian-grand-prix-paddock-club.jpg" },
  ],
  // Australian Grand Prix 2027 — scaffolded 20 Sep 2026. All 21 experiences
  // real/seeded (status: in_review/published — publish remaining via
  // /curator/review before all spoke cards render), all 21 already
  // hero-imaged (content/data build completed in a prior session — see
  // project_australian_gp_2027_experiences memory). Real imageSlug values
  // used directly. Weather/Arrival/Tickets use the skill's standing
  // cross-event default images (imageOverride), set here at config-creation
  // time per the skill's explicit rule. Real planner_hotel_tier_cost/
  // planner_ticket_tier_cost/planner_destination_bands/planner_flight_cost
  // rows already exist for Melbourne/this event (seeded in the prior
  // session) — Cost spoke should render real data, not the empty-state
  // fallback. 2-4 Apr 2027 is a Sprint weekend (Practice 1 + Sprint
  // Qualifying Friday, Sprint Race + Qualifying Saturday, Race Sunday) —
  // confirmed via grandprix.com.au's official schedule page 20 Sep 2026;
  // exact session clock times not yet published — see
  // project_australian_gp_2027_sprint_format memory. Spoke-mapping agreed
  // with the founder 20 Sep 2026: Lakeside Festival and Fan Zone both sit on
  // Arrival (race-week in-park fan program), not Day Trips.
  "australian-grand-prix": [
    { id: "cost", label: "Cost Guide", question: "How much does an Australian Grand Prix weekend in Melbourne cost?", status: "teaser", imageSlug: "albert-park-circuit-inside-the-track-mu9c6dq0", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events/hero/australian-grand-prix-cost-fangio-grandstand.jpg" },
    { id: "tickets", label: "Ticket Guide", question: "Which Albert Park grandstand is the best buy?", status: "teaser", imageSlug: "ausgp-ticket-guide-grandstands-park-pass-mu9ccj0n", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the Australian Grand Prix?", status: "teaser", imageSlug: "where-to-stay-melbourne-boxing-day-msvp80zu" },
    { id: "getting-there", label: "Getting There", question: "How do I get to Albert Park?", status: "public", imageSlug: "getting-to-albert-park-tram-train-mu9c7ocr" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at the Australian Grand Prix, and what should I pack?", status: "public", imageSlug: "melbourne-april-weather-what-to-pack-mu9c9btl", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first Australian Grand Prix?", status: "public", imageSlug: "first-timers-guide-albert-park-mu9cdxo6" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat in Melbourne during Australian Grand Prix weekend?", status: "teaser", imageSlug: "melbourne-coffee-food-culture-guide-bt5u1c" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips during Australian Grand Prix weekend?", status: "teaser", imageSlug: "great-ocean-road-twelve-apostles-daytrip-msxbk23p" },
    { id: "itinerary", label: "Trip Schedule", question: "What does an Australian Grand Prix Sprint weekend actually look like?", status: "teaser", imageSlug: "lakeside-festival-albert-park-mu9cgpaz" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at Albert Park gates?", status: "public", imageSlug: "arrival-queue-guide-gates-bag-policy-mu9caq03", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at Albert Park?", status: "public", imageSlug: "albert-park-circuit-inside-the-track-mu9c6dq0" },
    { id: "luxury", label: "Luxury Guide", question: "What's the best hospitality option at the Australian Grand Prix?", status: "teaser", imageSlug: "f1-paddock-club-trackside-hospitality-mu9c506w" },
  ],
  // Japanese Grand Prix 2027 — built 22 Sep 2026. All 20 experiences real/
  // seeded (status: in_review — publish via /curator/review before spoke
  // cards render), zero hero images yet (deferred pass per founder's
  // explicit instruction — see project_japanese_gp_experiences memory), so
  // every imageSlug is set to the blank sentinel per the skill's §3 rule.
  // Weather/Arrival/Tickets use the skill's standing cross-event default
  // images (imageOverride), set here at config-creation time per the
  // skill's explicit rule — not deferred. 2027 is Suzuka's first-ever
  // Sprint weekend (9-11 Apr 2027) — session order confirmed (FP1+Sprint
  // Quali Fri, Sprint+Quali Sat, Race Sun) but exact clock times not yet
  // published as of this build; stated honestly per skill §2a-3/§2a-5. No
  // planner_hotel_tier_cost/planner_ticket_tier_cost/planner_destination_bands/
  // planner_flight_cost rows exist for Suzuka yet — Cost spoke renders its
  // real "no data yet" empty state, matching every sibling event's pattern.
  // Spoke-mapping: tickets covers GA/Grandstand G/Q2/V1-V2/Ticket Guide (also
  // cross-referenced Hospitality Tiers); hotels covers Where to Stay; day-trips
  // covers Nagoya/Osaka/Ise/Sumo; itinerary covers Suzuka City + Circuit
  // Park & Motopia (no dedicated day-by-day source experience, matches
  // Italian GP's pattern); arrival covers GP Square & Fan Zones; luxury
  // covers Hospitality Tiers + V1/V2 Grandstand.
  // imageSlug values corrected 29 Sep 2026 — every entry was still the
  // "__no-image-yet__" sentinel from the initial scaffold, despite all 20
  // experiences having real hero images and being published (founder
  // caught this live via screenshot: every spoke tile blank). getSpokeImage()
  // matches imageSlug as a substring against linkedExperiences' slugs, so
  // the sentinel could never match anything — now pointed at each spoke's
  // real representative experience, confirmed against what each spoke
  // component actually references (grepped per-file, not guessed). Cost/
  // Tickets/Weather/Arrival keep the mandatory cross-event standing
  // imageOverride (the 3 shared Bahrain-GP-sourced placeholder images —
  // same on every event per the hub-and-spoke skill's rule) — corrected
  // 29 Sep 2026 after wrongly dropping them on the first pass, founder
  // caught it live.
  "japanese-grand-prix": [
    { id: "cost", label: "Cost Guide", question: "How much does a Suzuka Grand Prix weekend cost?", status: "teaser", imageSlug: "japanese-gp-suzuka-weather-pack" },
    { id: "tickets", label: "Ticket Guide", question: "Which Suzuka ticket is the best buy?", status: "teaser", imageSlug: "japanese-gp-suzuka-ticket-guide", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the Japanese Grand Prix?", status: "teaser", imageSlug: "japanese-gp-suzuka-where-to-stay" },
    { id: "getting-there", label: "Getting There", question: "How do I get to Suzuka Circuit?", status: "public", imageSlug: "japanese-gp-suzuka-getting-there" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at the Japanese Grand Prix, and what should I pack?", status: "public", imageSlug: "japanese-gp-suzuka-weather-pack", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first Suzuka race weekend?", status: "public", imageSlug: "japanese-gp-suzuka-first-timer-guide" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat in Nagoya during Japanese Grand Prix race weekend?", status: "teaser", imageSlug: "japanese-gp-nagoya-food-scene" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips from Nagoya during Japanese Grand Prix weekend?", status: "teaser", imageSlug: "japanese-gp-nagoya-day-trip" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a Suzuka Grand Prix Sprint weekend actually look like?", status: "teaser", imageSlug: "japanese-gp-suzuka-city" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at Suzuka Circuit gates?", status: "public", imageSlug: "japanese-gp-suzuka-fan-zones", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at Suzuka Circuit?", status: "public", imageSlug: "japanese-gp-suzuka-circuit-park-motopia" },
    { id: "luxury", label: "Luxury Guide", question: "What's the best hospitality option at the Japanese Grand Prix?", status: "teaser", imageSlug: "japanese-gp-suzuka-hospitality-tiers" },
  ],
  // Chinese Grand Prix 2027 — built 23 Sep 2026. All 22 experiences real/
  // seeded (status: in_review — publish via /curator/review before spoke
  // cards render), zero hero images yet (deferred pass per founder's
  // explicit instruction, matching Japanese GP's pattern), so every
  // imageSlug is set to the blank sentinel per the skill's §3 rule. Weather/
  // Arrival/Tickets use the skill's standing cross-event default images
  // (imageOverride), set here at config-creation time per the skill's
  // explicit rule — not deferred. 16-18 Apr 2027, regular (non-sprint)
  // weekend format confirmed directly by the founder; exact session clock
  // times not yet published on any official F1 channel as of this build —
  // stated honestly per skill §2a-3/§2a-5. No planner_hotel_tier_cost/
  // planner_ticket_tier_cost/planner_destination_bands/planner_flight_cost
  // rows exist for Shanghai/this event yet — Cost spoke renders its real "no
  // data yet" empty state; a separate session is researching real cost data
  // in parallel (per founder instruction, this build's Cost spoke stays a
  // placeholder, not filled in here). Sourcing note: formula1shanghai.com
  // is NOT cited anywhere in this event's content, per explicit founder
  // instruction mid-build — official sources only (formula1.com,
  // ticketing.formula1.com, f1experiences.com) plus independently-
  // corroborated neutral/government sources for non-F1 content (Wikipedia,
  // Shanghai/Jiading government tourism sites). Spoke-mapping: tickets
  // covers Grandstands A/B/H/K, GA, Paddock Club/Hospitality, Ticket Guide;
  // getting-there covers Getting to the Circuit; arrival covers Arrival &
  // Entry Guide, Fan Zone; hotels covers Where to Stay; where-to-eat covers
  // Nanxiang Xiaolongbao, Anting Old Street, Mr & Mrs Bund; day-trips covers
  // the 3 reused day trips (Hangzhou, Suzhou, Zhujiajiao) + the 4 reused
  // downtown Shanghai pieces (Bund, Yu Garden, French Concession, Lujiazui);
  // map covers Shanghai Circuit — Karting, Museum & Porsche Centre; first-
  // timer-guide covers First-Timer's Guide, Anting neighborhood; weather
  // covers Weather & What to Pack; luxury covers Paddock Club/Hospitality
  // (cross-referenced from tickets) + Mr & Mrs Bund (cross-referenced from
  // where-to-eat); itinerary and cost have no dedicated source experience
  // (matches Italian GP/Japanese GP's pattern) — itinerary renders real
  // general content without a linked SpokeExperienceCard, cost stays a
  // placeholder pending the parallel cost-research session.
  // Hero images switched 2 Oct 2026 from the blank "__no-image-yet__"
  // sentinel to each spoke's own linked-experience imageSlug, matching the
  // real, Shanghai-specific hero already seeded on that experience (founder
  // request: reuse the spoke's main ExperienceCard image). Tickets,
  // Weather, and Arrival keep the standard cross-event templated
  // imageOverride (bahrain-grand-prix-cost/-packing/-arrival.jpg) — every
  // other event in this file uses that same templated trio for these three
  // spokes specifically, so Chinese GP follows the established pattern
  // rather than diverging from every sibling event. Cost and Itinerary have
  // no single linked experience card (see those spokes' own files), so
  // they reuse the circuit-venue and ticket-guide images respectively as
  // the closest representative shot.
  "chinese-grand-prix": [
    { id: "cost", label: "Cost Guide", question: "How much does a Chinese Grand Prix weekend cost?", status: "teaser", imageSlug: "chinese-gp-circuit-venue-" },
    { id: "tickets", label: "Ticket Guide", question: "Which Shanghai grandstand is the best buy?", status: "teaser", imageSlug: "chinese-gp-ticket-guide-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the Chinese Grand Prix?", status: "teaser", imageSlug: "chinese-gp-where-to-stay-" },
    { id: "getting-there", label: "Getting There", question: "How do I get to Shanghai International Circuit?", status: "public", imageSlug: "chinese-gp-getting-there-" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at the Chinese Grand Prix, and what should I pack?", status: "public", imageSlug: "chinese-gp-weather-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first Chinese Grand Prix?", status: "public", imageSlug: "china-visa-apps-payments-guide-" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat during Chinese Grand Prix race weekend?", status: "teaser", imageSlug: "chinese-gp-upscale-dining-" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips during Chinese Grand Prix weekend?", status: "teaser", imageSlug: "hangzhou-west-lake-day-trip-" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a Chinese Grand Prix weekend actually look like?", status: "teaser", imageSlug: "chinese-gp-ticket-guide-" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at Shanghai International Circuit gates?", status: "public", imageSlug: "chinese-gp-arrival-guide-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at Shanghai International Circuit?", status: "public", imageSlug: "chinese-gp-circuit-venue-" },
    { id: "luxury", label: "Luxury Guide", question: "What's the best hospitality option at the Chinese Grand Prix?", status: "teaser", imageSlug: "chinese-gp-paddock-club-" },
  ],
  // Border-Gavaskar Trophy 2027 — cricket, 3 of the 5 Test cities in pack
  // scope (Nagpur, Chennai, Ahmedabad). Every imageSlug below is a distinct
  // real seeded experience slug, confirmed against the live DB 9 Oct 2026 —
  // see feedback_spoke_image_assignment_unclear memory for why that matters.
  "border-gavaskar-trophy-2027": [
    // imageSlugs below are aligned to match what each spoke component
    // actually renders as content (not just a thematically-close pick) —
    // see each spoke's own linkedExperiences.find(...) calls. Cost and
    // Tickets both display chennai-hospitality-tiers/ahmedabad-which-stand;
    // Cost's tile uses the former as its distinct pick since Cost itself
    // has no dedicated content experience (local-price table only).
    { id: "cost", label: "Cost Guide", question: "How much does a Border-Gavaskar Trophy trip across India cost?", status: "teaser", imageSlug: "chennai-hospitality-tiers" },
    { id: "tickets", label: "Ticket Guide", question: "Which stand should I pick for the Border-Gavaskar Trophy?", status: "teaser", imageSlug: "ahmedabad-which-stand", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay across Nagpur, Chennai, and Ahmedabad?", status: "teaser", imageSlug: "where-to-stay-chennai" },
    { id: "getting-there", label: "Getting There", question: "How do I get to VCA Jamtha, Chepauk, and Narendra Modi Stadium?", status: "public", imageSlug: "vca-getting-there" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like in India in January-February, and what should I pack?", status: "public", imageSlug: "india-weather-packing", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first trip to India?", status: "public", imageSlug: "first-time-india" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat across Nagpur, Chennai, and Ahmedabad?", status: "teaser", imageSlug: "chennai-filter-coffee-dosa" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips during the Border-Gavaskar Trophy?", status: "teaser", imageSlug: "statue-of-unity", heroImagePosition: "center 20%" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a Border-Gavaskar Trophy trip across 3 cities actually look like?", status: "teaser", imageSlug: "bgt-planning-guide" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at the grounds for the Border-Gavaskar Trophy?", status: "public", imageSlug: "vca-stadium-jamtha", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at VCA Jamtha, Chepauk, and Narendra Modi Stadium?", status: "public", imageSlug: "narendra-modi-stadium" },
    { id: "luxury", label: "Luxury Guide", question: "What does a genuinely luxury Border-Gavaskar Trophy trip look like?", status: "teaser", imageSlug: "where-to-stay-ahmedabad" },
  ],
  // Saudi Arabian Grand Prix 2027 — built from scratch, 13 Dec 2026. All 20
  // experiences real/seeded/published (status: published, so spoke cards
  // render immediately, no curator-review gate blocking them). packRank not
  // yet set by the curator (curator-owned step, per feedback_packrank_curator_owned
  // memory) — flagged as a pre-launch open item, not something this build
  // sets. Spoke-to-experience mapping agreed with the founder before this
  // build started: Tickets gets the 4 grandstand/GA cards, Luxury gets
  // Premium Hospitality + Paddock Club (moved there from Tickets per
  // founder instruction), Hotels gets the 3 accommodation experiences,
  // Where to Eat gets both dining experiences, Day Trips gets all 4
  // cultural/day-trip experiences (Al-Balad, Red Sea Diving, Floating
  // Mosque, Sculpture Museum — even 2x2 grid), Itinerary gets Fan Village,
  // Map gets Circuit Overview, Getting There/Weather/First-Timer Guide each
  // get their own single matching experience. Cost and Arrival have no
  // dedicated card (same pattern as every sibling event). No
  // "__no-image-yet__" sentinel needed — every experience already has a
  // real hero image from the earlier image-sourcing pass. Weather/Arrival/
  // Tickets use the skill's standing cross-event default images
  // (imageOverride), set here at config-creation time per the skill's
  // explicit rule. Zero planner_hotel_tier_cost/planner_destination_bands/
  // planner_flight_cost rows exist for Jeddah as of this build — Cost spoke
  // ships as an honest "not live yet" placeholder for hotel/flight/local
  // cost data; real ticket-tier data (4 tiers) already exists and is used
  // directly. Real Dodo product IDs confirmed by founder from the live Dodo
  // dashboard, 13 Dec 2026 — see lib/packPricing.ts. Mini-packs (Tickets/
  // Hotels/Itinerary) use the standing shared cross-event Dodo IDs, per
  // founder's explicit instruction not to create new per-event products.
  "saudi-arabian-grand-prix": [
    { id: "cost", label: "Cost Guide", question: "How much does a Saudi Arabian Grand Prix weekend cost?", status: "teaser", imageSlug: "saudi-gp-circuit-overview-" },
    { id: "tickets", label: "Ticket Guide", question: "Which Jeddah Corniche Circuit grandstand is the best buy?", status: "teaser", imageSlug: "saudi-gp-main-grandstand-a-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-cost.jpg" },
    { id: "hotels", label: "Where to Stay", question: "Where should I stay for the Saudi Arabian Grand Prix?", status: "teaser", imageSlug: "saudi-gp-circuit-side-luxury-stays-" },
    { id: "getting-there", label: "Getting There", question: "How do I get to Jeddah Corniche Circuit?", status: "public", imageSlug: "saudi-gp-getting-there-" },
    { id: "weather", label: "Weather & What to Pack", question: "What's the weather like at the Saudi Arabian Grand Prix, and what should I pack?", status: "public", imageSlug: "saudi-gp-weather-guide-march-jeddah-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-packing.jpg" },
    { id: "first-timer-guide", label: "First-Timer's Guide", question: "What do I need to know for my first Saudi Arabian Grand Prix?", status: "public", imageSlug: "saudi-gp-first-timers-guide-" },
    { id: "where-to-eat", label: "Where to Eat", question: "Where to eat in Jeddah during race weekend?", status: "teaser", imageSlug: "saudi-gp-corniche-seafood-dining-" },
    { id: "day-trips", label: "Day Trips", question: "What are the best day trips and attractions around Jeddah?", status: "teaser", imageSlug: "saudi-gp-al-balad-unesco-old-town-" },
    { id: "itinerary", label: "Trip Schedule", question: "What does a Saudi Arabian Grand Prix weekend actually look like?", status: "teaser", imageSlug: "saudi-gp-fan-village-post-race-concerts-" },
    { id: "arrival", label: "Arrival & Queue Guide", question: "What time should I arrive at Jeddah Corniche Circuit gates?", status: "public", imageSlug: "saudi-gp-getting-there-", imageOverride: "https://pub-1f82767ac9104d8fb6843eda4d7971e3.r2.dev/sporting-events%2Fhero%2Fbahrain-grand-prix-arrival.jpg" },
    { id: "map", label: "Venue Map", question: "What facilities are available at Jeddah Corniche Circuit?", status: "public", imageSlug: "saudi-gp-circuit-overview-" },
    { id: "luxury", label: "Luxury Guide", question: "What's the best hospitality option at the Saudi Arabian Grand Prix?", status: "teaser", imageSlug: "saudi-gp-paddock-club-" },
  ],
};
