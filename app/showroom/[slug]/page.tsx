import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Mail, Phone } from "lucide-react";
import SiteHeader from "../../site-header";
import SiteFooter from "../../site-footer";
import VehiclePurchase from "../../vehicle-purchase";
import VehicleCard from "../../vehicle-card";
import VehicleGallery from "../../vehicle-gallery";
import VehicleFacts from "../../vehicle-facts";
import VehicleStock from "../../vehicle-stock";
import { PreparationHighlights } from "../../vehicle-highlights";
import { getModelStock, stockMoney, stockSnapshot } from "../../stock-snapshot";
import { vehicles, vehicleSlug, vehiclePath, getVehicleBySlug } from "../../vehicles";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return vehicles.map(vehicle => ({ slug: vehicleSlug(vehicle) })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const vehicle = getVehicleBySlug((await params).slug);
  if (!vehicle) notFound();
  const title = `${vehicle.name} | Signet Motors`;
  return { title, description: vehicle.description, alternates: { canonical: vehiclePath(vehicle) }, openGraph: { title, description: vehicle.description, url: vehiclePath(vehicle), images: [{ url: `/images/${vehicle.image}`, alt: `${vehicle.name} at Signet Motors` }] } };
}

export default async function VehiclePage({ params }: Props) {
  const vehicle = getVehicleBySlug((await params).slug);
  if (!vehicle) notFound();
  const stock = getModelStock(vehicle.name);
  const fuels = stock ? Object.keys(stock.fuelCounts).join(" / ") : "Japanese import";
  const yearRange = stock ? stock.years[0] === stock.years[1] ? String(stock.years[0]) : `${stock.years[0]}–${stock.years[1]}` : "Explore the range";
  const related = vehicles.filter(item => item.name !== vehicle.name).sort((a, b) => Number(b.type === vehicle.type) - Number(a.type === vehicle.type) || Number(b.brand === vehicle.brand) - Number(a.brand === vehicle.brand)).slice(0, 3);
  const schema = [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://signetmotors.co.nz/" }, { "@type": "ListItem", position: 2, name: "Vehicles", item: "https://signetmotors.co.nz/showroom" }, { "@type": "ListItem", position: 3, name: vehicle.name, item: `https://signetmotors.co.nz${vehiclePath(vehicle)}` }] }, { "@context": "https://schema.org", "@type": "Vehicle", name: vehicle.name, model: vehicle.name, brand: { "@type": "Brand", name: vehicle.brand }, description: vehicle.description, image: `https://signetmotors.co.nz/images/${vehicle.image}`, url: `https://signetmotors.co.nz${vehiclePath(vehicle)}`, bodyType: vehicle.type === "Family" ? "MPV / Family" : vehicle.type }];
  return <><SiteHeader /><main id="main" className="vehicle-experience"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <section className="product-showcase" id="vehicle-overview"><div className="container"><nav className="product-breadcrumbs" aria-label="Breadcrumb"><Link href="/showroom"><ArrowLeft aria-hidden="true" />All vehicles</Link><span>/</span><span>{vehicle.brand}</span><span>/</span><span aria-current="page">{vehicle.name}</span></nav>
    <div className="product-showcase-grid"><div className="product-showcase-media"><VehicleGallery vehicle={vehicle} /><p className="product-model-photo-note">Model photograph. Individual vehicle specifications and appearance vary.</p></div>
      <div className="product-showcase-copy"><span className="product-eyebrow">THE {vehicle.brand.toUpperCase()} COLLECTION</span><p className="product-category">{vehicle.category}</p><h1>{vehicle.name}</h1><p className="product-lead">{vehicle.description}</p>
      {stock && <div className="product-price"><span>Trade Me asking prices from</span><strong>{stockMoney(stock.fromPrice)}<small>NZD</small></strong><p>Checked {stockSnapshot.checkedLabel} · Includes on-road costs</p></div>}
      <dl className="product-range-facts"><div><dt>Body style</dt><dd>{vehicle.type === "Family" ? "MPV / Family" : vehicle.type}</dd></div><div><dt>Powertrain options</dt><dd>{fuels}</dd></div><div><dt>Model years listed</dt><dd>{yearRange}</dd></div>{stock && <div><dt>Trade Me listings</dt><dd>{stock.count} {stock.count === 1 ? "vehicle" : "vehicles"}</dd></div>}</dl>
      <div className="product-showcase-actions"><a className="button product-primary" href="#vehicle-stock">Explore the variants<ArrowRight aria-hidden="true" /></a><a className="button product-secondary" href="#vehicle-enquiry"><CalendarDays aria-hidden="true" />Arrange a viewing</a></div><div className="product-contact-inline"><a href="tel:+6498139772"><Phone aria-hidden="true" />09 813 9772</a><a href="#vehicle-enquiry"><Mail aria-hidden="true" />Ask a question</a></div><p className="product-summary-note">Choose the individual car that suits you. Our team will confirm availability and help with your next step.</p>
    </div></div></div></section>
    <nav className="product-anchor-nav" aria-label="On this vehicle page"><div className="container"><a href="#vehicle-stock">Variants &amp; stock</a><a href="#vehicle-details">The details</a><a href="#vehicle-finance">Finance</a><a href="#vehicle-enquiry">Arrange a viewing<ArrowUpRight aria-hidden="true" /></a></div></nav>
    <section className="product-content"><div className="container product-content-grid"><div className="product-content-main"><VehicleStock vehicle={vehicle} /><section className="product-details-section" id="vehicle-details"><div className="product-section-heading"><div><span className="product-eyebrow">THE DETAILS THAT MATTER</span><h2>Get to know the range.</h2></div></div><VehicleFacts vehicle={vehicle} /><div className="product-description-copy"><h3>Find your kind of {vehicle.name}.</h3><p>{vehicle.description} Compare the individual listings above for mileage, equipment and the exact specification of each car.</p><p>Arrange a viewing with our team before visiting, so we can make sure your chosen vehicle is ready at our main site.</p></div></section><section className="product-included"><span className="product-eyebrow">THE SIGNET STANDARD</span><h2>Prepared for what’s next.</h2><p>Careful sourcing and practical support, from your first look to your first drive.</p><PreparationHighlights /><Link href="/quality-promise">Our Quality Promise<ArrowRight aria-hidden="true" /></Link></section></div>
      <aside className="product-concierge"><span className="product-eyebrow">A LITTLE HELP GOES A LONG WAY</span><h2>Let’s find<br /><em>your next car.</em></h2><p>Tell us what matters to you. We can help compare variants, talk through finance and arrange your viewing.</p><a href="#vehicle-enquiry" className="button product-primary">Speak to our team<ArrowRight aria-hidden="true" /></a><div className="product-concierge-links"><Link href="/trade-ins">Have a car to trade?<ArrowUpRight aria-hidden="true" /></Link><a href="#vehicle-finance">Plan your finance<ArrowUpRight aria-hidden="true" /></a><Link href="/delivery">Delivery across New Zealand<ArrowUpRight aria-hidden="true" /></Link></div><div className="product-concierge-location"><strong>Visit Signet Motors</strong><p>4135 Great North Road,<br />Glen Eden, Auckland 0602</p><a href="https://www.google.com/maps/search/?api=1&query=Signet+Motors+4135+Great+North+Road+Glen+Eden" target="_blank" rel="noopener noreferrer">Get directions<ArrowUpRight aria-hidden="true" /></a></div></aside>
    </div></section>
    <div className="product-assurance-line"><div className="container"><span>Quality Japanese imports</span><span>Dealership warranty</span><span>Trade-ins welcome</span><span>NZ-wide delivery support</span></div></div>
    <VehiclePurchase key={vehicle.name} vehicle={vehicle} />
    <section className="product-related"><div className="container"><div className="product-section-heading"><div><span className="product-eyebrow">KEEP YOUR OPTIONS OPEN</span><h2>Another good possibility.</h2></div><Link href="/showroom">Explore all vehicles<ArrowRight aria-hidden="true" /></Link></div><div className="dealer-vehicle-grid">{related.map(item => <VehicleCard key={item.name} vehicle={item} />)}</div></div></section>
  </main><SiteFooter /></>;
}
