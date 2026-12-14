"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CarFront, RotateCcw, SlidersHorizontal } from "lucide-react";
import { vehicles } from "./vehicles";
import { defaultShowroomFilters, filterShowroom, hasStockRanges, matchingStockExamples, type ShowroomFilters } from "./showroom-models";
import VehicleCard from "./vehicle-card";
import VehicleFilterFields from "./vehicle-filter-fields";
import StockSearchResults from "./stock-search-results";
import { stockSnapshot } from "./stock-snapshot";

export default function VehicleCatalogue({ home = false, initialFilters = defaultShowroomFilters }: { home?: boolean; initialFilters?: ShowroomFilters }) {
  const [filters, setFilters] = useState<ShowroomFilters>({ ...initialFilters });
  const [expanded, setExpanded] = useState(false);
  const filtered = filterShowroom(filters, vehicles);
  const visible = home && !expanded ? filtered.slice(0, 6) : filtered;
  const rangesActive = hasStockRanges(filters);
  const listingCount = filtered.reduce((sum, vehicle) => sum + matchingStockExamples(vehicle, filters).length, 0);
  const isFiltered = filters.search.trim() || filters.model || filters.brand !== "All" || filters.body !== "All" || filters.hybridOnly || filters.fuel !== "All" || rangesActive;
  const update = (patch: Partial<ShowroomFilters>) => { setFilters(current => ({ ...current, ...patch })); setExpanded(false); };
  function reset() { setFilters({ ...defaultShowroomFilters }); setExpanded(false); }

  return <section className="dealer-catalogue" id="featured-vehicles" aria-labelledby="dealer-catalogue-title"><div className="container">
    <div className="dealer-section-heading"><div><span className="dealer-kicker">THE RIGHT CAR. THE RIGHT FEELING.</span><h2 id="dealer-catalogue-title">{home ? "Featured Vehicles" : "Find your next vehicle"}</h2><p>Quality Toyota and Lexus imports, ready for your next chapter.</p></div>{home && <Link href="/showroom" className="dealer-text-link">Explore all vehicles<ArrowRight aria-hidden="true" /></Link>}</div>
    <div className="vehicle-filter-panel"><div className="vehicle-filter-heading"><span><SlidersHorizontal aria-hidden="true" />Refine your search</span><button type="button" className="dealer-reset" onClick={reset}><RotateCcw aria-hidden="true" />Reset filters</button></div><VehicleFilterFields filters={filters} onChange={update} /></div>
    <div className="dealer-results-row"><p role="status" aria-live="polite"><strong>{rangesActive ? listingCount : filtered.length}</strong> {rangesActive ? listingCount === 1 ? "verified listing" : "verified listings" : filtered.length === 1 ? "model range" : "model ranges"} {isFiltered ? (rangesActive ? listingCount : filtered.length) === 1 ? "matches your search" : "match your search" : "to explore"}{home && filtered.length > visible.length ? ` · Showing ${visible.length}` : ""}</p><label className="dealer-sort"><span>Sort by:</span><select value={filters.sort} onChange={event => update({ sort: event.target.value as ShowroomFilters["sort"] })}><option value="featured">Featured</option><option value="name">Name A–Z</option></select></label>{!!isFiltered && <button type="button" className="dealer-reset" onClick={reset}><RotateCcw aria-hidden="true" />Reset</button>}</div>
    {rangesActive && <StockSearchResults vehicles={filtered} filters={filters} />}
    {visible.length ? !rangesActive && <div className="dealer-vehicle-grid">{visible.map(vehicle => <VehicleCard vehicle={vehicle} key={vehicle.name} />)}</div> : <div className="dealer-no-results"><CarFront aria-hidden="true" /><h3>No matching vehicles</h3><p>Try a wider price, year or odometer range, or clear your filters.</p><button type="button" className="button dealer-primary" onClick={reset}>Clear filters</button></div>}
    {home && !rangesActive && filtered.length > 6 && <div className="dealer-catalogue-more"><button type="button" className="button dealer-outline" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? "Show fewer vehicles" : `Explore all ${filtered.length} models`}<ArrowRight aria-hidden="true" /></button></div>}
    <div className="catalogue-stock-context"><div><strong>{stockSnapshot.coveredCarListings}</strong><span>listings across these {vehicles.length} model ranges</span></div><div><strong>{stockSnapshot.carListings}</strong><span>car listings in the full dealer inventory</span></div><p>Trade Me checked {stockSnapshot.checkedLabel}. Prices and availability may change. <a href={stockSnapshot.dealerUrl} target="_blank" rel="noopener noreferrer">View full dealer inventory<ArrowUpRight aria-hidden="true" /></a></p></div>
  </div></section>;
}
