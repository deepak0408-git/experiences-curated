import type { ComponentType } from "react";
import HUNCostSpoke from "./hungarian-grand-prix/CostSpoke";
import HUNTicketsSpoke from "./hungarian-grand-prix/TicketsSpoke";
import HUNHotelsSpoke from "./hungarian-grand-prix/HotelsSpoke";
import HUNGettingThereSpoke from "./hungarian-grand-prix/GettingThereSpoke";
import HUNWeatherSpoke from "./hungarian-grand-prix/WeatherSpoke";
import HUNFirstTimerGuideSpoke from "./hungarian-grand-prix/FirstTimerGuideSpoke";
import HUNWhereToEatSpoke from "./hungarian-grand-prix/WhereToEatSpoke";
import HUNDayTripsSpoke from "./hungarian-grand-prix/DayTripsSpoke";
import HUNItinerarySpoke from "./hungarian-grand-prix/ItinerarySpoke";
import HUNArrivalSpoke from "./hungarian-grand-prix/ArrivalSpoke";
import HUNMapSpoke from "./hungarian-grand-prix/MapSpoke";
import HUNLuxurySpoke from "./hungarian-grand-prix/LuxurySpoke";

import BGPCostSpoke from "./belgian-grand-prix/CostSpoke";
import BGPTicketsSpoke from "./belgian-grand-prix/TicketsSpoke";
import BGPHotelsSpoke from "./belgian-grand-prix/HotelsSpoke";
import BGPGettingThereSpoke from "./belgian-grand-prix/GettingThereSpoke";
import BGPWeatherSpoke from "./belgian-grand-prix/WeatherSpoke";
import BGPFirstTimerGuideSpoke from "./belgian-grand-prix/FirstTimerGuideSpoke";
import BGPWhereToEatSpoke from "./belgian-grand-prix/WhereToEatSpoke";
import BGPDayTripsSpoke from "./belgian-grand-prix/DayTripsSpoke";
import BGPItinerarySpoke from "./belgian-grand-prix/ItinerarySpoke";
import BGPArrivalSpoke from "./belgian-grand-prix/ArrivalSpoke";
import BGPMapSpoke from "./belgian-grand-prix/MapSpoke";
import BGPLuxurySpoke from "./belgian-grand-prix/LuxurySpoke";

import CostSpoke from "./bahrain-grand-prix/CostSpoke";
import TicketsSpoke from "./bahrain-grand-prix/TicketsSpoke";
import HotelsSpoke from "./bahrain-grand-prix/HotelsSpoke";
import GettingThereSpoke from "./bahrain-grand-prix/GettingThereSpoke";
import WeatherSpoke from "./bahrain-grand-prix/WeatherSpoke";
import FirstTimerGuideSpoke from "./bahrain-grand-prix/FirstTimerGuideSpoke";
import WhereToEatSpoke from "./bahrain-grand-prix/WhereToEatSpoke";
import DayTripsSpoke from "./bahrain-grand-prix/DayTripsSpoke";
import ItinerarySpoke from "./bahrain-grand-prix/ItinerarySpoke";
import ArrivalSpoke from "./bahrain-grand-prix/ArrivalSpoke";
import MapSpoke from "./bahrain-grand-prix/MapSpoke";
import LuxurySpoke from "./bahrain-grand-prix/LuxurySpoke";

import SGCostSpoke from "./singapore-grand-prix/CostSpoke";
import SGTicketsSpoke from "./singapore-grand-prix/TicketsSpoke";
import SGHotelsSpoke from "./singapore-grand-prix/HotelsSpoke";
import SGGettingThereSpoke from "./singapore-grand-prix/GettingThereSpoke";
import SGWeatherSpoke from "./singapore-grand-prix/WeatherSpoke";
import SGFirstTimerGuideSpoke from "./singapore-grand-prix/FirstTimerGuideSpoke";
import SGWhereToEatSpoke from "./singapore-grand-prix/WhereToEatSpoke";
import SGDayTripsSpoke from "./singapore-grand-prix/DayTripsSpoke";
import SGItinerarySpoke from "./singapore-grand-prix/ItinerarySpoke";
import SGArrivalSpoke from "./singapore-grand-prix/ArrivalSpoke";
import SGMapSpoke from "./singapore-grand-prix/MapSpoke";
import SGLuxurySpoke from "./singapore-grand-prix/LuxurySpoke";

import ATPCostSpoke from "./atp-finals/CostSpoke";
import ATPTicketsSpoke from "./atp-finals/TicketsSpoke";
import ATPHotelsSpoke from "./atp-finals/HotelsSpoke";
import ATPGettingThereSpoke from "./atp-finals/GettingThereSpoke";
import ATPWeatherSpoke from "./atp-finals/WeatherSpoke";
import ATPFirstTimerGuideSpoke from "./atp-finals/FirstTimerGuideSpoke";
import ATPWhereToEatSpoke from "./atp-finals/WhereToEatSpoke";
import ATPDayTripsSpoke from "./atp-finals/DayTripsSpoke";
import ATPItinerarySpoke from "./atp-finals/ItinerarySpoke";
import ATPArrivalSpoke from "./atp-finals/ArrivalSpoke";
import ATPMapSpoke from "./atp-finals/MapSpoke";
import ATPLuxurySpoke from "./atp-finals/LuxurySpoke";

import SHCostSpoke from "./shanghai-masters/CostSpoke";
import SHTicketsSpoke from "./shanghai-masters/TicketsSpoke";
import SHHotelsSpoke from "./shanghai-masters/HotelsSpoke";
import SHGettingThereSpoke from "./shanghai-masters/GettingThereSpoke";
import SHWeatherSpoke from "./shanghai-masters/WeatherSpoke";
import SHFirstTimerGuideSpoke from "./shanghai-masters/FirstTimerGuideSpoke";
import SHWhereToEatSpoke from "./shanghai-masters/WhereToEatSpoke";
import SHDayTripsSpoke from "./shanghai-masters/DayTripsSpoke";
import SHItinerarySpoke from "./shanghai-masters/ItinerarySpoke";
import SHArrivalSpoke from "./shanghai-masters/ArrivalSpoke";
import SHMapSpoke from "./shanghai-masters/MapSpoke";
import SHLuxurySpoke from "./shanghai-masters/LuxurySpoke";

import NZACostSpoke from "./new-zealand-in-australia-cricket-2026-27/CostSpoke";
import NZATicketsSpoke from "./new-zealand-in-australia-cricket-2026-27/TicketsSpoke";
import NZAHotelsSpoke from "./new-zealand-in-australia-cricket-2026-27/HotelsSpoke";
import NZAGettingThereSpoke from "./new-zealand-in-australia-cricket-2026-27/GettingThereSpoke";
import NZAWeatherSpoke from "./new-zealand-in-australia-cricket-2026-27/WeatherSpoke";
import NZAFirstTimerGuideSpoke from "./new-zealand-in-australia-cricket-2026-27/FirstTimerGuideSpoke";
import NZAWhereToEatSpoke from "./new-zealand-in-australia-cricket-2026-27/WhereToEatSpoke";
import NZADayTripsSpoke from "./new-zealand-in-australia-cricket-2026-27/DayTripsSpoke";
import NZAItinerarySpoke from "./new-zealand-in-australia-cricket-2026-27/ItinerarySpoke";
import NZAArrivalSpoke from "./new-zealand-in-australia-cricket-2026-27/ArrivalSpoke";
import NZAMapSpoke from "./new-zealand-in-australia-cricket-2026-27/MapSpoke";
import NZALuxurySpoke from "./new-zealand-in-australia-cricket-2026-27/LuxurySpoke";

import WimCostSpoke from "./wimbledon/CostSpoke";
import WimTicketsSpoke from "./wimbledon/TicketsSpoke";
import WimHotelsSpoke from "./wimbledon/HotelsSpoke";
import WimGettingThereSpoke from "./wimbledon/GettingThereSpoke";
import WimWeatherSpoke from "./wimbledon/WeatherSpoke";
import WimFirstTimerGuideSpoke from "./wimbledon/FirstTimerGuideSpoke";
import WimWhereToEatSpoke from "./wimbledon/WhereToEatSpoke";
import WimDayTripsSpoke from "./wimbledon/DayTripsSpoke";
import WimItinerarySpoke from "./wimbledon/ItinerarySpoke";
import WimArrivalSpoke from "./wimbledon/ArrivalSpoke";
import WimMapSpoke from "./wimbledon/MapSpoke";
import WimLuxurySpoke from "./wimbledon/LuxurySpoke";

