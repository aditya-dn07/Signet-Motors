import type { Vehicle } from "./vehicles";
import { getModelStock, type StockExample } from "./stock-snapshot.ts";

export type RangeKey = "priceMin" | "priceMax" | "kmMin" | "kmMax" | "yearMin" | "yearMax";
export type ShowroomFilters = { search: string; model: string; brand: "All" | Vehicle["brand"]; body: "All" | Vehicle["type"]; hybridOnly: boolean; fuel: "All" | "Hybrid" | "Petrol"; sort: "featured" | "name" } & Record<RangeKey, string>;
export const defaultShowroomFilters: ShowroomFilters = { search: "", model: "", brand: "All", body: "All", hybridOnly: false, fuel: "All", sort: "featured", priceMin: "", priceMax: "", kmMin: "", kmMax: "", yearMin: "", yearMax: "" };

export const hasStockRanges = (filters: ShowroomFilters) => [filters.priceMin, filters.priceMax, filters.kmMin, filters.kmMax, filters.yearMin, filters.yearMax].some(Boolean);
const inRange = (value: number, min: string, max: string) => (!min || value >= Number(min)) && (!max || value <= Number(max));

export function matchingStockExamples(vehicle: Vehicle, filters: ShowroomFilters): StockExample[] {
  const tokens = normalize(filters.search).split(/\s+/).filter(Boolean);
  const matchesTokens = (value: string) => {
    const searchable = normalize(value);
    return tokens.every(token => searchable.includes(token) || searchable.replace(/\s/g, "").includes(token));
  };
  return (getModelStock(vehicle.name)?.examples || []).filter(example =>
    inRange(example.price, filters.priceMin, filters.priceMax)
    && inRange(example.kilometres, filters.kmMin, filters.kmMax)
    && inRange(Number(example.title.slice(0, 4)), filters.yearMin, filters.yearMax)
    && (!filters.hybridOnly || /hybrid/i.test(example.fuel))
    && (filters.fuel === "All" || example.fuel === filters.fuel)
    && matchesTokens([vehicle.name, vehicle.documentReference, vehicle.category, vehicle.description, vehicle.type, vehicle.type === "Family" ? "MPV" : "", example.title, ...example.highlights].filter(Boolean).join(" "))
  );
}

export function showroomFiltersFromQuery(query: Record<string, string | string[] | undefined>): ShowroomFilters {
  const value = (key: string) => typeof query[key] === "string" ? query[key] as string : "";
  const brand = value("brand");
  const body = value("body");
  const number = (key: string, min: number, max: number) => /^\d+$/.test(value(key)) && Number(value(key)) >= min && Number(value(key)) <= max ? String(Number(value(key))) : "";
  return {
    search: value("search").slice(0, 200),
    model: value("model").slice(0, 100),
    brand: brand === "Toyota" || brand === "Lexus" ? brand : "All",
    body: body === "SUV" || body === "Sedan" || body === "Hatchback" || body === "Family" || body === "Wagon" ? body : "All",
    hybridOnly: value("hybridOnly") === "true",
    fuel: value("fuel") === "Hybrid" || value("fuel") === "Petrol" ? value("fuel") as ShowroomFilters["fuel"] : "All",
    sort: value("sort") === "name" ? "name" : "featured",
    priceMin: number("priceMin", 0, 10000000), priceMax: number("priceMax", 0, 10000000),
    kmMin: number("kmMin", 0, 2000000), kmMax: number("kmMax", 0, 2000000),
    yearMin: number("yearMin", 1900, 2100), yearMax: number("yearMax", 1900, 2100),
  };
}
const order = ["Lexus RX", "Toyota C-HR", "Lexus LS", "Toyota Alphard", "Toyota Estima", "Lexus IS", "Toyota Harrier", "Toyota Aqua", "Toyota Prius", "Toyota Spade", "Lexus NX", "Lexus CT", "Lexus GS/IS 350"];
const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

export function filterShowroom(filters: ShowroomFilters, source: Vehicle[]): Vehicle[] {
  const tokens = normalize(filters.search).split(/\s+/).filter(Boolean);
  const result = source.filter(vehicle => {
    const searchable = normalize([vehicle.name, vehicle.documentReference, vehicle.category, vehicle.description, vehicle.type, vehicle.type === "Family" ? "MPV" : "", ...(vehicle.variants || []), ...(getModelStock(vehicle.name)?.examples.flatMap(example => [example.title, ...example.highlights]) || [])].filter(Boolean).join(" "));
    return (filters.brand === "All" || vehicle.brand === filters.brand)
      && (!filters.model || vehicle.name === filters.model)
      && (filters.body === "All" || vehicle.type === filters.body)
      && (!filters.hybridOnly || vehicle.hybrid || vehicle.hybridAvailable)
      && (filters.fuel === "All" || Object.entries(getModelStock(vehicle.name)?.fuelCounts || {}).some(([fuel, count]) => count > 0 && fuel.toLowerCase().includes(filters.fuel.toLowerCase())))
      && (!hasStockRanges(filters) || matchingStockExamples(vehicle, filters).length > 0)
      && tokens.every(token => searchable.includes(token));
  });
  return result.sort((a,b) => filters.sort === "name" ? a.name.localeCompare(b.name, "en-NZ") : order.indexOf(a.name) - order.indexOf(b.name));
}
