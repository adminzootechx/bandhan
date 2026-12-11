import type {
  Destination,
  PackageAddon,
  PackagePricing,
  TourPackage,
} from "@/data/mockData";
import { packageDestinationLabel, packageGroupSize } from "@/lib/packageCategory";
import { withTaxMark } from "@/lib/priceLabel";

export type BookingSource = "package" | "destination" | "custom";

export interface TravellerBreakdown {
  adults: number;
  childrenWithBed: number;
  childrenWithoutBed: number;
  infants: number;
}

export interface RoomConfiguration {
  singleRooms: number;
  doubleRooms: number;
  tripleRooms: number;
}

export interface SelectedAddon {
  id: string;
  title: string;
  quantity: number;
  unitPrice: number;
  pricing: PackageAddon["pricing"];
}

export interface QuoteLineItem {
  key: string;
  label: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

/** Whether the package is booked with return flights or land-only (joining / leaving). */
export type FlightOption = "with" | "without";

export const DEFAULT_FLIGHT_FROM = "Mumbai";

/** Flight departure cities a package date can carry in its booking link (`?from=pune`). */
const FLIGHT_FROM_CITIES: Record<string, string> = { mumbai: "Mumbai", pune: "Pune" };

export function parseFlightFrom(value?: string | null): string | undefined {
  return value ? FLIGHT_FROM_CITIES[value.trim().toLowerCase()] : undefined;
}

/** The per-person "with flights" price set in admin for a departure city (Mumbai by default); 0 when not set. */
export function withFlightsTotal(pricing: Partial<PackagePricing> | undefined, city?: string): number {
  const value = city?.toLowerCase() === "pune" ? pricing?.withFlightsPricePune : pricing?.withFlightsPrice;
  return Math.max(0, Number(value) || 0);
}

/**
 * Airfare per adult/child for a departure city: the admin's "with flights" price minus the land
 * price, or the older "flight cost" field (Mumbai only). 0 means airfare is quoted on request.
 */
export function airfareFor(pricing: Partial<PackagePricing> | undefined, landPrice: number, city?: string): number {
  const total = withFlightsTotal(pricing, city);
  if (total > 0) return landPrice > 0 && total > landPrice ? total - landPrice : 0;
  if (city && city.toLowerCase() !== DEFAULT_FLIGHT_FROM.toLowerCase()) return 0;
  return Math.max(0, Number(pricing?.flightPrice) || 0);
}

export function parseFlightOption(value?: string | null): FlightOption {
  return value === "with" ? "with" : "without";
}

export function flightOptionLabel(option: FlightOption | undefined, from?: string): string {
  if (option === "with") return `With flights (ex-${from?.trim() || DEFAULT_FLIGHT_FROM})`;
  return "Without flights (joining / leaving)";
}

/** " · with flights" / " · without flights" for trip summaries; empty for older bookings. */
export function flightSuffix(snapshot?: Pick<QuoteSnapshot, "flights"> | null): string {
  if (snapshot?.flights === "with") return " · with flights";
  if (snapshot?.flights === "without") return " · without flights";
  return "";
}

export interface QuoteSnapshot {
  currency: "INR";
  flights?: FlightOption;
  lineItems: QuoteLineItem[];
  subtotal: number;
  total: number;
  depositPercent: number;
  depositAmount: number;
  balanceAmount: number;
  validityDays: number;
  generatedAt: string;
  isIndicative: boolean;
}

export interface BookingPackageSnapshot {
  source: BookingSource;
  id?: string;
  title: string;
  destination: string;
  category?: string;
  duration?: string;
  tagline?: string;
  overview?: string;
  heroImage?: string;
  bestTime?: string;
  startingPoint?: string;
  groupSize?: string;
  themes?: string[];
  highlights?: string[];
  itinerary?: Array<{
    day: number;
    title: string;
    description: string;
    meals: string;
    stay?: string;
  }>;
  inclusions?: string[];
  exclusions?: string[];
  gallery?: Array<{ image: string; caption: string }>;
}

const DEFAULT_ADDONS: PackageAddon[] = [
  {
    id: "private-airport-transfer",
    title: "Private airport transfer",
    description: "Dedicated arrival and departure transfer for your travelling party.",
    price: 2500,
    pricing: "per-booking",
  },
  {
    id: "travel-insurance-support",
    title: "Travel insurance support",
    description: "Policy assistance and documentation support for each traveller.",
    price: 1500,
    pricing: "per-person",
  },
  {
    id: "premium-room-upgrade",
    title: "Premium room upgrade",
    description: "Upgrade from the standard room category, subject to hotel availability.",
    price: 4500,
    pricing: "per-person",
  },
];

export function parseMoney(value?: string | number | null): number {
  if (typeof value === "number") return Number.isFinite(value) ? Math.max(0, value) : 0;
  if (!value) return 0;
  const numeric = Number(String(value).replace(/[^0-9.]/g, ""));
  return Number.isFinite(numeric) ? Math.max(0, numeric) : 0;
}

export function formatMoney(value: number): string {
  return withTaxMark(Math.round(value));
}

/** The departure date picked for a booking, as listed on the package page. */
export interface BookingDateFare {
  fare?: number;
  departureType?: "mumbai" | "pune" | "joining-leaving";
}

/** The departure-date entry for a booking's travel date, if the package lists that date. */
export function bookingDateFare(
  dates: Array<{ startDate: string; fare?: number; departureType?: BookingDateFare["departureType"] }> | undefined,
  travelDate: string
): BookingDateFare | undefined {
  if (!travelDate || !dates?.length) return undefined;
  const match = dates.find((date) => date.startDate === travelDate);
  return match ? { fare: match.fare, departureType: match.departureType } : undefined;
}

/**
 * Per-person prices for a booking quote.
 *
 * The adult price is the package's starting price (without flights), so the estimate matches the
 * price shown on the package page. When the traveller books a listed departure date that has its
 * own fare, that fare is used instead: for a "with flights" date the fare already includes flights,
 * so it is split into the land price plus airfare.
 */
export function pricingForStartingPrice(
  startingPrice: string | number | undefined,
  configured?: Partial<PackagePricing>,
  /** Flights departure city picked for this booking (e.g. "Pune"); defaults to the package's own. */
  flightCity?: string,
  /** The listed departure date the traveller picked, if any. */
  date?: BookingDateFare
): PackagePricing {
  const landPrice = parseMoney(startingPrice) || configured?.adultPrice || 25000;
  const city = date?.departureType === "pune" ? "Pune" : date?.departureType === "mumbai" ? DEFAULT_FLIGHT_FROM : flightCity;
  const dateFare = Math.max(0, Number(date?.fare) || 0);
  const flightsDate = date?.departureType === "mumbai" || date?.departureType === "pune";

  let adultPrice = landPrice;
  let flightPrice = airfareFor(configured, landPrice, city);
  if (dateFare > 0 && flightsDate) {
    // The date's fare is the full price with flights: land price + the rest as airfare.
    adultPrice = dateFare > landPrice ? landPrice : dateFare;
    flightPrice = dateFare > landPrice ? dateFare - landPrice : 0;
  } else if (dateFare > 0) {
    adultPrice = dateFare;
    flightPrice = airfareFor(configured, dateFare, city);
  }

  return {
    adultPrice,
    childWithBedPrice: configured?.childWithBedPrice || Math.round(adultPrice * 0.75),
    childWithoutBedPrice: configured?.childWithoutBedPrice || Math.round(adultPrice * 0.5),
    infantPrice: configured?.infantPrice || Math.round(adultPrice * 0.1),
    singleRoomSupplement: configured?.singleRoomSupplement || Math.round(adultPrice * 0.25),
    depositPercent: configured?.depositPercent || 25,
    quoteValidityDays: configured?.quoteValidityDays || 7,
    addons: configured?.addons?.length ? configured.addons : DEFAULT_ADDONS,
    flightPrice,
    flightInfantPrice: Math.max(0, Number(configured?.flightInfantPrice) || 0),
    flightFrom: city || configured?.flightFrom?.trim() || DEFAULT_FLIGHT_FROM,
    withFlightsPrice: withFlightsTotal(configured),
    withFlightsPricePune: withFlightsTotal(configured, "Pune"),
  };
}

export function calculateQuote(input: {
  travellers: TravellerBreakdown;
  rooms: RoomConfiguration;
  pricing: PackagePricing;
  addons: SelectedAddon[];
  indicative?: boolean;
  flights?: FlightOption;
}): QuoteSnapshot {
  const { travellers, rooms, pricing, addons, flights } = input;
  const lines: QuoteLineItem[] = [];
  const addLine = (key: string, label: string, quantity: number, unitPrice: number) => {
    if (quantity <= 0 || unitPrice < 0) return;
    lines.push({ key, label, quantity, unitPrice, amount: quantity * unitPrice });
  };

  addLine("adults", "Adult package", travellers.adults, pricing.adultPrice);
  addLine(
    "children-with-bed",
    "Child package - with bed",
    travellers.childrenWithBed,
    pricing.childWithBedPrice
  );
  addLine(
    "children-without-bed",
    "Child package - without bed",
    travellers.childrenWithoutBed,
    pricing.childWithoutBedPrice
  );
  addLine("infants", "Infant package", travellers.infants, pricing.infantPrice);
  addLine(
    "single-room-supplement",
    "Single room supplement",
    rooms.singleRooms,
    pricing.singleRoomSupplement
  );
  if (flights === "with") {
    const from = pricing.flightFrom?.trim() || DEFAULT_FLIGHT_FROM;
    const flightPrice = pricing.flightPrice || 0;
    const infantFlightPrice = pricing.flightInfantPrice || 0;
    if (flightPrice > 0) {
      addLine(
        "flights",
        `Return flights ex-${from}`,
        travellers.adults + travellers.childrenWithBed + travellers.childrenWithoutBed,
        flightPrice
      );
    }
    if (infantFlightPrice > 0) {
      addLine("flights-infants", `Return flights ex-${from} - infant`, travellers.infants, infantFlightPrice);
    }
  }
  for (const addon of addons) {
    addLine(`addon-${addon.id}`, addon.title, addon.quantity, addon.unitPrice);
  }

  const subtotal = lines.reduce((sum, item) => sum + item.amount, 0);
  const total = subtotal;
  const depositPercent = Math.min(100, Math.max(0, pricing.depositPercent));
  const depositAmount = Math.round((total * depositPercent) / 100);

  return {
    currency: "INR",
    ...(flights ? { flights } : {}),
    lineItems: lines,
    subtotal,
    total,
    depositPercent,
    depositAmount,
    balanceAmount: Math.max(0, total - depositAmount),
    validityDays: pricing.quoteValidityDays,
    generatedAt: new Date().toISOString(),
    isIndicative: input.indicative ?? true,
  };
}

export function totalTravellers(travellers: TravellerBreakdown): number {
  return (
    travellers.adults +
    travellers.childrenWithBed +
    travellers.childrenWithoutBed +
    travellers.infants
  );
}

export function packageSnapshot(pkg: TourPackage): BookingPackageSnapshot {
  return {
    source: "package",
    id: pkg.id,
    title: pkg.title,
    destination: packageDestinationLabel(pkg),
    category: pkg.category,
    duration: pkg.duration,
    tagline: pkg.tagline,
    overview: pkg.overview,
    heroImage: pkg.heroImage || pkg.image,
    bestTime: pkg.bestTime,
    startingPoint: pkg.startingPoint,
    groupSize: packageGroupSize(pkg),
    themes: pkg.themes,
    highlights: pkg.highlights,
    itinerary: pkg.itinerary,
    inclusions: pkg.inclusions,
    exclusions: pkg.exclusions,
    gallery: pkg.gallery,
  };
}

export function destinationSnapshot(destination: Destination): BookingPackageSnapshot {
  return {
    source: "destination",
    id: destination.id,
    title: `${destination.name} Custom Holiday`,
    destination: destination.name,
    category: destination.country,
    duration: destination.duration || "Custom duration",
    tagline: destination.tagline || destination.description,
    overview: destination.overview || destination.description,
    heroImage: destination.image,
    bestTime: destination.bestTime,
    startingPoint: destination.startingPoint,
    groupSize: destination.groupSize,
    themes: destination.themes || [destination.tag || "", destination.region || ""].filter(Boolean),
    highlights: destination.highlights,
    itinerary: destination.itinerary,
    inclusions: destination.inclusions,
    exclusions: destination.exclusions,
    gallery: destination.gallery?.map((image, index) => ({
      image,
      caption: `${destination.name} - view ${index + 1}`,
    })),
  };
}