import AOCostSpoke from "./australian-open/CostSpoke";
import AOTicketsSpoke from "./australian-open/TicketsSpoke";
import AOHotelsSpoke from "./australian-open/HotelsSpoke";
import AOGettingThereSpoke from "./australian-open/GettingThereSpoke";
import AOWeatherSpoke from "./australian-open/WeatherSpoke";
import AOFirstTimerGuideSpoke from "./australian-open/FirstTimerGuideSpoke";
import AOWhereToEatSpoke from "./australian-open/WhereToEatSpoke";
import AODayTripsSpoke from "./australian-open/DayTripsSpoke";
import AOItinerarySpoke from "./australian-open/ItinerarySpoke";
import AOArrivalSpoke from "./australian-open/ArrivalSpoke";
import AOMapSpoke from "./australian-open/MapSpoke";
import AOLuxurySpoke from "./australian-open/LuxurySpoke";

import LVCostSpoke from "./las-vegas-grand-prix/CostSpoke";
import LVTicketsSpoke from "./las-vegas-grand-prix/TicketsSpoke";
import LVHotelsSpoke from "./las-vegas-grand-prix/HotelsSpoke";
import LVGettingThereSpoke from "./las-vegas-grand-prix/GettingThereSpoke";
import LVWeatherSpoke from "./las-vegas-grand-prix/WeatherSpoke";
import LVFirstTimerGuideSpoke from "./las-vegas-grand-prix/FirstTimerGuideSpoke";
import LVWhereToEatSpoke from "./las-vegas-grand-prix/WhereToEatSpoke";
import LVDayTripsSpoke from "./las-vegas-grand-prix/DayTripsSpoke";
import LVItinerarySpoke from "./las-vegas-grand-prix/ItinerarySpoke";
import LVArrivalSpoke from "./las-vegas-grand-prix/ArrivalSpoke";
import LVMapSpoke from "./las-vegas-grand-prix/MapSpoke";
import LVLuxurySpoke from "./las-vegas-grand-prix/LuxurySpoke";

import ADCostSpoke from "./abu-dhabi-grand-prix/CostSpoke";
import ADTicketsSpoke from "./abu-dhabi-grand-prix/TicketsSpoke";
import ADHotelsSpoke from "./abu-dhabi-grand-prix/HotelsSpoke";
import ADGettingThereSpoke from "./abu-dhabi-grand-prix/GettingThereSpoke";
import ADWeatherSpoke from "./abu-dhabi-grand-prix/WeatherSpoke";
import ADFirstTimerGuideSpoke from "./abu-dhabi-grand-prix/FirstTimerGuideSpoke";
import ADWhereToEatSpoke from "./abu-dhabi-grand-prix/WhereToEatSpoke";
import ADDayTripsSpoke from "./abu-dhabi-grand-prix/DayTripsSpoke";
import ADItinerarySpoke from "./abu-dhabi-grand-prix/ItinerarySpoke";
import ADArrivalSpoke from "./abu-dhabi-grand-prix/ArrivalSpoke";
import ADMapSpoke from "./abu-dhabi-grand-prix/MapSpoke";
import ADLuxurySpoke from "./abu-dhabi-grand-prix/LuxurySpoke";

import FOCostSpoke from "./french-open/CostSpoke";
import FOTicketsSpoke from "./french-open/TicketsSpoke";
import FOHotelsSpoke from "./french-open/HotelsSpoke";
import FOGettingThereSpoke from "./french-open/GettingThereSpoke";
import FOWeatherSpoke from "./french-open/WeatherSpoke";
import FOFirstTimerGuideSpoke from "./french-open/FirstTimerGuideSpoke";
import FOWhereToEatSpoke from "./french-open/WhereToEatSpoke";
import FODayTripsSpoke from "./french-open/DayTripsSpoke";
import FOItinerarySpoke from "./french-open/ItinerarySpoke";
import FOArrivalSpoke from "./french-open/ArrivalSpoke";
import FOMapSpoke from "./french-open/MapSpoke";
import FOLuxurySpoke from "./french-open/LuxurySpoke";

import USCostSpoke from "./united-states-grand-prix/CostSpoke";
import USTicketsSpoke from "./united-states-grand-prix/TicketsSpoke";
import USHotelsSpoke from "./united-states-grand-prix/HotelsSpoke";
import USGettingThereSpoke from "./united-states-grand-prix/GettingThereSpoke";
import USWeatherSpoke from "./united-states-grand-prix/WeatherSpoke";
import USFirstTimerGuideSpoke from "./united-states-grand-prix/FirstTimerGuideSpoke";
import USWhereToEatSpoke from "./united-states-grand-prix/WhereToEatSpoke";
import USDayTripsSpoke from "./united-states-grand-prix/DayTripsSpoke";
import USItinerarySpoke from "./united-states-grand-prix/ItinerarySpoke";
import USArrivalSpoke from "./united-states-grand-prix/ArrivalSpoke";
import USMapSpoke from "./united-states-grand-prix/MapSpoke";
import USLuxurySpoke from "./united-states-grand-prix/LuxurySpoke";

import MCCostSpoke from "./mexico-city-grand-prix/CostSpoke";
import MCTicketsSpoke from "./mexico-city-grand-prix/TicketsSpoke";
import MCHotelsSpoke from "./mexico-city-grand-prix/HotelsSpoke";
import MCGettingThereSpoke from "./mexico-city-grand-prix/GettingThereSpoke";
import MCWeatherSpoke from "./mexico-city-grand-prix/WeatherSpoke";
import MCFirstTimerGuideSpoke from "./mexico-city-grand-prix/FirstTimerGuideSpoke";
import MCWhereToEatSpoke from "./mexico-city-grand-prix/WhereToEatSpoke";
import MCDayTripsSpoke from "./mexico-city-grand-prix/DayTripsSpoke";
import MCItinerarySpoke from "./mexico-city-grand-prix/ItinerarySpoke";
import MCArrivalSpoke from "./mexico-city-grand-prix/ArrivalSpoke";
import MCMapSpoke from "./mexico-city-grand-prix/MapSpoke";
import MCLuxurySpoke from "./mexico-city-grand-prix/LuxurySpoke";

import BGCostSpoke from "./brazilian-grand-prix/CostSpoke";
import BGTicketsSpoke from "./brazilian-grand-prix/TicketsSpoke";
import BGHotelsSpoke from "./brazilian-grand-prix/HotelsSpoke";
import BGGettingThereSpoke from "./brazilian-grand-prix/GettingThereSpoke";
import BGWeatherSpoke from "./brazilian-grand-prix/WeatherSpoke";
import BGFirstTimerGuideSpoke from "./brazilian-grand-prix/FirstTimerGuideSpoke";
import BGWhereToEatSpoke from "./brazilian-grand-prix/WhereToEatSpoke";
import BGDayTripsSpoke from "./brazilian-grand-prix/DayTripsSpoke";
import BGItinerarySpoke from "./brazilian-grand-prix/ItinerarySpoke";
import BGArrivalSpoke from "./brazilian-grand-prix/ArrivalSpoke";
import BGMapSpoke from "./brazilian-grand-prix/MapSpoke";
import BGLuxurySpoke from "./brazilian-grand-prix/LuxurySpoke";

import QGCostSpoke from "./qatar-grand-prix/CostSpoke";
import QGTicketsSpoke from "./qatar-grand-prix/TicketsSpoke";
import QGHotelsSpoke from "./qatar-grand-prix/HotelsSpoke";
import QGGettingThereSpoke from "./qatar-grand-prix/GettingThereSpoke";
import QGWeatherSpoke from "./qatar-grand-prix/WeatherSpoke";
import QGFirstTimerGuideSpoke from "./qatar-grand-prix/FirstTimerGuideSpoke";
import QGWhereToEatSpoke from "./qatar-grand-prix/WhereToEatSpoke";
import QGDayTripsSpoke from "./qatar-grand-prix/DayTripsSpoke";
import QGItinerarySpoke from "./qatar-grand-prix/ItinerarySpoke";
import QGArrivalSpoke from "./qatar-grand-prix/ArrivalSpoke";
import QGMapSpoke from "./qatar-grand-prix/MapSpoke";
import QGLuxurySpoke from "./qatar-grand-prix/LuxurySpoke";

