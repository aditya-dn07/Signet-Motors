"use client";

import { Search } from "lucide-react";
import { vehicles } from "./vehicles";
import { type ShowroomFilters, type RangeKey } from "./showroom-models";

const prices = [5000, 7500, 10000, 15000, 20000, 25000, 30000, 35000, 40000, 50000, 60000, 70000, 80000, 100000];
const kilometres = [0, 10000, 20000, 30000, 50000, 75000, 100000, 125000, 150000, 200000];
const years = Array.from({ length: 27 }, (_, i) => 2026 - i);

export default function VehicleFilterFields({ filters, onChange }: { filters: ShowroomFilters; onChange: (patch: Partial<ShowroomFilters>) => void }) {
  function range(label: string, minKey: RangeKey, maxKey: RangeKey, values: number[], format: (value: number) => string) {
    const choices = [...new Set([...values, ...[filters[minKey], filters[maxKey]].filter(Boolean).map(Number)])].sort((a,b) => minKey === "yearMin" ? b-a : a-b);
    function change(key: RangeKey, otherKey: RangeKey, value: string, minimum: boolean) {
      const other = filters[otherKey];
      onChange({ [key]: value, ...(value && other && (minimum ? Number(value) > Number(other) : Number(value) < Number(other)) ? { [otherKey]: "" } : {}) });
    }
    return <fieldset className="vehicle-filter-range"><legend>{label}</legend><div><label><span className="sr-only">Minimum {label.toLowerCase()}</span><select name={minKey} value={filters[minKey]} onChange={event => change(minKey, maxKey, event.target.value, true)}><option value="">Min</option>{choices.map(value => <option key={value} value={value}>{format(value)}</option>)}</select></label><span aria-hidden="true">–</span><label><span className="sr-only">Maximum {label.toLowerCase()}</span><select name={maxKey} value={filters[maxKey]} onChange={event => change(maxKey, minKey, event.target.value, false)}><option value="">Max</option>{choices.map(value => <option key={value} value={value}>{format(value)}</option>)}</select></label></div></fieldset>;
  }

  return <div className="vehicle-filter-grid">
    <label><span>Make</span><select name="brand" value={filters.brand} onChange={event => onChange({ brand: event.target.value as ShowroomFilters["brand"], model: "" })}><option value="All">Any make</option><option>Toyota</option><option>Lexus</option></select></label>
    <label><span>Model</span><select name="model" value={filters.model} onChange={event => onChange({ model: event.target.value })}><option value="">Any model</option>{vehicles.filter(vehicle => filters.brand === "All" || vehicle.brand === filters.brand).map(vehicle => <option key={vehicle.name}>{vehicle.name}</option>)}</select></label>
    <label><span>Body style</span><select name="body" value={filters.body} onChange={event => onChange({ body: event.target.value as ShowroomFilters["body"] })}><option value="All">Any body style</option><option>SUV</option><option>Sedan</option><option>Hatchback</option><option>Wagon</option><option value="Family">MPV / Family</option></select></label>
    <label><span>Fuel type</span><select name="fuel" value={filters.hybridOnly ? "Hybrid" : filters.fuel} onChange={event => onChange({ fuel: event.target.value as ShowroomFilters["fuel"], hybridOnly: false })}><option value="All">Any fuel type</option><option>Hybrid</option><option>Petrol</option></select></label>
    {range("Year", "yearMin", "yearMax", years, String)}
    {range("Price (NZD)", "priceMin", "priceMax", prices, value => `$${value.toLocaleString("en-NZ")}`)}
    {range("Odometer (km)", "kmMin", "kmMax", kilometres, value => value.toLocaleString("en-NZ"))}
    <label className="vehicle-filter-keywords"><span>Keywords</span><div><Search aria-hidden="true" /><input name="search" type="search" placeholder="Model, variant or keyword" value={filters.search} onChange={event => onChange({ search: event.target.value })} /></div></label>
  </div>;
}
