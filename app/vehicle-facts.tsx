"use client";

import { useState } from "react";
import { ArrowUpRight, BadgeCheck, CarFront, Fuel, Globe, Leaf, Tag } from "lucide-react";
import { PreparationHighlights } from "./vehicle-highlights";
import type { Vehicle } from "./vehicles";
import { getModelStock } from "./stock-snapshot";

export default function VehicleFacts({ vehicle }: { vehicle: Vehicle }) {
  const [tab, setTab] = useState("details");
  const stock = getModelStock(vehicle.name);
  const powertrains = stock ? Object.keys(stock.fuelCounts).join(" / ") : vehicle.hybrid ? "Hybrid" : "See current listing";
  const facts = [{ icon: Tag, label: "Make", value: vehicle.brand }, { icon: CarFront, label: "Body style", value: vehicle.type === "Family" ? "MPV / Family" : vehicle.type }, { icon: vehicle.hybrid ? Leaf : Fuel, label: "Powertrain options", value: powertrains }, { icon: Globe, label: "Sourcing", value: "Japanese imports" }, { icon: BadgeCheck, label: "Support", value: "Dealership warranty" }, { icon: Tag, label: "Collection", value: vehicle.category }];
  return <section className="dealer-facts"><div className="dealer-fact-tabs" role="tablist" aria-label="Vehicle information"><button role="tab" id="basic-details-tab" aria-selected={tab === "details"} aria-controls="basic-details-panel" tabIndex={tab === "details" ? 0 : -1} onClick={() => setTab("details")} onKeyDown={event => { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); setTab("features"); document.getElementById("features-tab")?.focus(); } }}>Basic details</button><button role="tab" id="features-tab" aria-selected={tab === "features"} aria-controls="features-panel" tabIndex={tab === "features" ? 0 : -1} onClick={() => setTab("features")} onKeyDown={event => { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); setTab("details"); document.getElementById("basic-details-tab")?.focus(); } }}>Preparation &amp; support</button></div><div role="tabpanel" id="basic-details-panel" aria-labelledby="basic-details-tab" hidden={tab !== "details"} tabIndex={0}><dl>{facts.map(({ icon: Icon, label, value }) => <div key={label}><Icon aria-hidden="true" /><div><dt>{label}</dt><dd>{value}</dd></div></div>)}</dl><p>Year, mileage, equipment and price vary by individual vehicle. <a href={vehicle.url} target="_blank" rel="noopener noreferrer">View current listings<ArrowUpRight aria-hidden="true" /></a></p></div><div role="tabpanel" id="features-panel" aria-labelledby="features-tab" hidden={tab !== "features"} tabIndex={0}><h3>Ready for your next chapter</h3><PreparationHighlights /><p>We also offer onsite finance, trade-in support and New Zealand-wide delivery. Contact our team about the features on a specific vehicle.</p></div></section>;
}