import MGCostSpoke from "./miami-grand-prix/CostSpoke";
import MGTicketsSpoke from "./miami-grand-prix/TicketsSpoke";
import MGHotelsSpoke from "./miami-grand-prix/HotelsSpoke";
import MGGettingThereSpoke from "./miami-grand-prix/GettingThereSpoke";
import MGWeatherSpoke from "./miami-grand-prix/WeatherSpoke";
import MGFirstTimerGuideSpoke from "./miami-grand-prix/FirstTimerGuideSpoke";
import MGWhereToEatSpoke from "./miami-grand-prix/WhereToEatSpoke";
import MGDayTripsSpoke from "./miami-grand-prix/DayTripsSpoke";
import MGItinerarySpoke from "./miami-grand-prix/ItinerarySpoke";
import MGArrivalSpoke from "./miami-grand-prix/ArrivalSpoke";
import MGMapSpoke from "./miami-grand-prix/MapSpoke";
import MGLuxurySpoke from "./miami-grand-prix/LuxurySpoke";

import IGCostSpoke from "./italian-grand-prix/CostSpoke";
import IGTicketsSpoke from "./italian-grand-prix/TicketsSpoke";
import IGHotelsSpoke from "./italian-grand-prix/HotelsSpoke";
import IGGettingThereSpoke from "./italian-grand-prix/GettingThereSpoke";
import IGWeatherSpoke from "./italian-grand-prix/WeatherSpoke";
import IGFirstTimerGuideSpoke from "./italian-grand-prix/FirstTimerGuideSpoke";
import IGWhereToEatSpoke from "./italian-grand-prix/WhereToEatSpoke";
import IGDayTripsSpoke from "./italian-grand-prix/DayTripsSpoke";
import IGItinerarySpoke from "./italian-grand-prix/ItinerarySpoke";
import IGArrivalSpoke from "./italian-grand-prix/ArrivalSpoke";
import IGMapSpoke from "./italian-grand-prix/MapSpoke";
import IGLuxurySpoke from "./italian-grand-prix/LuxurySpoke";

import AGCostSpoke from "./australian-grand-prix/CostSpoke";
import AGTicketsSpoke from "./australian-grand-prix/TicketsSpoke";
import AGHotelsSpoke from "./australian-grand-prix/HotelsSpoke";
import AGGettingThereSpoke from "./australian-grand-prix/GettingThereSpoke";
import AGWeatherSpoke from "./australian-grand-prix/WeatherSpoke";
import AGFirstTimerGuideSpoke from "./australian-grand-prix/FirstTimerGuideSpoke";
import AGWhereToEatSpoke from "./australian-grand-prix/WhereToEatSpoke";
import AGDayTripsSpoke from "./australian-grand-prix/DayTripsSpoke";
import AGItinerarySpoke from "./australian-grand-prix/ItinerarySpoke";
import AGArrivalSpoke from "./australian-grand-prix/ArrivalSpoke";
import AGMapSpoke from "./australian-grand-prix/MapSpoke";
import AGLuxurySpoke from "./australian-grand-prix/LuxurySpoke";

import JGCostSpoke from "./japanese-grand-prix/CostSpoke";
import JGTicketsSpoke from "./japanese-grand-prix/TicketsSpoke";
import JGHotelsSpoke from "./japanese-grand-prix/HotelsSpoke";
import JGGettingThereSpoke from "./japanese-grand-prix/GettingThereSpoke";
import JGWeatherSpoke from "./japanese-grand-prix/WeatherSpoke";
import JGFirstTimerGuideSpoke from "./japanese-grand-prix/FirstTimerGuideSpoke";
import JGWhereToEatSpoke from "./japanese-grand-prix/WhereToEatSpoke";
import JGDayTripsSpoke from "./japanese-grand-prix/DayTripsSpoke";
import JGItinerarySpoke from "./japanese-grand-prix/ItinerarySpoke";
import JGArrivalSpoke from "./japanese-grand-prix/ArrivalSpoke";
import JGMapSpoke from "./japanese-grand-prix/MapSpoke";
import JGLuxurySpoke from "./japanese-grand-prix/LuxurySpoke";

import CGCostSpoke from "./chinese-grand-prix/CostSpoke";
import CGTicketsSpoke from "./chinese-grand-prix/TicketsSpoke";
import CGHotelsSpoke from "./chinese-grand-prix/HotelsSpoke";
import CGGettingThereSpoke from "./chinese-grand-prix/GettingThereSpoke";
import CGWeatherSpoke from "./chinese-grand-prix/WeatherSpoke";
import CGFirstTimerGuideSpoke from "./chinese-grand-prix/FirstTimerGuideSpoke";
import CGWhereToEatSpoke from "./chinese-grand-prix/WhereToEatSpoke";
import CGDayTripsSpoke from "./chinese-grand-prix/DayTripsSpoke";
import CGItinerarySpoke from "./chinese-grand-prix/ItinerarySpoke";
import CGArrivalSpoke from "./chinese-grand-prix/ArrivalSpoke";
import CGMapSpoke from "./chinese-grand-prix/MapSpoke";
import CGLuxurySpoke from "./chinese-grand-prix/LuxurySpoke";

import BGTCostSpoke from "./border-gavaskar-trophy-2027/CostSpoke";
import BGTTicketsSpoke from "./border-gavaskar-trophy-2027/TicketsSpoke";
import BGTHotelsSpoke from "./border-gavaskar-trophy-2027/HotelsSpoke";
import BGTGettingThereSpoke from "./border-gavaskar-trophy-2027/GettingThereSpoke";
import BGTWeatherSpoke from "./border-gavaskar-trophy-2027/WeatherSpoke";
import BGTFirstTimerGuideSpoke from "./border-gavaskar-trophy-2027/FirstTimerGuideSpoke";
import BGTWhereToEatSpoke from "./border-gavaskar-trophy-2027/WhereToEatSpoke";
import BGTDayTripsSpoke from "./border-gavaskar-trophy-2027/DayTripsSpoke";
import BGTItinerarySpoke from "./border-gavaskar-trophy-2027/ItinerarySpoke";
import BGTArrivalSpoke from "./border-gavaskar-trophy-2027/ArrivalSpoke";
import BGTMapSpoke from "./border-gavaskar-trophy-2027/MapSpoke";
import BGTLuxurySpoke from "./border-gavaskar-trophy-2027/LuxurySpoke";

import SAGCostSpoke from "./saudi-arabian-grand-prix/CostSpoke";
import SAGTicketsSpoke from "./saudi-arabian-grand-prix/TicketsSpoke";
import SAGHotelsSpoke from "./saudi-arabian-grand-prix/HotelsSpoke";
import SAGGettingThereSpoke from "./saudi-arabian-grand-prix/GettingThereSpoke";
import SAGWeatherSpoke from "./saudi-arabian-grand-prix/WeatherSpoke";
import SAGFirstTimerGuideSpoke from "./saudi-arabian-grand-prix/FirstTimerGuideSpoke";
import SAGWhereToEatSpoke from "./saudi-arabian-grand-prix/WhereToEatSpoke";
import SAGDayTripsSpoke from "./saudi-arabian-grand-prix/DayTripsSpoke";
import SAGItinerarySpoke from "./saudi-arabian-grand-prix/ItinerarySpoke";
import SAGArrivalSpoke from "./saudi-arabian-grand-prix/ArrivalSpoke";
import SAGMapSpoke from "./saudi-arabian-grand-prix/MapSpoke";
import SAGLuxurySpoke from "./saudi-arabian-grand-prix/LuxurySpoke";

import USOCostSpoke from "./us-open-2026/CostSpoke";
import USOTicketsSpoke from "./us-open-2026/TicketsSpoke";
import USOHotelsSpoke from "./us-open-2026/HotelsSpoke";
import USOGettingThereSpoke from "./us-open-2026/GettingThereSpoke";
import USOWeatherSpoke from "./us-open-2026/WeatherSpoke";
import USOFirstTimerGuideSpoke from "./us-open-2026/FirstTimerGuideSpoke";
import USOWhereToEatSpoke from "./us-open-2026/WhereToEatSpoke";
import USODayTripsSpoke from "./us-open-2026/DayTripsSpoke";
import USOItinerarySpoke from "./us-open-2026/ItinerarySpoke";
import USOArrivalSpoke from "./us-open-2026/ArrivalSpoke";
import USOMapSpoke from "./us-open-2026/MapSpoke";
import USOLuxurySpoke from "./us-open-2026/LuxurySpoke";

type SpokeComponent = ComponentType<{ eventSlug: string }>;

