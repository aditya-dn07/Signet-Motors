import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Truck } from "lucide-react";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";
import VehicleCatalogue from "./vehicle-catalogue";
import { defaultShowroomFilters, type ShowroomFilters } from "./showroom-models";

export default function Showroom({ initialFilters = defaultShowroomFilters }: { initialFilters?: ShowroomFilters }) {
  return <><SiteHeader /><main id="main" className="dealer-vehicles-page"><section className="dealer-vehicles-masthead"><div className="container"><nav className="dealer-breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Vehicles</span></nav><div><div><span className="dealer-kicker">HANDPICKED IN JAPAN. READY FOR NEW ZEALAND.</span><h1>Find your next<br /><em>great drive.</em></h1></div><div><p>Explore 15 individual Toyota and Lexus vehicles.<br />Your next chapter starts with the right car.</p><span><ShieldCheck aria-hidden="true" />Dealer warranty<Truck aria-hidden="true" />NZ-wide delivery</span></div></div></div></section><VehicleCatalogue key={JSON.stringify(initialFilters)} initialFilters={initialFilters} /><section className="dealer-help-band"><div className="container"><div><h2>A little help finding the one?</h2><p>Tell us what you’re looking for. We’ll take it from there.</p></div><Link className="button dealer-primary" href="/contact">Talk to our team<ArrowUpRight aria-hidden="true" /></Link></div></section></main><SiteFooter /></>;
}
