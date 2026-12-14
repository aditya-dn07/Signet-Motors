import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, MapPin } from "lucide-react";
import { vehiclePath, type Vehicle } from "./vehicles";
import VehicleHighlights from "./vehicle-highlights";
import { getModelStock, stockMoney, stockSnapshot } from "./stock-snapshot";

export default function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const stock = getModelStock(vehicle.name);
  return <article className="dealer-vehicle-card">
    <Link href={vehiclePath(vehicle)} className="dealer-card-photo" aria-label={`View ${vehicle.name} details`}><Image src={`/images/${vehicle.image}`} alt={`${vehicle.name} at Signet Motors`} fill sizes="(max-width: 600px) 92vw, (max-width: 1000px) 45vw, 30vw" /><span className={`dealer-card-badge ${vehicle.hybrid ? "is-hybrid" : ""}`}>{vehicle.hybrid ? "Hybrid" : vehicle.category}</span><span className="dealer-card-photo-link"><ArrowUpRight aria-hidden="true" /></span></Link>
    <div className="dealer-card-content"><p className="dealer-card-category">{vehicle.category}{vehicle.documentReference && <span>Ref. {vehicle.documentReference}</span>}</p><h3><Link href={vehiclePath(vehicle)}>{vehicle.name}</Link></h3><VehicleHighlights vehicle={vehicle} />{stock && <p className="dealer-card-stock-price"><strong>From {stockMoney(stock.fromPrice)}</strong><span>{stock.count} listings</span><small>Trade Me checked {stockSnapshot.checkedLabel}</small></p>}<p className="dealer-card-description">{vehicle.description}</p><div className="dealer-card-assurance"><Check aria-hidden="true" />WOF, service &amp; registration included</div><div className="dealer-card-links"><Link href={vehiclePath(vehicle)} className="button dealer-primary">View vehicle<ArrowUpRight aria-hidden="true" /></Link><Link href={`${vehiclePath(vehicle)}#vehicle-finance`}>Finance options</Link></div><p className="dealer-card-location"><MapPin aria-hidden="true" />Glen Eden, Auckland</p></div>
  </article>;
}