// Registry mapping eventSlug -> spokeId -> component. A new hub_and_spoke
// event adds one new inner object here (plus its own spokes/<event-slug>/
// folder and a SPOKES_BY_EVENT entry in _lib/spokeConfig.ts) — nothing
// else in the routing layer changes.
export const SPOKE_COMPONENTS: Record<string, Record<string, SpokeComponent>> = {
  "hungarian-grand-prix": {
    cost: HUNCostSpoke,
    tickets: HUNTicketsSpoke,
    hotels: HUNHotelsSpoke,
    "getting-there": HUNGettingThereSpoke,
    weather: HUNWeatherSpoke,
    "first-timer-guide": HUNFirstTimerGuideSpoke,
    "where-to-eat": HUNWhereToEatSpoke,
    "day-trips": HUNDayTripsSpoke,
    itinerary: HUNItinerarySpoke,
    arrival: HUNArrivalSpoke,
    map: HUNMapSpoke,
    luxury: HUNLuxurySpoke,
  },
  "belgian-grand-prix": {
    cost: BGPCostSpoke,
    tickets: BGPTicketsSpoke,
    hotels: BGPHotelsSpoke,
    "getting-there": BGPGettingThereSpoke,
    weather: BGPWeatherSpoke,
    "first-timer-guide": BGPFirstTimerGuideSpoke,
    "where-to-eat": BGPWhereToEatSpoke,
    "day-trips": BGPDayTripsSpoke,
    itinerary: BGPItinerarySpoke,
    arrival: BGPArrivalSpoke,
    map: BGPMapSpoke,
    luxury: BGPLuxurySpoke,
  },
  "bahrain-grand-prix": {
    cost: CostSpoke,
    tickets: TicketsSpoke,
    hotels: HotelsSpoke,
    "getting-there": GettingThereSpoke,
    weather: WeatherSpoke,
    "first-timer-guide": FirstTimerGuideSpoke,
    "where-to-eat": WhereToEatSpoke,
    "day-trips": DayTripsSpoke,
    itinerary: ItinerarySpoke,
    arrival: ArrivalSpoke,
    map: MapSpoke,
    luxury: LuxurySpoke,
  },
  "singapore-grand-prix": {
    cost: SGCostSpoke,
    tickets: SGTicketsSpoke,
    hotels: SGHotelsSpoke,
    "getting-there": SGGettingThereSpoke,
    weather: SGWeatherSpoke,
    "first-timer-guide": SGFirstTimerGuideSpoke,
    "where-to-eat": SGWhereToEatSpoke,
    "day-trips": SGDayTripsSpoke,
    itinerary: SGItinerarySpoke,
    arrival: SGArrivalSpoke,
    map: SGMapSpoke,
    luxury: SGLuxurySpoke,
  },
  "atp-finals": {
    cost: ATPCostSpoke,
    tickets: ATPTicketsSpoke,
    hotels: ATPHotelsSpoke,
    "getting-there": ATPGettingThereSpoke,
    weather: ATPWeatherSpoke,
    "first-timer-guide": ATPFirstTimerGuideSpoke,
    "where-to-eat": ATPWhereToEatSpoke,
    "day-trips": ATPDayTripsSpoke,
    itinerary: ATPItinerarySpoke,
    arrival: ATPArrivalSpoke,
    map: ATPMapSpoke,
    luxury: ATPLuxurySpoke,
  },
  "shanghai-masters": {
    cost: SHCostSpoke,
    tickets: SHTicketsSpoke,
    hotels: SHHotelsSpoke,
    "getting-there": SHGettingThereSpoke,
    weather: SHWeatherSpoke,
    "first-timer-guide": SHFirstTimerGuideSpoke,
    "where-to-eat": SHWhereToEatSpoke,
    "day-trips": SHDayTripsSpoke,
    itinerary: SHItinerarySpoke,
    arrival: SHArrivalSpoke,
    map: SHMapSpoke,
    luxury: SHLuxurySpoke,
  },
  wimbledon: {
    cost: WimCostSpoke,
    tickets: WimTicketsSpoke,
    hotels: WimHotelsSpoke,
    "getting-there": WimGettingThereSpoke,
    weather: WimWeatherSpoke,
    "first-timer-guide": WimFirstTimerGuideSpoke,
    "where-to-eat": WimWhereToEatSpoke,
    "day-trips": WimDayTripsSpoke,
    itinerary: WimItinerarySpoke,
    arrival: WimArrivalSpoke,
    map: WimMapSpoke,
    luxury: WimLuxurySpoke,
  },
  "new-zealand-in-australia-cricket-2026-27": {
    cost: NZACostSpoke,
    tickets: NZATicketsSpoke,
    hotels: NZAHotelsSpoke,
    "getting-there": NZAGettingThereSpoke,
    weather: NZAWeatherSpoke,
    "first-timer-guide": NZAFirstTimerGuideSpoke,
    "where-to-eat": NZAWhereToEatSpoke,
    "day-trips": NZADayTripsSpoke,
    itinerary: NZAItinerarySpoke,
    arrival: NZAArrivalSpoke,
    map: NZAMapSpoke,
    luxury: NZALuxurySpoke,
  },
  "australian-open": {
    cost: AOCostSpoke,
    tickets: AOTicketsSpoke,
    hotels: AOHotelsSpoke,
    "getting-there": AOGettingThereSpoke,
    weather: AOWeatherSpoke,
    "first-timer-guide": AOFirstTimerGuideSpoke,
    "where-to-eat": AOWhereToEatSpoke,
    "day-trips": AODayTripsSpoke,
    itinerary: AOItinerarySpoke,
    arrival: AOArrivalSpoke,
    map: AOMapSpoke,
    luxury: AOLuxurySpoke,
  },
  "las-vegas-grand-prix": {
    cost: LVCostSpoke,
    tickets: LVTicketsSpoke,
    hotels: LVHotelsSpoke,
    "getting-there": LVGettingThereSpoke,
    weather: LVWeatherSpoke,
    "first-timer-guide": LVFirstTimerGuideSpoke,
    "where-to-eat": LVWhereToEatSpoke,
    "day-trips": LVDayTripsSpoke,
    itinerary: LVItinerarySpoke,
    arrival: LVArrivalSpoke,
    map: LVMapSpoke,
    luxury: LVLuxurySpoke,
  },
  "abu-dhabi-grand-prix": {
    cost: ADCostSpoke,
    tickets: ADTicketsSpoke,
    hotels: ADHotelsSpoke,
    "getting-there": ADGettingThereSpoke,
    weather: ADWeatherSpoke,
    "first-timer-guide": ADFirstTimerGuideSpoke,
    "where-to-eat": ADWhereToEatSpoke,
    "day-trips": ADDayTripsSpoke,
    itinerary: ADItinerarySpoke,
    arrival: ADArrivalSpoke,
    map: ADMapSpoke,
    luxury: ADLuxurySpoke,
  },
  "french-open": {
    cost: FOCostSpoke,
    tickets: FOTicketsSpoke,
    hotels: FOHotelsSpoke,
    "getting-there": FOGettingThereSpoke,
    weather: FOWeatherSpoke,
    "first-timer-guide": FOFirstTimerGuideSpoke,
    "where-to-eat": FOWhereToEatSpoke,
    "day-trips": FODayTripsSpoke,
    itinerary: FOItinerarySpoke,
    arrival: FOArrivalSpoke,
    map: FOMapSpoke,
    luxury: FOLuxurySpoke,
  },
  "united-states-grand-prix": {
    cost: USCostSpoke,
    tickets: USTicketsSpoke,
    hotels: USHotelsSpoke,
    "getting-there": USGettingThereSpoke,
    weather: USWeatherSpoke,
    "first-timer-guide": USFirstTimerGuideSpoke,
    "where-to-eat": USWhereToEatSpoke,
    "day-trips": USDayTripsSpoke,
    itinerary: USItinerarySpoke,
    arrival: USArrivalSpoke,
    map: USMapSpoke,
    luxury: USLuxurySpoke,
  },
  "mexico-city-grand-prix": {
    cost: MCCostSpoke,
    tickets: MCTicketsSpoke,
    hotels: MCHotelsSpoke,
    "getting-there": MCGettingThereSpoke,
    weather: MCWeatherSpoke,
    "first-timer-guide": MCFirstTimerGuideSpoke,
    "where-to-eat": MCWhereToEatSpoke,
    "day-trips": MCDayTripsSpoke,
    itinerary: MCItinerarySpoke,
    arrival: MCArrivalSpoke,
    map: MCMapSpoke,
    luxury: MCLuxurySpoke,
  },
  "brazilian-grand-prix": {
    cost: BGCostSpoke,
    tickets: BGTicketsSpoke,
    hotels: BGHotelsSpoke,
    "getting-there": BGGettingThereSpoke,
    weather: BGWeatherSpoke,
    "first-timer-guide": BGFirstTimerGuideSpoke,
    "where-to-eat": BGWhereToEatSpoke,
    "day-trips": BGDayTripsSpoke,
    itinerary: BGItinerarySpoke,
    arrival: BGArrivalSpoke,
    map: BGMapSpoke,
    luxury: BGLuxurySpoke,
  },
  "qatar-grand-prix": {
    cost: QGCostSpoke,
    tickets: QGTicketsSpoke,
    hotels: QGHotelsSpoke,
    "getting-there": QGGettingThereSpoke,
    weather: QGWeatherSpoke,
    "first-timer-guide": QGFirstTimerGuideSpoke,
    "where-to-eat": QGWhereToEatSpoke,
    "day-trips": QGDayTripsSpoke,
    itinerary: QGItinerarySpoke,
    arrival: QGArrivalSpoke,
    map: QGMapSpoke,
    luxury: QGLuxurySpoke,
  },
  "miami-grand-prix": {
    cost: MGCostSpoke,
    tickets: MGTicketsSpoke,
    hotels: MGHotelsSpoke,
    "getting-there": MGGettingThereSpoke,
    weather: MGWeatherSpoke,
    "first-timer-guide": MGFirstTimerGuideSpoke,
    "where-to-eat": MGWhereToEatSpoke,
    "day-trips": MGDayTripsSpoke,
    itinerary: MGItinerarySpoke,
    arrival: MGArrivalSpoke,
    map: MGMapSpoke,
    luxury: MGLuxurySpoke,
  },
  "italian-grand-prix": {
    cost: IGCostSpoke,
    tickets: IGTicketsSpoke,
    hotels: IGHotelsSpoke,
    "getting-there": IGGettingThereSpoke,
    weather: IGWeatherSpoke,
    "first-timer-guide": IGFirstTimerGuideSpoke,
    "where-to-eat": IGWhereToEatSpoke,
    "day-trips": IGDayTripsSpoke,
    itinerary: IGItinerarySpoke,
    arrival: IGArrivalSpoke,
    map: IGMapSpoke,
    luxury: IGLuxurySpoke,
  },
  "australian-grand-prix": {
    cost: AGCostSpoke,
    tickets: AGTicketsSpoke,
    hotels: AGHotelsSpoke,
    "getting-there": AGGettingThereSpoke,
    weather: AGWeatherSpoke,
    "first-timer-guide": AGFirstTimerGuideSpoke,
    "where-to-eat": AGWhereToEatSpoke,
    "day-trips": AGDayTripsSpoke,
    itinerary: AGItinerarySpoke,
    arrival: AGArrivalSpoke,
    map: AGMapSpoke,
    luxury: AGLuxurySpoke,
  },
  "japanese-grand-prix": {
    cost: JGCostSpoke,
    tickets: JGTicketsSpoke,
    hotels: JGHotelsSpoke,
    "getting-there": JGGettingThereSpoke,
    weather: JGWeatherSpoke,
    "first-timer-guide": JGFirstTimerGuideSpoke,
    "where-to-eat": JGWhereToEatSpoke,
    "day-trips": JGDayTripsSpoke,
    itinerary: JGItinerarySpoke,
    arrival: JGArrivalSpoke,
    map: JGMapSpoke,
    luxury: JGLuxurySpoke,
  },
  "chinese-grand-prix": {
    cost: CGCostSpoke,
    tickets: CGTicketsSpoke,
    hotels: CGHotelsSpoke,
    "getting-there": CGGettingThereSpoke,
    weather: CGWeatherSpoke,
    "first-timer-guide": CGFirstTimerGuideSpoke,
    "where-to-eat": CGWhereToEatSpoke,
    "day-trips": CGDayTripsSpoke,
    itinerary: CGItinerarySpoke,
    arrival: CGArrivalSpoke,
    map: CGMapSpoke,
    luxury: CGLuxurySpoke,
  },
  "border-gavaskar-trophy-2027": {
    cost: BGTCostSpoke,
    tickets: BGTTicketsSpoke,
    hotels: BGTHotelsSpoke,
    "getting-there": BGTGettingThereSpoke,
    weather: BGTWeatherSpoke,
    "first-timer-guide": BGTFirstTimerGuideSpoke,
    "where-to-eat": BGTWhereToEatSpoke,
    "day-trips": BGTDayTripsSpoke,
    itinerary: BGTItinerarySpoke,
    arrival: BGTArrivalSpoke,
    map: BGTMapSpoke,
    luxury: BGTLuxurySpoke,
  },
  "saudi-arabian-grand-prix": {
    cost: SAGCostSpoke,
    tickets: SAGTicketsSpoke,
    hotels: SAGHotelsSpoke,
    "getting-there": SAGGettingThereSpoke,
    weather: SAGWeatherSpoke,
    "first-timer-guide": SAGFirstTimerGuideSpoke,
    "where-to-eat": SAGWhereToEatSpoke,
    "day-trips": SAGDayTripsSpoke,
    itinerary: SAGItinerarySpoke,
    arrival: SAGArrivalSpoke,
    map: SAGMapSpoke,
    luxury: SAGLuxurySpoke,
  },
  "us-open-2026": {
    cost: USOCostSpoke,
    tickets: USOTicketsSpoke,
    hotels: USOHotelsSpoke,
    "getting-there": USOGettingThereSpoke,
    weather: USOWeatherSpoke,
    "first-timer-guide": USOFirstTimerGuideSpoke,
    "where-to-eat": USOWhereToEatSpoke,
    "day-trips": USODayTripsSpoke,
    itinerary: USOItinerarySpoke,
    arrival: USOArrivalSpoke,
    map: USOMapSpoke,
    luxury: USOLuxurySpoke,
  },
  // Mirror of "us-open-2026" above, under the evergreen "us-open" slug — DB
  // rename not done yet (Deploy A/B hard gate, migrate-from-classic-to-
  // hub-spoke skill §1).
  "us-open": {
    cost: USOCostSpoke,
    tickets: USOTicketsSpoke,
    hotels: USOHotelsSpoke,
    "getting-there": USOGettingThereSpoke,
    weather: USOWeatherSpoke,
    "first-timer-guide": USOFirstTimerGuideSpoke,
    "where-to-eat": USOWhereToEatSpoke,
    "day-trips": USODayTripsSpoke,
    itinerary: USOItinerarySpoke,
    arrival: USOArrivalSpoke,
    map: USOMapSpoke,
    luxury: USOLuxurySpoke,
  },
};

