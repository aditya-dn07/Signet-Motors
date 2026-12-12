import type { Vehicle } from "./vehicles";

export type ShowroomFilters = { search: string; brand: "All" | Vehicle["brand"]; body: "All" | Vehicle["type"]; hybridOnly: boolean; sort: "featured" | "name" };
export const defaultShowroomFilters: ShowroomFilters = { search: "", brand: "All", body: "All", hybridOnly: false, sort: "featured" };
const order = ["Lexus RX", "Toyota C-HR", "Lexus LS", "Toyota Alphard", "Toyota Estima", "Lexus IS", "Toyota Harrier", "Toyota Aqua", "Toyota Prius", "Toyota Spade", "Lexus NX", "Lexus CT", "Lexus GS/IS 350"];
const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

export function filterShowroom(filters: ShowroomFilters, source: Vehicle[]): Vehicle[] {
  const tokens = normalize(filters.search).split(/\s+/).filter(Boolean);
  const result = source.filter(vehicle => {
    const searchable = normalize([vehicle.name, vehicle.documentReference, vehicle.category, vehicle.description, vehicle.type, vehicle.type === "Family" ? "MPV" : ""].filter(Boolean).join(" "));
    return (filters.brand === "All" || vehicle.brand === filters.brand)
      && (filters.body === "All" || vehicle.type === filters.body)
      && (!filters.hybridOnly || vehicle.hybrid)
      && tokens.every(token => searchable.includes(token));
  });
  return result.sort((a,b) => filters.sort === "name" ? a.name.localeCompare(b.name, "en-NZ") : order.indexOf(a.name) - order.indexOf(b.name));
}
