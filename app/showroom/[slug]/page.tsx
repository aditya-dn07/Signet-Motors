import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Leaf, Phone, ShieldCheck, Truck } from "lucide-react";
import SiteHeader from "../../site-header";
import SiteFooter from "../../site-footer";
import SectionLabel from "../../section-label";
import VehiclePurchase from "../../vehicle-purchase";
import { vehicles, vehicleLabel, vehicleSlug, vehiclePath, getVehicleBySlug } from "../../vehicles";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return vehicles.map(vehicle => ({ slug: vehicleSlug(vehicle) })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const vehicle = getVehicleBySlug((await params).slug);
  if (!vehicle) notFound();
  const title = `${vehicleLabel(vehicle)} | Signet Motors`;
  return { title, description: vehicle.description, alternates: { canonical: vehiclePath(vehicle) }, openGraph: { title, description: vehicle.description, url: vehiclePath(vehicle), images: [{ url: `/images/${vehicle.image}`, alt: `${vehicleLabel(vehicle)} at Signet Motors` }] } };
}

export default async function VehiclePage({ params }: Props) {
  const vehicle = getVehicleBySlug((await params).slug);
  if (!vehicle) notFound();
  const label = vehicleLabel(vehicle);
  const related = vehicles.filter(item => item.name !== vehicle.name).sort((a,b)=>Number(b.type===vehicle.type)-Number(a.type===vehicle.type)||Number(b.brand===vehicle.brand)-Number(a.brand===vehicle.brand)).slice(0,3);
  const schema = [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position:1, name:"Home", item:"https://signetmotors.co.nz/" }, { "@type": "ListItem", position:2, name:"Showroom", item:"https://signetmotors.co.nz/showroom" }, { "@type": "ListItem", position:3, name:label, item:`https://signetmotors.co.nz${vehiclePath(vehicle)}` }] }, { "@context":"https://schema.org", "@type":"Vehicle", name:label, model:vehicle.name, brand:{"@type":"Brand",name:vehicle.brand}, description:vehicle.description, image:`https://signetmotors.co.nz/images/${vehicle.image}`, url:`https://signetmotors.co.nz${vehiclePath(vehicle)}`, bodyType:vehicle.type==="Family"?"MPV / Family":vehicle.type }];
  return <><SiteHeader /><main id="main" className="vehicle-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />
    <section className="vehicle-product-hero" id="vehicle-overview"><div className="container"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/showroom">Showroom</Link><span aria-hidden="true">/</span><span aria-current="page">{label}</span></nav>
      <div className="vehicle-product-spread"><div className="vehicle-product-media"><div className="vehicle-product-photo"><Image src={`/images/${vehicle.image}`} alt={`${label} outside Signet Motors`} fill priority sizes="(max-width: 950px) 92vw, 58vw" quality={90} /><span className="vehicle-photo-caption">Signet Motors<small>Glen Eden, Auckland</small></span></div><div className="vehicle-photo-footnote"><span>{vehicle.category}</span><span>{vehicle.brand}</span></div></div>
      <div className="vehicle-product-summary"><SectionLabel lead={vehicle.brand}>{vehicle.category}</SectionLabel><h1><span>{vehicle.brand}</span>{" "}{vehicle.name.slice(vehicle.brand.length).trim()}</h1>{vehicle.documentReference && <p className="vehicle-product-reference">Reference <strong>{vehicle.documentReference}</strong></p>}<p className="vehicle-product-description">{vehicle.description}</p><dl className="vehicle-product-specs"><div><dt>Make</dt><dd>{vehicle.brand}</dd></div><div><dt>Body style</dt><dd>{vehicle.type==="Family"?"MPV / Family":vehicle.type}</dd></div>{vehicle.hybrid && <div><dt>Powertrain</dt><dd><Leaf aria-hidden="true" />Hybrid</dd></div>}</dl><div className="vehicle-product-actions"><a href="#vehicle-enquiry" className="button button-orange"><CalendarDays aria-hidden="true" />Book a Viewing</a><a href={vehicle.url} className="button button-outline" target="_blank" rel="noopener noreferrer">Browse our {vehicle.name} stock<span className="sr-only"> (opens in a new tab)</span></a></div><a className="vehicle-product-phone" href="tel:+6498139772"><Phone aria-hidden="true" />09 813 9772</a></div></div>
    </div></section>
    <nav className="vehicle-page-navigation" aria-label="On this vehicle page"><div className="container"><a href="#vehicle-overview">Overview</a><a href="#vehicle-finance">Finance estimate</a><a href="#vehicle-enquiry">Viewing &amp; enquiry</a><Link href="/showroom">All models</Link></div></nav>
    <section className="vehicle-ownership"><div className="container"><div className="vehicle-ownership-copy"><SectionLabel lead="The Signet">Difference</SectionLabel><h2>Quality Japanese imports</h2><p>All cars at Signet Motors come with Dealership warranty, service, registration, WOF, grooming and mechanical checks.</p><Link href="/quality-promise" className="inner-text-link">Our Quality Promise</Link></div><div className="vehicle-ownership-points"><div><ShieldCheck aria-hidden="true" /><span>Dealership Warranty</span></div><div><strong>4.5+</strong><span>Minimum Auction Grade</span></div><div><Truck aria-hidden="true" /><span>NZ-Wide Delivery</span></div></div></div></section>
    <VehiclePurchase vehicle={vehicle} />
    <section className="vehicle-more-models"><div className="container"><header><div><SectionLabel lead="Keep">Exploring</SectionLabel><h2>Explore more models</h2></div><Link href="/showroom" className="inner-text-link">View full showroom</Link></header><div className="vehicle-related-grid">{related.map(item=><Link key={item.name} href={vehiclePath(item)} className="vehicle-related-model"><div><Image src={`/images/${item.image}`} alt={`${vehicleLabel(item)} at Signet Motors`} fill sizes="(max-width: 600px) 90vw, (max-width: 950px) 45vw, 30vw" /></div><span>{item.category}</span><h3>{vehicleLabel(item)}</h3><p>View model</p></Link>)}</div></div></section>
  </main><SiteFooter /></>;
}
