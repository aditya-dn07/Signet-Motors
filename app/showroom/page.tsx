import type { Metadata } from "next";
import Showroom from "../showroom";
import { vehicleLabel, vehiclePath } from "../vehicles";
import { stockVehicles as vehicles } from "../stock-vehicles";
import { showroomFiltersFromQuery } from "../showroom-models";

export const metadata: Metadata = {
  title: "Vehicles | Signet Motors, Glen Eden",
  description: "Explore our current Japanese imports selection, with more Toyota, Lexus and other quality vehicles available. Browse model stock on Trade Me or book a viewing.",
  alternates: { canonical: "/showroom" },
  openGraph: { title: "Vehicles | Signet Motors", description: "Explore Toyota and Lexus models at Signet Motors in Glen Eden, Auckland.", url: "/showroom", images: [{ url: "/images/20260417_141828.webp", alt: "Lexus RX at Signet Motors" }] },
};

export default async function ShowroomPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const initialFilters = showroomFiltersFromQuery(await searchParams);
  const schema = [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://signetmotors.co.nz/" }, { "@type": "ListItem", position: 2, name: "Vehicles", item: "https://signetmotors.co.nz/showroom" }] }, { "@context": "https://schema.org", "@type": "ItemList", name: "Signet Motors vehicle selection", numberOfItems: vehicles.length, itemListElement: vehicles.map((vehicle,index)=>({ "@type": "ListItem", position:index+1, name:vehicleLabel(vehicle), url:`https://signetmotors.co.nz${vehiclePath(vehicle)}` })) }];
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} /><Showroom initialFilters={initialFilters} /></>;
}
