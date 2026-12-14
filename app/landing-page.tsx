"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { buyerQuestions as faqs } from "./site-information";
import { useState, type FormEvent } from "react";
import { ArrowRight, CalendarDays, Calculator, CarFront, FileCheck, Headset, ChevronLeft, ChevronRight, Mail, MapPin, Phone, RotateCcw, ShieldCheck, SlidersHorizontal, Star, Truck, Wrench, type LucideIcon } from "lucide-react";
import FinanceCalculator from "./finance-calculator";
import BuyingJourney from "./buying-journey";
import SectionLabel from "./section-label";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";
import HeroContactForm from "./hero-contact-form";
import VehicleHighlights from "./vehicle-highlights";
import VehicleFilterFields from "./vehicle-filter-fields";
import StockSearchResults from "./stock-search-results";
import { getModelStock, stockSnapshot } from "./stock-snapshot";
import { defaultShowroomFilters, filterShowroom, hasStockRanges, matchingStockExamples, type ShowroomFilters } from "./showroom-models";
import { vehicles, vehicleLabel, vehiclePath, type Vehicle } from "./vehicles";

const email = "signetnz2011@gmail.com";
const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
const getVehicle = (name: string) => vehicles.find(vehicle => vehicle.name === name)!;
const heroSlides = [
  { vehicle: getVehicle("Lexus LS"), image: "/images/editorial/hero.webp" },
  { vehicle: getVehicle("Lexus RX"), image: "/images/editorial/hero-rx.webp" },
  { vehicle: getVehicle("Toyota Alphard"), image: "/images/editorial/hero-alphard.webp" },
];
const collection = ["Lexus RX", "Toyota C-HR", "Lexus LS", "Toyota Alphard", "Toyota Estima", "Lexus IS", "Toyota Harrier", "Toyota Aqua", "Toyota Prius", "Toyota Spade", "Lexus NX", "Lexus CT", "Lexus GS/IS 350"].map(getVehicle);
const benefits: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: CarFront, title: "Quality Japanese Imports", text: "Directly sourced from Japanese auctions." },
  { icon: Star, title: "Auction Grade Transparency", text: "Our minimum standard is 4.5 Japanese auction grade." },
  { icon: ShieldCheck, title: "Dealership Warranty", text: "Service, registration, WOF and mechanical checks." },
  { icon: Truck, title: "NZ-Wide Delivery", text: "Buyer support across New Zealand." },
];
const pillars: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: CarFront, title: "Quality Japanese imports", text: "Signet Motors sources Japanese vehicles directly from auctions, with a focus on Toyota and Lexus." },
  { icon: FileCheck, title: "Auction-grade transparency", text: "Our minimum standard is 4.5 Japanese auction grade." },
  { icon: Wrench, title: "Vehicle preparation", text: "Preparation, compliance and documentation also help buyers understand what they are purchasing." },
  { icon: Headset, title: "Support after you buy", text: "All cars at Signet Motors come with Dealership warranty, service, registration, WOF, grooming and mechanical checks." },
];



function Laurel({ flipped = false }: { flipped?: boolean }) {
  return <svg className={`laurel ${flipped ? "flipped" : ""}`} viewBox="0 0 32 96" fill="none" aria-hidden="true"><path d="M28 91C8 74 7 36 27 5" stroke="currentColor" strokeWidth="1.5" />{[12,24,36,48,60,72].map((y, index) => <g key={y} transform={`translate(${index < 3 ? 18-index*3 : 10+(index-3)*2} ${y}) rotate(${-28+index*9})`}><path d="M0 9C-9 5-10-3-8-8C-1-5 2 1 0 9Z" fill="currentColor" /><path d="M1 11C10 8 14 0 12-4C5-1 1 4 1 11Z" fill="currentColor" /></g>)}</svg>;
}

