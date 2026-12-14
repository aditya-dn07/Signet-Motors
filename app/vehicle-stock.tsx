import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getModelStock, stockListingUrl, stockMoney, stockSnapshot } from "./stock-snapshot";
import type { Vehicle } from "./vehicles";

export default function VehicleStock({ vehicle }: { vehicle: Vehicle }) {
  const stock = getModelStock(vehicle.name);
  if (!stock) return null;
  return <section className="product-stock-section" id="vehicle-stock" aria-labelledby="vehicle-stock-heading">
    <div className="product-section-heading"><div><span className="product-eyebrow">COMPARE THE RANGE</span><h2 id="vehicle-stock-heading">Available stock.</h2></div><span className="product-checked">Trade Me checked {stockSnapshot.checkedLabel}</span></div>
    <p className="product-section-intro">{stock.count} {stock.count === 1 ? "listing" : "listings"} in the {vehicle.name} range. Compare the specification, year and price that suit you.</p>
    <ul className="product-stock-variants" aria-label="Variant breakdown">{stock.variants.map(variant => <li key={variant.name}>{variant.name}<span>{variant.count} {variant.count === 1 ? "listing" : "listings"}</span></li>)}</ul>
    <div className="product-example-heading"><h3>Selected listings</h3><span>{stock.examples.length} of {stock.count} listings</span></div>
    <div className="product-stock-list">{stock.examples.map(example => <a key={example.id} href={stockListingUrl(example.id)} target="_blank" rel="noopener noreferrer" className="product-stock-row"><div className="product-stock-year"><span>{example.title.slice(0, 4)}</span><small>{example.fuel}</small></div><div className="product-stock-row-details"><h4>{example.title.slice(5)}{example.inTransit && <span>In transit</span>}</h4><p>{example.kilometres.toLocaleString("en-NZ")} km <span>·</span> Automatic <span>·</span> {example.engineCc.toLocaleString("en-NZ")} cc</p><ul>{example.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul></div><div className="product-stock-row-price"><strong>{stockMoney(example.price)}</strong><span>Includes on-road costs</span></div><ArrowUpRight aria-hidden="true" /><span className="sr-only">View listing on Trade Me (opens in a new tab)</span></a>)}</div>
    <div className="product-stock-footer"><p>Prices and availability can change. Confirm the details on the individual listing before arranging a viewing.</p><a href={vehicle.url} target="_blank" rel="noopener noreferrer">Explore {vehicle.name} stock<ArrowRight aria-hidden="true" /></a></div>
  </section>;
}
