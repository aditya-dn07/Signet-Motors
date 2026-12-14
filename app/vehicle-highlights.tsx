import { CarFront, Check, Globe, Leaf, ShieldCheck, type LucideIcon } from "lucide-react";
import type { Vehicle } from "./vehicles";
import { getModelStock } from "./stock-snapshot";

export function vehicleHighlights(vehicle: Vehicle): { icon: LucideIcon; text: string }[] {
  const stock = getModelStock(vehicle.name);
  const fuels = stock ? Object.keys(stock.fuelCounts) : [];
  const fuelLabel = fuels.length > 1 ? "Multiple powertrains" : fuels[0] || (vehicle.hybrid ? "Hybrid" : "Japanese import");
  return [
    { icon: CarFront, text: vehicle.type === "Family" ? "MPV / Family" : vehicle.type },
    { icon: fuels.every(fuel => fuel.includes("Hybrid") || fuel.includes("hybrid")) && fuels.length ? Leaf : Globe, text: fuelLabel },
    { icon: ShieldCheck, text: "Dealer warranty" },
  ];
}

export default function VehicleHighlights({ vehicle }: { vehicle: Vehicle }) {
  return <ul className="dealer-card-highlights">{vehicleHighlights(vehicle).map(({ icon: Icon, text }) => <li key={text}><Icon aria-hidden="true" />{text}</li>)}</ul>;
}

export function PreparationHighlights() {
  return <ul className="dealer-preparation">{["Mechanical checks", "Service & grooming", "WOF & registration", "Dealership warranty"].map(text => <li key={text}><Check aria-hidden="true" />{text}</li>)}</ul>;
}