function VehiclePhoto({ vehicle, priority = false, sizes = "50vw", className = "" }: { vehicle: Vehicle; priority?: boolean; sizes?: string; className?: string }) {
  return <div className={`vehicle-photo ${className}`}><Image src={`/images/${vehicle.image}`} alt={`${vehicleLabel(vehicle)} at Signet Motors`} fill priority={priority} sizes={sizes} quality={priority ? 90 : 80} /></div>;
}

export default function LandingPage() {
  const router = useRouter();
  const [heroIndex, setHeroIndex] = useState(0);
  const [filters, setFilters] = useState<ShowroomFilters>({ ...defaultShowroomFilters });
  const brand = filters.brand;
  const [expanded, setExpanded] = useState(false);

  const [selectedVehicle, setSelectedVehicle] = useState("");
  const [formStatus, setFormStatus] = useState("");
  const [heroFormStatus, setHeroFormStatus] = useState("");
  const hero = heroSlides[heroIndex].vehicle;
  const filtered = filterShowroom(filters, collection);
  const rangesActive = hasStockRanges(filters);
  const rangeListingCount = filtered.reduce((sum, vehicle) => sum + matchingStockExamples(vehicle, filters).length, 0);
  const matchingListings = filtered.reduce((total, vehicle) => {
    const stock = getModelStock(vehicle.name);
    return total + (filters.hybridOnly || filters.fuel !== "All"
      ? Object.entries(stock?.fuelCounts || {}).reduce((count, [fuel, listings]) => count + ((filters.hybridOnly ? /hybrid/i.test(fuel) : fuel.toLowerCase().includes(filters.fuel.toLowerCase())) ? listings : 0), 0)
      : stock?.count || 0);
  }, 0);
  const active = filtered[0];
  const alternatives = filtered.slice(1);
  const visibleModels = expanded ? alternatives : alternatives.slice(0, 4);

  function filterModels(next: string) {
    updateFilters({ brand: next as ShowroomFilters["brand"], model: "" });
  }
  function updateFilters(patch: Partial<ShowroomFilters>) {
    setFilters(current => ({ ...current, ...patch }));
    setExpanded(false);
  }
  function resetFilters() {
    setFilters({ ...defaultShowroomFilters });
    setExpanded(false);
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const enquiryVehicle = String(data.get("vehicle") || "");
    const vehicle = vehicles.find(item => item.name === enquiryVehicle);
    const enquiryLabel = vehicle ? vehicleLabel(vehicle) : enquiryVehicle;
    const subject = `Signet Motors enquiry${enquiryLabel ? `: ${enquiryLabel}` : ""}`;
    const body = `Name: ${data.get("name")}\nPhone: ${data.get("phone") || "Not provided"}\nEmail: ${data.get("email")}\nInterested in: ${enquiryLabel || "General enquiry"}\n\n${data.get("message") || "I would like to arrange a viewing."}${data.get("consent") ? "\n\nI agree to be contacted about my enquiry." : ""}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const setStatus = event.currentTarget.name === "hero-enquiry" ? setHeroFormStatus : setFormStatus;
    setStatus("Your email draft is ready. Send it from your email app to complete your enquiry. You can also call 09 813 9772.");
  }

  return <>
    <SiteHeader />

    <main id="main" className="home-layout">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-art" aria-hidden="true">{heroSlides.map(({ image }, index) => <Image key={image} src={image} alt="" fill priority={index === 0} loading={index === 0 ? undefined : "lazy"} fetchPriority={index === 0 ? "high" : "low"} sizes="(max-width: 760px) 100vw, 118vw" quality={90} className={`hero-slide ${heroIndex === index ? "is-active" : ""}`} />)}<div className="hero-blend" /></div>
        <div className="hero-angle" aria-hidden="true" />
        <div className="container hero-inner"><div className="hero-copy"><div className="hero-kicker"><SectionLabel lead="Japanese">imports</SectionLabel><span className="hero-kicker-location">Glen Eden, Auckland</span></div><h1 id="hero-heading">Home of<br />Quality Cars</h1><p className="hero-description">Explore quality cars from Signet Motors, with transparent auction information, finance options, and buyer support across New Zealand.</p><div className="hero-buttons"><a href="/showroom" className="button button-orange">Explore Featured Vehicles<ArrowRight aria-hidden="true" /></a><a href="/finance" className="button button-outline"><Calculator aria-hidden="true" />Calculate Finance</a></div><div className="hero-trust"><div><strong>4.5+ <Star aria-hidden="true" /></strong><span>Auction Grade<br />Transparency</span></div><div><ShieldCheck aria-hidden="true" /><span>Dealership<br />Warranty</span></div><div><Truck aria-hidden="true" /><span>NZ-Wide<br />Delivery</span></div></div></div>
          <div className="home-hero-contact-panel"><HeroContactForm onSubmit={submit} status={heroFormStatus} /><div className="home-hero-selector"><Link href={vehiclePath(hero)}>{hero.name}<ArrowRight aria-hidden="true" /></Link><div><button type="button" aria-label="Previous hero vehicle" onClick={() => setHeroIndex(current => (current + heroSlides.length - 1) % heroSlides.length)}><ChevronLeft aria-hidden="true" /></button><span aria-live="polite">{String(heroIndex + 1).padStart(2, "0")} / 03</span><button type="button" aria-label="Next hero vehicle" onClick={() => setHeroIndex(current => (current + 1) % heroSlides.length)}><ChevronRight aria-hidden="true" /></button></div></div></div>
        </div>
      </section>

      <section className="benefits container" aria-label="The Signet difference">{benefits.map(({ icon: Icon, title, text }) => <div key={title}><Icon aria-hidden="true" /><h2>{title}</h2><p>{text}</p></div>)}</section>

      <section id="showroom" className="showroom section-pad" aria-labelledby="showroom-title"><div className="container">
        <div className="section-heading"><div><SectionLabel lead="Japanese">Imports</SectionLabel><h2 id="showroom-title">Featured Vehicles</h2><p className="section-intro">Our current Japanese imports selection, with more Toyota, Lexus and other quality vehicles available.</p></div><div className="brand-filters" role="group" aria-label="Filter models by make">{["All", "Lexus", "Toyota"].map(value => <button type="button" key={value} className={brand === value ? "active" : ""} aria-pressed={brand === value} onClick={() => filterModels(value)}>{value === "All" ? "All makes" : value}</button>)}</div></div>
        <div className="vehicle-filter-panel"><div className="vehicle-filter-heading"><span><SlidersHorizontal aria-hidden="true" />Find the right fit</span><button type="button" className="home-inventory-reset" onClick={resetFilters}><RotateCcw aria-hidden="true" />Reset filters</button></div><VehicleFilterFields filters={filters} onChange={updateFilters} /><div className="vehicle-filter-bottom"><span>Filter by model, budget and distance travelled.</span><label>Sort by<select value={filters.sort} onChange={event => updateFilters({ sort: event.target.value as ShowroomFilters["sort"] })}><option value="featured">Featured first</option><option value="name">Model name A–Z</option></select></label></div></div>
        <p className="home-inventory-results" role="status" aria-live="polite">{rangesActive ? `${rangeListingCount} verified ${rangeListingCount === 1 ? "listing" : "listings"} in ${filtered.length} model ${filtered.length === 1 ? "range" : "ranges"}` : `${filtered.length} model ranges · ${matchingListings} Trade Me listings`} · Checked {stockSnapshot.checkedLabel}</p>
        {rangesActive && <StockSearchResults vehicles={filtered} filters={filters} />}
        {active ? !rangesActive && <div className="inventory-layout"><article id="vehicle-stage" className="featured-card" aria-labelledby="stage-title"><Link href={vehiclePath(active)} className="featured-visual" aria-label={`View ${vehicleLabel(active)} details`}><VehiclePhoto vehicle={active} sizes="(max-width: 760px) 100vw, 52vw" /><span className="featured-badge"><Star aria-hidden="true" />Featured</span></Link><div className="featured-information"><div className="featured-description"><div><h3 id="stage-title" aria-live="polite"><Link href={vehiclePath(active)}>{vehicleLabel(active)}</Link></h3><p className="vehicle-category">{active.category}</p><p>{active.description}</p></div><div className="auction-grade"><span>Auction grade</span><strong>4.5+</strong></div></div><VehicleHighlights vehicle={active} /><div className="featured-actions"><a className="button button-orange" href={active.url} target="_blank" rel="noopener noreferrer">Browse our {active.name} stock<ArrowRight aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a><Link href={`${vehiclePath(active)}#vehicle-enquiry`} className="button button-outline"><CalendarDays aria-hidden="true" />Book a Viewing</Link></div></div></article>
          <div className="model-collection"><div className="model-grid" role="group" aria-label="Explore vehicle models">{visibleModels.map(vehicle => <Link key={vehicle.name} href={vehiclePath(vehicle)} className="model-card" aria-label={`View ${vehicleLabel(vehicle)} details`}><VehiclePhoto vehicle={vehicle} sizes="(max-width: 760px) 45vw, 24vw" /><span className="model-information"><span><strong>{vehicleLabel(vehicle)}</strong><small>{vehicle.category}</small></span><span className="round-button" aria-hidden="true"><ArrowRight /></span></span><VehicleHighlights vehicle={vehicle} /></Link>)}</div>{alternatives.length > 4 && <button type="button" className="view-models" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? "Show fewer models" : `View all ${filtered.length} models`}<ArrowRight aria-hidden="true" /></button>}</div>
        </div> : <div className="home-inventory-empty"><CarFront aria-hidden="true" /><h3>No matching vehicles</h3><p>Try a wider price, year or odometer range, or clear your filters.</p><button type="button" className="button button-outline" onClick={resetFilters}>Clear filters</button></div>}
        <div className="home-showroom-link"><a className="button button-outline" href="/showroom">View all vehicles</a></div>
      </div></section>

      <section id="about" className="about-section"><div className="about-landscape" aria-hidden="true" /><div className="container about-grid"><div className="about-media"><div className="about-image"><Image src="/images/editorial/about.webp" alt="Editorial view of Japanese imports outside Signet Motors" fill sizes="(max-width: 760px) 100vw, 48vw" quality={80} /></div><div className="grade-emblem"><Laurel /><div><strong>4.5+</strong><span>Minimum<br />Auction Grade</span></div><Laurel flipped /></div></div><div className="about-copy"><SectionLabel lead="About">Signet Motors</SectionLabel><h2>Why Buyers Choose<br />Signet Motors</h2><p>Signet Motors helps New Zealand drivers find quality vehicles without the usual used-car stress. We focus on reliable Japanese imports, with transparent auction information and practical support from first search through to after-sales care.</p><ul className="about-pillars">{pillars.map(({ icon: Icon, title, text }) => <li key={title}><span className="pillar-icon"><Icon aria-hidden="true" /></span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ul><Link href="/about" className="button button-outline home-about-button">About Signet Motors<ArrowRight aria-hidden="true" /></Link></div></div></section>

      <section id="finance" className="finance-section"><div className="finance-art" aria-hidden="true"><Image src="/images/editorial/finance.webp" alt="" fill sizes="60vw" quality={80} /></div><div className="container finance-grid"><div className="finance-copy"><SectionLabel lead="UDC">Finance Limited</SectionLabel><h2>Apply for<br />Finance Online</h2><p>At Signet Motors, we recognise that buying a vehicle is an important financial commitment. That&apos;s why we offer convenient, onsite vehicle finance services, making the application process as straightforward and stress-free as possible.</p></div><FinanceCalculator onEnquire={() => router.push("/finance")} /></div></section>

      <BuyingJourney />

      <section id="faq" className="faq-section"><div className="container faq-grid"><div><SectionLabel>Questions</SectionLabel><h2>Frequently<br />Asked Questions</h2><p>Contact our team for practical help.</p><Link href="/faq" className="home-preview-page-link">Visit our FAQ page</Link></div><div className="faq-list">{faqs.map(([question, answer], index) => <details key={question} className="faq-item" open={index === 0}><summary><h3>{question}</h3><span className="faq-toggle" aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></div></section>

      <section className="search-section" aria-labelledby="search-title"><div className="container search-layout"><div><SectionLabel lead="Start">your search</SectionLabel><h2 id="search-title">Find the right Japanese car with Signet Motors</h2><p>Ready to find a quality Japanese import? Start by browsing our stock, book a viewing, or contact our team.</p></div><div className="search-actions"><a className="button button-orange" href="/showroom">Browse our stock</a><Link className="button button-outline" href="/contact?enquiry=viewing">Book a Viewing</Link></div></div></section>
      <section id="contact" className="contact-section"><div className="contact-art" aria-hidden="true"><Image src="/images/editorial/contact.webp" alt="" fill sizes="100vw" quality={80} /></div><div className="container contact-grid"><div className="contact-information"><SectionLabel lead="Glen Eden ·">Auckland</SectionLabel><h2>Your new car with Signet Motors</h2><p className="contact-intro">Looking for a reliable car? Visit Signet Motors in Glen Eden to view available vehicles, arrange for a test drive, discuss finance options or ask about delivery.</p><Link href="/contact" className="home-preview-page-link">Visit our Contact page</Link><div className="contact-details"><a href="https://www.google.com/maps/search/?api=1&query=Signet+Motors+4135+Great+North+Road+Glen+Eden" target="_blank" rel="noopener noreferrer"><MapPin aria-hidden="true" /><span>4135 Great North Road,<br />Glen Eden, Auckland 0602<span className="sr-only"> (opens in a new tab)</span></span></a><a href="tel:+6498139772"><Phone aria-hidden="true" /><span>09 813 9772</span></a><a href={`mailto:${email}`}><Mail aria-hidden="true" /><span>{email}</span></a>{whatsapp && <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>}</div></div><div className="contact-form-panel"><SectionLabel lead="Direct">Enquiry</SectionLabel><h3>Contact our team</h3><form onSubmit={submit}><div className="form-row"><label htmlFor="enquiry-name">Name<input id="enquiry-name" name="name" autoComplete="name" placeholder="Your name" maxLength={100} required /></label><label htmlFor="enquiry-phone">Phone<input id="enquiry-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" maxLength={30} /></label></div><div className="form-row"><label htmlFor="enquiry-email">Email<input id="enquiry-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label><label htmlFor="enquiry-vehicle">I’m interested in<select id="enquiry-vehicle" name="vehicle" value={selectedVehicle} onChange={event => setSelectedVehicle(event.target.value)}><option value="">Choose a vehicle or enquiry</option>{collection.map(vehicle => <option key={vehicle.name} value={vehicle.name}>{vehicleLabel(vehicle)}</option>)}<option>Finance enquiry</option><option>Delivery enquiry</option><option>General enquiry</option></select></label></div><label htmlFor="enquiry-message">Message<textarea id="enquiry-message" name="message" rows={3} placeholder="Tell us which vehicle you’d like to inspect…" maxLength={3000} /></label><div className="form-bottom"><label className="consent"><input name="consent" type="checkbox" required /><span>I agree to be contacted about my enquiry.</span></label><button className="button button-orange" type="submit">Continue to Email<ArrowRight aria-hidden="true" /></button></div><p className="form-helper">Opens your email app with your enquiry ready to send.</p><p className="form-status" role="status">{formStatus}</p></form></div></div></section>
    </main>

    <SiteFooter />
  </>;
}
