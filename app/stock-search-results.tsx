import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Fuel, Gauge, CalendarDays } from "lucide-react";
import { matchingStockExamples, type ShowroomFilters } from "./showroom-models";
import { stockListingUrl, stockMoney, stockSnapshot } from "./stock-snapshot";
import { vehiclePath, type Vehicle } from "./vehicles";

export default function StockSearchResults({ vehicles, filters }: { vehicles: Vehicle[]; filters: ShowroomFilters }) {
  const results = vehicles.flatMap(vehicle => matchingStockExamples(vehicle, filters).map(stock => ({ vehicle, stock })));
  return <div className="stock-search-results">
    <p className="stock-search-note">Price, year and odometer filters search selected verified listings, checked {stockSnapshot.checkedLabel}. This is a stock snapshot; availability may change. <a href={stockSnapshot.dealerUrl} target="_blank" rel="noopener noreferrer">See full stock on Trade Me<ArrowUpRight aria-hidden="true" /></a></p>
    <div className="stock-search-grid">{results.map(({ vehicle, stock }) => <article className="stock-search-card" key={stock.id}>
      <Link href={vehiclePath(vehicle)} className="stock-search-photo"><Image src={`/images/${vehicle.image}`} alt={`${vehicle.name} model reference`} fill sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 30vw" /><span>Model reference photo</span></Link>
      <div className="stock-search-copy"><span className="stock-search-make">{vehicle.brand}{stock.inTransit ? " · In transit" : ""}</span><h3>{stock.title}</h3><strong>{stockMoney(stock.price)}</strong><ul><li><Gauge aria-hidden="true" />{stock.kilometres.toLocaleString("en-NZ")} km</li><li><Fuel aria-hidden="true" />{stock.fuel}</li><li><CalendarDays aria-hidden="true" />{stock.title.slice(0,4)}</li></ul><p>{stock.highlights.join(" · ")}</p><a href={stockListingUrl(stock.id)} target="_blank" rel="noopener noreferrer">View this listing<ArrowUpRight aria-hidden="true" /><span className="sr-only"> on Trade Me (opens in a new tab)</span></a></div>
    </article>)}</div>
  </div>;
}