export const SPOKE_METADATA: Record<string, Record<string, string>> = {
  "hungarian-grand-prix": {
    cost: "How Much Does the Hungarian Grand Prix Cost? — Hungaroring Budget Guide",
    tickets: "Hungaroring Ticket Guide — General Admission to Hospitality",
    hotels: "Where to Stay for the Hungarian Grand Prix — Budapest or Gödöllő",
    "getting-there": "Getting to the Hungaroring — Hungarian Grand Prix Transit Guide",
    weather: "Budapest Weather in July — What to Pack for the Hungarian Grand Prix",
    "first-timer-guide": "First-Timer's Guide — the Hungarian Grand Prix at the Hungaroring",
    "where-to-eat": "Where to Eat at the Hungarian Grand Prix — Budapest Weekend",
    "day-trips": "Best Day Trips — Hungarian Grand Prix Weekend, Including Budapest",
    itinerary: "Sample Hungarian Grand Prix Weekend Itinerary",
    arrival: "The Hungaroring — Arrival & Gate Guide",
    map: "Hungaroring Circuit Map — History, Facilities, and the Piquet Corner",
    luxury: "Luxury Guide for the Hungarian Grand Prix — Paddock Club and More",
  },
  "belgian-grand-prix": {
    cost: "How Much Does the Belgian Grand Prix Cost? — Spa Budget Guide",
    tickets: "Spa-Francorchamps Ticket Guide — Bronze to Gold Grandstand",
    hotels: "Where to Stay for the Belgian Grand Prix — Spa or Stavelot",
    "getting-there": "Getting to Spa-Francorchamps — Belgian Grand Prix Transit Guide",
    weather: "Ardennes Weather in July — What to Pack for the Belgian Grand Prix",
    "first-timer-guide": "First-Timer's Guide — the Belgian Grand Prix at Spa-Francorchamps",
    "where-to-eat": "Where to Eat at the Belgian Grand Prix — Spa Weekend",
    "day-trips": "Best Day Trips — Belgian Grand Prix Weekend, Including the Ardennes",
    itinerary: "Sample Belgian Grand Prix Weekend Itinerary",
    arrival: "Spa-Francorchamps — Arrival & Queue Guide",
    map: "Spa-Francorchamps Circuit Map — Corners, History, and Facilities",
    luxury: "Luxury Guide for the Belgian Grand Prix — Paddock Club and More",
  },
  "bahrain-grand-prix": {
    cost: "How Much Does the Bahrain Grand Prix Cost? — Budget Guide",
    tickets: "Which Bahrain Grandstand Ticket Is the Best Buy?",
    hotels: "Where to Stay for the Bahrain Grand Prix — Sakhir vs Manama",
    "getting-there": "How to Get to Bahrain International Circuit from Manama",
    weather: "Sakhir Weather in March — What to Pack for the Bahrain GP",
    "first-timer-guide": "First-Timer's Guide — Bahrain Grand Prix at Sakhir",
    "where-to-eat": "Where to Eat in Manama — Bahrain Grand Prix Weekend",
    "day-trips": "Best Day Trips Around Sakhir and Manama — Bahrain GP Weekend",
    itinerary: "What a Bahrain Grand Prix Sprint Weekend Actually Looks Like",
    arrival: "Bahrain Grand Prix — Sakhir Arrival & Queue Guide",
    map: "Bahrain International Circuit Map — Where Are the Grandstands?",
    luxury: "F1 Paddock Club & Champions Club at Sakhir — Luxury Guide",
  },
  "singapore-grand-prix": {
    cost: "How Much Does the Singapore Grand Prix Cost? — Budget Guide",
    tickets: "Grandstand vs Walkabout — Singapore GP Ticket Guide",
    hotels: "Where to Stay for the Singapore Grand Prix — Marina Bay vs Chinatown",
    "getting-there": "Getting Around Singapore for the Grand Prix",
    weather: "Singapore GP Weather — What to Pack for F1's Heat Hazard Race",
    "first-timer-guide": "First-Timer's Guide — Singapore Grand Prix",
    "where-to-eat": "Where to Eat — Singapore Grand Prix Weekend",
    "day-trips": "Best Day Trips — Singapore Grand Prix Weekend",
    itinerary: "Sample 4-Day Singapore Grand Prix Itinerary",
    arrival: "Singapore Grand Prix — Arrival & Gate Guide",
    map: "Marina Bay Street Circuit Map — Zones and Facilities",
    luxury: "Luxury Guide for Singapore GP — including F1 Paddock Club",
  },
  "atp-finals": {
    cost: "How Much Does the Nitto ATP Finals Cost? — Turin Budget Guide",
    tickets: "Nitto ATP Finals Ticket Guide — Tribuna, Platea, and Hospitality Tiers",
    hotels: "Where to Stay for the Nitto ATP Finals — Central Turin Guide",
    "getting-there": "Getting to Inalpi Arena — Nitto ATP Finals Transit Guide",
    weather: "Turin Weather in November — What to Pack for the ATP Finals",
    "first-timer-guide": "First-Timer's Guide — Nitto ATP Finals in Turin",
    "where-to-eat": "Where to Eat in Turin — Nitto ATP Finals Week",
    "day-trips": "Best Day Trips from Turin — Nitto ATP Finals Week",
    itinerary: "Sample 4-Day Nitto ATP Finals Itinerary — Hour by Hour",
    arrival: "Inalpi Arena Arrival & Queue Guide — Nitto ATP Finals",
    map: "Inalpi Arena & Fan Village Map — Nitto ATP Finals",
    luxury: "Luxury Guide for the Nitto ATP Finals — Hospitality, Transit, and More",
  },
  "shanghai-masters": {
    cost: "How Much Does the Shanghai Masters Cost? — Budget Guide",
    tickets: "Shanghai Masters Ticket Guide — Grounds Pass vs Center Court",
    hotels: "Where to Stay for the Shanghai Masters — Xujiahui vs Minhang",
    "getting-there": "Getting to Qizhong — Shanghai Masters Transit Guide",
    weather: "Shanghai Weather in October — What to Pack for the Masters",
    "first-timer-guide": "First-Timer's Guide — Shanghai Masters and China Travel Basics",
    "where-to-eat": "Where to Eat in Shanghai — Shanghai Masters Week",
    "day-trips": "Best Day Trips from Shanghai — Shanghai Masters Week",
    itinerary: "Sample Shanghai Masters Itinerary — Hour by Hour",
    arrival: "Shanghai Masters — Pudong vs Hongqiao Arrival Guide",
    map: "Qizhong Arena Map — Courts and Facilities",
    luxury: "Luxury Guide for the Shanghai Masters — Peninsula, Bulgari, and More",
  },
  wimbledon: {
    cost: "How Much Does a Wimbledon Trip Cost? — Budget Guide",
    tickets: "Wimbledon Ticket Guide — Ballot, Queue, and Resale",
    hotels: "Where to Stay for Wimbledon — SW19 Village vs Central London",
    "getting-there": "Getting to the All England Club — Wimbledon Transit Guide",
    weather: "Wimbledon Weather — What to Pack for the Fortnight",
    "first-timer-guide": "First-Timer's Guide — Wimbledon and the Queue",
    "where-to-eat": "Where to Eat at Wimbledon — Strawberries, Pimm's, and the Village",
    "day-trips": "Rest Day Ideas — A Day in London During Wimbledon",
    itinerary: "How the Wimbledon Fortnight Unfolds — Day by Day",
    arrival: "The Wimbledon Queue — Arrival and Timing Guide",
    map: "All England Club Map — Courts and Facilities",
    luxury: "Luxury Guide for Wimbledon — The Lawn, Cannizaro House, and More",
  },
  "new-zealand-in-australia-cricket-2026-27": {
    cost: "How Much Does the NZ-Australia Test Series Cost? — Budget Guide",
    tickets: "NZ-Australia Ticket Guide — General Admission vs Reserve",
    hotels: "Where to Stay — Perth, Adelaide, Melbourne, and Sydney Guide",
    "getting-there": "Getting Between Four Cities — NZ-Australia Series Transit Guide",
    weather: "Australian Summer Weather — What to Pack for a 4-Test Tour",
    "first-timer-guide": "First-Timer's Guide — The NZ-Australia Test Series",
    "where-to-eat": "Where to Eat — Melbourne Coffee and Four-City Dining Guide",
    "day-trips": "Best Day Trips — Perth, Adelaide, Melbourne, and Sydney",
    itinerary: "Sample NZ-Australia Series Itinerary",
    arrival: "Four Grounds Arrival Guide — NZ-Australia Test Series",
    map: "Four Test Venues — Perth, Adelaide, MCG, and SCG Map Guide",
    luxury: "Luxury Guide for the NZ-Australia Series — Hospitality Across 3 Cities",
  },
  "australian-open": {
    cost: "How Much Does the Australian Open Cost? — Budget Guide",
    tickets: "Australian Open Ticket Guide — Ground Pass, Reserved Seats, and Finals",
    hotels: "Where to Stay for the Australian Open — East Melbourne vs the CBD",
    "getting-there": "Getting to Melbourne Park — Australian Open Transit Guide",
    weather: "Melbourne Weather in January — What to Pack for the Australian Open",
    "first-timer-guide": "First-Timer's Guide — the Australian Open and the Happy Slam",
    "where-to-eat": "Where to Eat at the Australian Open — Grand Slam Oval and Melbourne's Cafés",
    "day-trips": "Best Day Trips During the Australian Open — Great Ocean Road, Yarra Valley, and More",
    itinerary: "Sample Australian Open Itinerary — Hour by Hour",
    arrival: "Melbourne Park Arrival Guide — Australian Open",
    map: "Melbourne Park Map — Courts and Facilities",
    luxury: "Luxury Guide for the Australian Open — AO Reserve and More",
  },
  "las-vegas-grand-prix": {
    cost: "How Much Does the Las Vegas Grand Prix Cost? — Budget Guide",
    tickets: "Las Vegas GP Ticket Guide — Grandstands, GA, and Paddock Club",
    hotels: "Where to Stay for the Las Vegas Grand Prix — Trackside vs Off-Strip",
    "getting-there": "Getting Around Las Vegas GP Race Weekend — Closures and Monorail",
    weather: "Las Vegas Weather in November — What to Pack for the Grand Prix",
    "first-timer-guide": "First-Timer's Guide — Las Vegas Grand Prix",
    "where-to-eat": "Where to Eat — Las Vegas Grand Prix Weekend",
    "day-trips": "Best Day Trips — Las Vegas Grand Prix Weekend",
    itinerary: "Sample Las Vegas Grand Prix Weekend Itinerary",
    arrival: "Las Vegas Strip Circuit — Arrival Guide",
    map: "Las Vegas Strip Circuit Map — Zones and Facilities",
    luxury: "Luxury Guide for the Las Vegas Grand Prix — Paddock Club and More",
  },
  "abu-dhabi-grand-prix": {
    cost: "How Much Does the Abu Dhabi Grand Prix Cost? — Season Finale Budget Guide",
    tickets: "Abu Dhabi GP Ticket Guide — GA to Paddock Club",
    hotels: "Where to Stay for the Abu Dhabi Grand Prix — Yas Island, Corniche, or Dubai",
    "getting-there": "AUH or DXB — Getting to the Abu Dhabi Grand Prix",
    weather: "Abu Dhabi Weather in December — What to Pack for the Twilight Race",
    "first-timer-guide": "First-Timer's Guide — the Abu Dhabi Grand Prix Season Finale",
    "where-to-eat": "Where to Eat — Abu Dhabi Grand Prix Weekend",
    "day-trips": "Best Day Trips — Abu Dhabi City or Dubai",
    itinerary: "Sample Abu Dhabi Grand Prix Season Finale Itinerary",
    arrival: "Yas Marina Circuit — Arrival & Shuttle Guide",
    map: "Yas Marina Circuit Map — Facilities and Accessibility",
    luxury: "Luxury Guide for the Abu Dhabi Grand Prix — Paddock Club, Skybridge, and More",
  },
  "french-open": {
    cost: "How Much Does a French Open Trip to Paris Cost? — Budget Guide",
    tickets: "Roland-Garros Ticket Guide — Grounds Pass to Show Courts",
    hotels: "Where to Stay for the French Open — 16th Arrondissement or Boulogne-Billancourt",
    "getting-there": "Getting to Stade Roland-Garros — Métro, Taxi, and Driving",
    weather: "Roland-Garros Weather in May-June — What to Pack",
    "first-timer-guide": "First-Timer's Guide — Roland-Garros and Paris",
    "where-to-eat": "Where to Eat — French Open Weekend and On the Grounds",
    "day-trips": "Best Day Trips — Versailles, Auteuil, or Montmartre",
    itinerary: "Sample French Open Trip Itinerary",
    arrival: "Roland-Garros — Arrival & Practice Court Guide",
    map: "Stade Roland-Garros Map — Courts and Facilities",
    luxury: "Luxury Guide for the French Open — Official Hospitality and More",
  },
  "united-states-grand-prix": {
    cost: "How Much Does the United States Grand Prix Cost? — Austin Budget Guide",
    tickets: "US Grand Prix Ticket Guide — COTA Grandstands and General Admission",
    hotels: "Where to Stay for the United States Grand Prix — Downtown vs South Congress",
    "getting-there": "Getting to Circuit of the Americas — US Grand Prix Transit Guide",
    weather: "Austin Weather in October — What to Pack for the US Grand Prix",
    "first-timer-guide": "First-Timer's Guide — the United States Grand Prix in Austin",
    "where-to-eat": "Where to Eat in Austin — US Grand Prix Weekend",
    "day-trips": "Best Things to Do During US Grand Prix Weekend — Austin, Hill Country, and San Antonio",
    itinerary: "Sample United States Grand Prix Weekend Itinerary",
    arrival: "Circuit of the Americas — Arrival & Gate Guide",
    map: "Circuit of the Americas Map — Grandstands and Facilities",
    luxury: "Luxury Guide for the United States Grand Prix — Paddock Club, Champions Club, and More",
  },
  "mexico-city-grand-prix": {
    cost: "How Much Does the Mexico City Grand Prix Cost? — Budget Guide",
    tickets: "Mexico City GP Ticket Guide — General Admission to Paddock Club",
    hotels: "Where to Stay for the Mexico City Grand Prix — Roma Norte, Condesa, or Polanco",
    "getting-there": "Getting to the Autódromo Hermanos Rodríguez — Mexico City GP Transit Guide",
    weather: "Mexico City Weather in Late October — What to Pack for the Grand Prix",
    "first-timer-guide": "First-Timer's Guide — the Mexico City Grand Prix",
    "where-to-eat": "Where to Eat in Mexico City — Grand Prix Weekend",
    "day-trips": "Best Things to Do in Mexico City — Grand Prix Weekend, Including Teotihuacán",
    itinerary: "Sample Mexico City Grand Prix Weekend Itinerary",
    arrival: "Autódromo Hermanos Rodríguez — Arrival & Security Guide",
    map: "Autódromo Hermanos Rodríguez Map — Grandstands and Facilities",
    luxury: "Luxury Guide for the Mexico City Grand Prix — Paddock Club and More",
  },
  "brazilian-grand-prix": {
    cost: "How Much Does the São Paulo Grand Prix Cost? — São Paulo Budget Guide",
    tickets: "Interlagos Ticket Guide — No General Admission, Grandstand by Grandstand",
    hotels: "Where to Stay for the São Paulo Grand Prix — Jardins, Morumbi, or Self-Catered",
    "getting-there": "Getting to Interlagos — São Paulo Grand Prix Transit Guide",
    weather: "São Paulo Weather in November — What to Pack for the São Paulo Grand Prix",
    "first-timer-guide": "First-Timer's Guide — the São Paulo Grand Prix",
    "where-to-eat": "Where to Eat in São Paulo — São Paulo Grand Prix Weekend",
    "day-trips": "Best Day Trips and Sightseeing — São Paulo Grand Prix Weekend",
    itinerary: "Sample São Paulo Grand Prix Weekend Itinerary",
    arrival: "Interlagos — Arrival & Queue Guide",
    map: "Interlagos Circuit Map — Grandstands and Facilities",
    luxury: "Luxury Guide for the São Paulo Grand Prix — Paddock Club, Champions Club, and More",
  },
  "miami-grand-prix": {
    cost: "How Much Does the Miami Grand Prix Cost? — Budget Guide",
    tickets: "Miami Grand Prix Ticket Guide — Grandstand by Grandstand",
    hotels: "Where to Stay for the Miami Grand Prix — South Beach, Brickell, or Key Biscayne",
    "getting-there": "Getting to Hard Rock Stadium — Miami Grand Prix Transit Guide",
    weather: "Miami Weather in Late April/Early May — What to Pack for the Miami Grand Prix",
    "first-timer-guide": "First-Timer's Guide — the Miami Grand Prix and Race Week Basics",
    "where-to-eat": "Where to Eat in Miami — Miami Grand Prix Weekend",
    "day-trips": "Best Things to Do Near Miami — Miami Grand Prix Weekend",
    itinerary: "Sample Miami Grand Prix Weekend Itinerary",
    arrival: "Miami International Autodrome — Arrival & Campus Guide",
    map: "Miami Neighborhoods — Wynwood, South Beach, and Little Havana",
    luxury: "Luxury Guide for the Miami Grand Prix — Premium Hospitality and More",
  },
  "qatar-grand-prix": {
    cost: "How Much Does the Qatar Grand Prix Cost? — Budget Guide",
    tickets: "Qatar Grand Prix Ticket Guide — Grandstand by Grandstand",
    hotels: "Where to Stay for the Qatar Grand Prix — Lusail Marina, The Pearl, or West Bay",
    "getting-there": "Getting to Lusail Circuit — Qatar Grand Prix Transit Guide",
    weather: "Doha Weather in November — What to Pack for the Qatar Grand Prix",
    "first-timer-guide": "First-Timer's Guide — the Qatar Grand Prix and Doha Travel Basics",
    "where-to-eat": "Where to Eat in Doha — Qatar Grand Prix Weekend",
    "day-trips": "Best Things to Do in Doha — Qatar Grand Prix Weekend",
    itinerary: "Sample Qatar Grand Prix Weekend Itinerary",
    arrival: "Lusail Circuit — Arrival & Fan Zone Guide",
    map: "Lusail International Circuit Map — Facilities and Capacity",
    luxury: "Luxury Guide for the Qatar Grand Prix — Paddock Club, Champions Club, and More",
  },
  "italian-grand-prix": {
    cost: "How Much Does the Italian Grand Prix Cost? — Monza Budget Guide",
    tickets: "Monza Ticket Guide — General Admission to Grandstand 1",
    hotels: "Where to Stay for the Italian Grand Prix — Milan or Monza",
    "getting-there": "Getting to Monza — Italian Grand Prix Transit Guide",
    weather: "Milan Weather in Early September — What to Pack for the Italian Grand Prix",
    "first-timer-guide": "First-Timer's Guide — the Italian Grand Prix and the Tifosi",
    "where-to-eat": "Where to Eat in Milan and Monza — Italian Grand Prix Weekend",
    "day-trips": "Best Day Trips — Italian Grand Prix Weekend, Including Lake Como",
    itinerary: "Sample Italian Grand Prix Weekend Itinerary",
    arrival: "Monza — Arrival & Queue Guide",
    map: "Monza Circuit Map — History, Corners, and Facilities",
    luxury: "Luxury Guide for the Italian Grand Prix — Paddock Club, Champions Club, and More",
  },
  "australian-grand-prix": {
    cost: "How Much Does the Australian Grand Prix Cost? — Melbourne Budget Guide",
    tickets: "Albert Park Ticket Guide — Park Pass to Paddock Club",
    hotels: "Where to Stay for the Australian Grand Prix — South Melbourne, St Kilda Road, or the CBD",
    "getting-there": "Getting to Albert Park — Australian Grand Prix Transit Guide",
    weather: "Melbourne Weather in April — What to Pack for the Australian Grand Prix",
    "first-timer-guide": "First-Timer's Guide — the Australian Grand Prix at Albert Park",
    "where-to-eat": "Where to Eat — Australian Grand Prix Weekend",
    "day-trips": "Best Day Trips — Australian Grand Prix Weekend, Including the Great Ocean Road",
    itinerary: "Sample Australian Grand Prix Sprint Weekend Itinerary",
    arrival: "Albert Park — Arrival & Queue Guide",
    map: "Albert Park Circuit Map — History, Corners, and Facilities",
    luxury: "Luxury Guide for the Australian Grand Prix — Paddock Club, Champions Club, and More",
  },
  "japanese-grand-prix": {
    cost: "How Much Does the Japanese Grand Prix Cost? — Suzuka Budget Guide",
    tickets: "Suzuka Ticket Guide — General Admission to Grandstand V1/V2",
    hotels: "Where to Stay for the Japanese Grand Prix — Nagoya vs. the Suzuka Area",
    "getting-there": "Getting to Suzuka Circuit — Japanese Grand Prix Transit Guide",
    weather: "Suzuka Weather in April — What to Pack for the Japanese Grand Prix",
    "first-timer-guide": "First-Timer's Guide — the Japanese Grand Prix at Suzuka",
    "where-to-eat": "Where to Eat in Nagoya — Japanese Grand Prix Weekend",
    "day-trips": "Best Day Trips from Nagoya — Japanese Grand Prix Weekend",
    itinerary: "Sample Japanese Grand Prix Sprint Weekend Itinerary",
    arrival: "Suzuka Circuit — Arrival & Fan Zone Guide",
    map: "Suzuka Circuit Map — History, Corners, and Facilities",
    luxury: "Luxury Guide for the Japanese Grand Prix — Paddock Club, Champions Club, and More",
  },
  "chinese-grand-prix": {
    cost: "How Much Does the Chinese Grand Prix Cost? — Shanghai Budget Guide",
    tickets: "Shanghai Ticket Guide — General Admission to Grandstand A",
    hotels: "Where to Stay for the Chinese Grand Prix — Jiading vs. Downtown Shanghai",
    "getting-there": "Getting to Shanghai International Circuit — Transit Guide",
    weather: "Shanghai Weather in April — What to Pack for the Chinese Grand Prix",
    "first-timer-guide": "First-Timer's Guide — the Chinese Grand Prix and China Travel Basics",
    "where-to-eat": "Where to Eat — Chinese Grand Prix Weekend",
    "day-trips": "Best Day Trips from Shanghai — Chinese Grand Prix Weekend",
    itinerary: "Sample Chinese Grand Prix Weekend Itinerary",
    arrival: "Shanghai International Circuit — Arrival & Entry Guide",
    map: "Shanghai International Circuit Map — Karting, Museum, and Facilities",
    luxury: "Luxury Guide for the Chinese Grand Prix — Paddock Club and More",
  },
  "border-gavaskar-trophy-2027": {
    cost: "How Much Does the Border-Gavaskar Trophy Cost? — Nagpur, Chennai, Ahmedabad Budget Guide",
    tickets: "Border-Gavaskar Trophy Ticket Guide — Which Stand to Pick, City by City",
    hotels: "Where to Stay for the Border-Gavaskar Trophy — Nagpur, Chennai, and Ahmedabad",
    "getting-there": "Getting to VCA Jamtha, Chepauk, and Narendra Modi Stadium — Transit Guide",
    weather: "India in January-February — Weather & What to Pack for the Border-Gavaskar Trophy",
    "first-timer-guide": "First-Timer's Guide — the Border-Gavaskar Trophy and Travel Basics for India",
    "where-to-eat": "Where to Eat — Nagpur, Chennai, and Ahmedabad During the Border-Gavaskar Trophy",
    "day-trips": "Best Day Trips — Border-Gavaskar Trophy, Including Tadoba and the Statue of Unity",
    itinerary: "Sample Border-Gavaskar Trophy Itinerary — Three Tests Across India",
    arrival: "VCA Jamtha, Chepauk, and Narendra Modi Stadium — Arrival & Queue Guide",
    map: "Three Test Venues — VCA Jamtha, Chepauk, and Narendra Modi Stadium Map Guide",
    luxury: "Luxury Guide for the Border-Gavaskar Trophy — Hospitality Across 3 Cities",
  },
  "saudi-arabian-grand-prix": {
    cost: "How Much Does the Saudi Arabian Grand Prix Cost? — Jeddah Budget Guide",
    tickets: "Jeddah Corniche Circuit Ticket Guide — General Admission to Main Grandstand",
    hotels: "Where to Stay for the Saudi Arabian Grand Prix — Circuit-Side vs City Base",
    "getting-there": "Getting to Jeddah Corniche Circuit — Saudi Arabian GP Transit Guide",
    weather: "Jeddah Weather in March — What to Pack for the Saudi Arabian GP",
    "first-timer-guide": "First-Timer's Guide — the Saudi Arabian Grand Prix at Jeddah Corniche Circuit",
    "where-to-eat": "Where to Eat at the Saudi Arabian Grand Prix — Jeddah Weekend",
    "day-trips": "Best Day Trips — Saudi Arabian GP Weekend, Al-Balad to the Red Sea",
    itinerary: "Sample Saudi Arabian Grand Prix Weekend Itinerary",
    arrival: "Jeddah Corniche Circuit — Arrival & Gate Guide",
    map: "Jeddah Corniche Circuit Map — Facilities and the Fastest Street Circuit",
    luxury: "Luxury Guide for the Saudi Arabian Grand Prix — Paddock Club and More",
  },
  "us-open-2026": {
    cost: "How Much Does a US Open Trip to New York Cost? — Budget Guide",
    tickets: "US Open Ticket Guide — Grounds Admission to Arthur Ashe Hospitality",
    hotels: "Where to Stay for the US Open — Manhattan vs. Queens",
    "getting-there": "Getting to the USTA Billie Jean King National Tennis Center — Transit Guide",
    weather: "US Open Weather in Late August-September — What to Pack",
    "first-timer-guide": "First-Timer's Guide — the US Open and New York's Loudest Slam",
    "where-to-eat": "Where to Eat — US Open Weekend, On the Grounds and in Queens",
    "day-trips": "Best Day Trips During the US Open — Atlantic City, Hudson Valley, and Queens",
    itinerary: "Sample US Open Trip Itinerary",
    arrival: "US Open — Arrival & Practice Court Guide",
    map: "USTA Billie Jean King National Tennis Center Map — Stadiums and Facilities",
    luxury: "Luxury Guide for the US Open — Official Hospitality and the Honey Deuce",
  },
  // Mirror of "us-open-2026" above, under the evergreen "us-open" slug — DB
  // rename not done yet (Deploy A/B hard gate, migrate-from-classic-to-
  // hub-spoke skill §1).
  "us-open": {
    cost: "How Much Does a US Open Trip to New York Cost? — Budget Guide",
    tickets: "US Open Ticket Guide — Grounds Admission to Arthur Ashe Hospitality",
    hotels: "Where to Stay for the US Open — Manhattan vs. Queens",
    "getting-there": "Getting to the USTA Billie Jean King National Tennis Center — Transit Guide",
    weather: "US Open Weather in Late August-September — What to Pack",
    "first-timer-guide": "First-Timer's Guide — the US Open and New York's Loudest Slam",
    "where-to-eat": "Where to Eat — US Open Weekend, On the Grounds and in Queens",
    "day-trips": "Best Day Trips During the US Open — Atlantic City, Hudson Valley, and Queens",
    itinerary: "Sample US Open Trip Itinerary",
    arrival: "US Open — Arrival & Practice Court Guide",
    map: "USTA Billie Jean King National Tennis Center Map — Stadiums and Facilities",
    luxury: "Luxury Guide for the US Open — Official Hospitality and the Honey Deuce",
  },
};
