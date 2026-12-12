import Image from "next/image";
import Link from "next/link";
import { Camera, CarFront, FileCheck, MapPin, Truck, UserRound } from "lucide-react";
import SectionLabel from "./section-label";
import { FinanceEstimate } from "./finance-options";
import { pageDetails, type PageKind } from "./page-content";

const names = { finance: "Finance", "trade-ins": "Trade-ins", delivery: "Delivery", "pre-order": "Pre-order", "quality-promise": "Quality Promise", blog: "Blog" };
function Breadcrumb({ kind }: { kind: PageKind }) {
  return <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{names[kind]}</span></nav>;
}
function Actions({ kind }: { kind: PageKind }) {
  const page = pageDetails[kind];
  return <div className="masthead-actions"><Link className="button button-orange" href={page.target}>{page.action}</Link><Link className="inner-text-link" href="/#contact">Contact our team</Link></div>;
}
function Photo({ kind, className = "" }: { kind: PageKind; className?: string }) {
  const page = pageDetails[kind];
  return <div className={`masthead-photo ${className}`}><Image src={`/images/${page.image}`} alt={page.imageAlt} fill priority sizes="(max-width: 760px) 100vw, 60vw" quality={90} /><span className="masthead-photo-caption">Signet Motors<span>Glen Eden, Auckland</span></span></div>;
}
function FinanceMasthead() {
  const page = pageDetails.finance;
  return <section className="page-masthead finance-masthead" aria-labelledby="page-title"><div className="container"><Breadcrumb kind="finance" /><div className="finance-masthead-grid"><div className="masthead-copy"><SectionLabel lead="UDC">Finance</SectionLabel><h1 id="page-title">Apply for Used Car Finance in Auckland</h1><p className="masthead-intro">{page.intro}</p><Actions kind="finance" /><div className="finance-photo-ribbon"><Photo kind="finance" /><span className="finance-ribbon-label">UDC Finance Limited</span></div></div><div id="finance-options" className="finance-hero-planner"><SectionLabel lead="Calculate">Finance</SectionLabel><h2>Calculate Your Finance Options</h2><FinanceEstimate /></div></div></div></section>;
}
function TradeMasthead() {
  const page = pageDetails["trade-ins"];
  return <section className="page-masthead trade-masthead" aria-labelledby="page-title"><div className="container"><Breadcrumb kind="trade-ins" /><SectionLabel>Trade-ins</SectionLabel><div className="trade-title-row"><h1 id="page-title">Sell or Trade In <br /><em>Your Car</em> in Auckland</h1><div><p className="masthead-intro">{page.intro}</p><Actions kind="trade-ins" /></div></div><div className="trade-visual-row"><Photo kind="trade-ins" /><div className="trade-preparation"><span className="trade-photo-count"><Camera aria-hidden="true" /><strong>4-5</strong><span>Vehicle photos</span></span><ol>{[[CarFront, "Your vehicle", "Make, model, year and odometer"], [Camera, "Vehicle photos", "Front, rear, sides and interior"], [UserRound, "Your details", "Name, email and phone"]].map(([Icon, title, text], index) => { const Symbol = Icon as typeof CarFront; return <li key={String(title)}><span className="trade-prep-number">0{index + 1}</span><Symbol aria-hidden="true" /><div><strong>{String(title)}</strong><p>{String(text)}</p></div></li>; })}</ol></div></div></div></section>;
}
function DeliveryNetwork() {
  return <div className="delivery-network" aria-label="Delivery enquiries from Auckland to locations across New Zealand"><div className="delivery-origin"><MapPin aria-hidden="true" /><span>From</span><strong>Auckland</strong></div><svg viewBox="0 0 500 270" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d="M36 135H145C250 135 250 45 350 45H465M145 135H465M145 135C250 135 250 225 350 225H465" className="delivery-road-base" /><path d="M36 135H145C250 135 250 45 350 45H465M145 135H465M145 135C250 135 250 225 350 225H465" className="delivery-road-trace" /><circle cx="36" cy="135" r="8" fill="#df5b0b" /><circle cx="465" cy="45" r="7" fill="#2d762c" /><circle cx="465" cy="135" r="7" fill="#2d762c" /><circle cx="465" cy="225" r="7" fill="#2d762c" /></svg><div className="delivery-destinations"><span>Hamilton</span><span>Wellington</span><span>Christchurch</span></div><p className="delivery-network-note"><Truck aria-hidden="true" />NZ-Wide Vehicle Delivery</p></div>;
}
function DeliveryMasthead() {
  const page = pageDetails.delivery;
  return <section className="page-masthead delivery-masthead" aria-labelledby="page-title"><div className="container"><Breadcrumb kind="delivery" /><div className="delivery-title-row"><div><SectionLabel lead="Auckland">to NZ-wide</SectionLabel><h1 id="page-title">NZ-Wide <br /><em>Vehicle Delivery</em></h1></div><div><p className="masthead-intro">{page.intro}</p><Actions kind="delivery" /></div></div><div className="delivery-panorama"><div className="delivery-landscape" aria-hidden="true"><Image src="/images/editorial/landscape.webp" alt="" fill sizes="100vw" /></div><Photo kind="delivery" /><DeliveryNetwork /></div></div></section>;
}
function PreOrderMasthead() {
  const page = pageDetails["pre-order"];
  return <section className="page-masthead preorder-masthead" aria-labelledby="page-title"><div className="container"><Breadcrumb kind="pre-order" /><div className="preorder-title"><SectionLabel lead="From">Japan</SectionLabel><h1 id="page-title">Pre-Order Your Next Car <br /><em>From Japan</em></h1><p className="masthead-intro">{page.intro}</p><Actions kind="pre-order" /></div><div className="wishlist-board"><span className="wishlist-outline" aria-hidden="true">JAPAN</span><div className="wishlist-side wishlist-left"><Image src="/images/20260420_115202.webp" alt="Lexus NX 2428 at Signet Motors" fill priority sizes="(max-width: 760px) 32vw, 27vw" /><span>Lexus NX</span></div><div className="wishlist-main"><Image src="/images/toyota-c-hr.webp" alt="Toyota C-HR at Signet Motors" fill priority sizes="(max-width: 760px) 66vw, 45vw" quality={90} /><span>Toyota C-HR</span></div><div className="wishlist-side wishlist-right"><Image src="/images/IMG_9182.webp" alt="Toyota Alphard at Signet Motors" fill priority sizes="(max-width: 760px) 32vw, 27vw" /><span>Toyota Alphard</span></div></div><div className="wishlist-fields" aria-label="Your wish list"><span>Make</span><span>Model</span><span>Year</span><span>Mileage</span><span>Specification</span><span>Budget</span></div></div></section>;
}
function QualityMasthead() {
  const page = pageDetails["quality-promise"];
  return <section className="page-masthead quality-masthead" aria-labelledby="page-title"><div className="container"><Breadcrumb kind="quality-promise" /><div className="quality-title-row"><div><SectionLabel lead="The Signet">Difference</SectionLabel><h1 id="page-title">Quality Used Cars in Auckland <em>and Across NZ</em></h1></div><div><p className="masthead-intro">{page.intro}</p><Actions kind="quality-promise" /></div></div><div className="quality-proof"><Photo kind="quality-promise" /><div className="quality-signature"><FileCheck aria-hidden="true" /><span>Japanese Auction Grade</span><strong>4.5<span>+</span></strong><p>Minimum Auction Grade</p><div>Toyota<span aria-hidden="true">/</span>Lexus</div></div></div></div></section>;
}
function BlogMasthead() {
  return <section className="page-masthead blog-masthead journal-masthead" aria-labelledby="page-title"><div className="container"><Breadcrumb kind="blog" /><div className="journal-masthead-row"><div className="journal-masthead-brand"><span>THE SIGNET MOTORS</span><h1 id="page-title">Blog</h1></div><div className="journal-masthead-note"><span>JAPANESE IMPORTS</span><p>Glen Eden,<br /><em>Auckland.</em></p></div><a href="#guide-chapters" className="journal-masthead-link">Explore the guide</a></div></div></section>;
}
export default function PageMasthead({ kind }: { kind: PageKind }) {
  switch (kind) { case "finance": return <FinanceMasthead />; case "trade-ins": return <TradeMasthead />; case "delivery": return <DeliveryMasthead />; case "pre-order": return <PreOrderMasthead />; case "quality-promise": return <QualityMasthead />; case "blog": return <BlogMasthead />; }
}
