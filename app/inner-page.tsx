import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Banknote, CarFront, FileCheck, MapPin, ShieldCheck, Ship, Truck, Wrench } from "lucide-react";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";
import SectionLabel from "./section-label";
import EnquiryForm from "./enquiry-form";
import FinanceOptions from "./finance-options";
import PageMasthead from "./page-mastheads";
import ServiceJourney from "./service-journey";
import BlogJournal from "./blog-journal";
import { pageDetails, financeCopy, insuranceCopy, tradeCopy, preOrderCopy, targetedCopy, deliveryCopy, deliveryCostCopy, remoteCopy, deliverySteps, preOrderSteps, tradeSteps, qualityCopy, qualityChecks, preparationCopy, preparationItems, grades, type PageKind } from "./page-content";

export function pageMetadata(kind: PageKind): Metadata {
  const page = pageDetails[kind];
  return { title: `${page.title} | Signet Motors`, description: page.intro, alternates: { canonical: `/${kind}` }, openGraph: { title: `${page.title} | Signet Motors`, description: page.intro, url: `/${kind}`, images: [{ url: `/images/${page.image}`, alt: page.imageAlt }] } };
}
export function PageShell({ children, kind = "article" }: { children: ReactNode; kind?: PageKind | "article" }) {
  return <><SiteHeader /><main id="main" className={`inner-main experience experience-${kind}`}>{children}</main><SiteFooter /></>;
}
function Paragraphs({ copy }: { copy: string[] }) { return <>{copy.map(text => <p key={text}>{text}</p>)}</>; }
export function ProcessLine({ title, steps, kind }: { title: string; steps: string[][]; kind: "trade" | "delivery" | "preorder" }) {
  return <ServiceJourney title={title} steps={steps} kind={kind} />;
}
function EndNote() {
  return <section className="inner-end-note"><div className="container"><div><SectionLabel lead="Start">your search</SectionLabel><h2>Find the right Japanese car with Signet Motors</h2></div><Link href="/contact" className="button button-orange">Contact our team</Link></div></section>;
}
function FinancePage() {
  return <><section className="inner-section finance-copy-section"><div className="container finance-overview"><div><SectionLabel lead="Flexible">Car Finance</SectionLabel><h2>Flexible Car Finance</h2></div><div className="editorial-copy"><Paragraphs copy={financeCopy} /></div></div></section><FinanceOptions />
    <section className="inner-section insurance-section"><div className="container insurance-layout"><ShieldCheck aria-hidden="true" /><div className="editorial-copy"><SectionLabel>Insurance</SectionLabel><h2>Insurance Options</h2><p>{insuranceCopy}</p><p>For further information, please refer to our <a href="/loan-terms">Loan Application Terms and Conditions</a>.</p></div></div></section>
    <section className="inner-section finance-terms-link"><div className="container insurance-layout"><FileCheck aria-hidden="true" /><div className="editorial-copy"><SectionLabel lead="Finance">Information</SectionLabel><h2>Loan Application Terms &amp; Conditions</h2><Link href="/loan-terms" className="button button-outline">Read Loan Terms</Link></div></div></section></>;

}
function TradePage() {
  return <><section className="inner-section trade-valuation-section"><div className="container editorial-layout"><div className="editorial-copy"><SectionLabel>Valuation</SectionLabel><h2>Get a Trade-In Valuation for Your Car</h2><Paragraphs copy={tradeCopy} /></div><div id="valuation"><p className="form-introduction">Complete the form with your contact details, vehicle make, model, year, odometer, registration, condition and 4-5 current photos.</p><EnquiryForm kind="trade-ins" /></div></div></section><ProcessLine title="How the Trade-In Process Works" steps={tradeSteps} kind="trade" /></>;
}
function DeliveryPage() {
  return <><section className="inner-section delivery-introduction delivery-editorial" id="delivery-across-nz"><div className="container"><div className="delivery-editorial-photo"><Image src="/images/editorial/finance.webp" alt="Toyota Alphard on a New Zealand road" fill sizes="(max-width: 760px) 90vw, 40vw" /><span><MapPin />Auckland <i /> New Zealand</span></div><div className="editorial-copy"><SectionLabel lead="NZ">Wide</SectionLabel><h2>Delivery from Auckland to anywhere in New Zealand</h2><Paragraphs copy={deliveryCopy} /><Link href="#delivery-quote" className="button button-orange">Request Delivery Quote</Link></div></div></section><ProcessLine title="How NZ-wide delivery works" steps={deliverySteps} kind="delivery" />
    <section className="inner-section delivery-quote-section"><div className="container editorial-layout"><div className="editorial-copy"><SectionLabel lead="Before">Delivery</SectionLabel><h2>What to check before delivery</h2><p>Before confirming your vehicle and transport, make sure you have:</p><ul className="prepared-list">{["Confirmed the vehicle and stock number", "Asked about auction grade and available documentation", "Confirmed finance or payment arrangements", "Reviewed the Trade Me listing and vehicle details", "Discussed an independent inspection if required", "Asked about delivery timing and cost"].map(text => <li key={text}><FileCheck aria-hidden="true" /><span>{text}</span></li>)}</ul><h3 className="editorial-subtitle">Support for buyers outside of Auckland</h3><p>{remoteCopy}</p></div><div id="delivery-quote"><div className="editorial-copy form-introduction"><SectionLabel lead="At">Cost</SectionLabel><h2>At-cost delivery, quoted before you commit</h2><Paragraphs copy={deliveryCostCopy} /></div><EnquiryForm kind="delivery" /></div></div></section></>;
}
function PreOrderPage() {
  return <><section className="inner-section preorder-enquiry-section"><div className="container editorial-layout"><div className="editorial-copy"><SectionLabel lead="Your">Requirements</SectionLabel><h2>Tell us about your dream car</h2><Paragraphs copy={preOrderCopy} /></div><div id="pre-order-enquiry"><EnquiryForm kind="pre-order" /></div></div></section><section className="inner-section targeted-story" id="targeted-search"><div className="container"><header><SectionLabel>Pre-order</SectionLabel><h2>A More Targeted Way to Find Your Next Car</h2><p className="targeted-lead">{targetedCopy[0]}</p></header><div className="targeted-story-spread"><figure><div className="targeted-photo"><Image src="/images/20260614_111537.webp" alt="Lexus LS at Signet Motors" fill sizes="(max-width: 760px) 90vw, 52vw" /></div><figcaption><span>JAPANESE IMPORTS</span><span>Make. Model. Specification.</span></figcaption></figure><div className="editorial-copy">{targetedCopy.slice(1).map((text,index)=><div className="targeted-note" key={text}><span aria-hidden="true">0{index+1}</span><p>{text}</p></div>)}</div></div></div></section><ProcessLine title="How the Pre-Order Process Works" steps={preOrderSteps} kind="preorder" /><section className="inner-section nationwide-story" id="imports-across-nz"><div className="container"><div className="editorial-copy"><SectionLabel lead="NZ">Wide</SectionLabel><h2>Japanese Car Imports Across New Zealand</h2><p>Whether you are based in Auckland or buying from another part of New Zealand, our team can assist with vehicle information and delivery arrangements.</p><Link className="inner-text-link" href="/delivery">NZ-Wide Vehicle Delivery</Link></div><div className="nationwide-landscape"><Image src="/images/editorial/landscape.webp" alt="Rolling hills in New Zealand" fill sizes="(max-width: 760px) 90vw, 50vw" /><span><MapPin />New Zealand</span></div></div></section></>;
}
function QualityPage() {
  return <><section className="inner-section quality-standards-section"><div className="container"><div className="editorial-layout"><div><SectionLabel lead="Vehicle">Quality</SectionLabel><h2>What Makes a Quality Used Car?</h2></div><div className="editorial-copy"><p>A quality used car should offer a suitable balance of condition, history and value. Photographs and price alone cannot tell you everything about a vehicle.</p></div></div><dl className="quality-factors">{qualityChecks.map(([title, body]) => <div key={title}><dt>{title}</dt>{body && <dd>{body}</dd>}</div>)}</dl></div></section>
    <section className="inner-section targeted-section"><div className="container editorial-layout"><div className="editorial-copy"><SectionLabel lead="Japanese">Imports</SectionLabel><h2>How We Select High-Grade Used Cars in NZ</h2><Paragraphs copy={qualityCopy} /><span className="quality-grade-stat">4.5+<span>Minimum Auction Grade</span></span></div><div className="grade-table-wrap"><table className="grade-table"><caption>Understanding Japanese Auction Grades</caption><thead><tr><th scope="col">Auction grade</th><th scope="col">General indication</th></tr></thead><tbody>{grades.map(([grade, meaning]) => <tr key={grade} className={grade === "4.5" ? "our-grade" : undefined}><th scope="row">{grade}</th><td>{meaning}</td></tr>)}</tbody></table><p>Auction grading can vary between auction houses. A grade does not guarantee that a vehicle is fault-free, so consider the original auction sheet and any available inspection information.</p></div></div></section>
    <section className="inner-section"><div className="container editorial-layout"><div className="editorial-copy"><SectionLabel lead="Vehicle">Preparation</SectionLabel><h2>Quality Checks and What&apos;s Included</h2><p>{preparationCopy}</p><p>Signet Motors package includes:</p><ul className="prepared-list">{preparationItems.map((item, index) => { const Icon = index === 2 ? Wrench : ShieldCheck; return <li key={item}><Icon aria-hidden="true" /><span>{item}</span></li>; })}</ul></div><div className="quality-photo"><Image src="/images/20261123_140117.webp" alt="Toyota Harrier 2766 outside Signet Motors" fill sizes="(max-width: 760px) 100vw, 48vw" /></div></div></section>
    <section className="inner-section services-editorial" id="customer-services"><div className="container"><header><SectionLabel lead="Customer">Services</SectionLabel><h2>Quality Used Car Services in NZ</h2></header><div className="services-spread"><div className="services-photograph"><Image src="/images/editorial/about.webp" alt="Japanese imports lined up at Signet Motors" fill sizes="(max-width: 760px) 90vw, 35vw" /><span>Signet Motors<small>Glen Eden, Auckland</small></span></div><div className="services-directory">{[
{text:"Used Car Finance",href:"/finance",Icon:Banknote,body:"Discuss finance options."},
{text:"Trade-In and Vehicle Selling",href:"/trade-ins",Icon:CarFront,body:"Enquire about selling your current vehicle or discussing a trade-in towards another car."},
{text:"NZ-Wide Vehicle Delivery",href:"/delivery",Icon:Truck,body:"Ask about delivery arrangements and costs for your location. Delivery is arranged at the customer’s cost."},
{text:"Pre-Order From Japan",href:"/pre-order",Icon:Ship,body:"If your preferred vehicle is unavailable, submit your requirements, including model, year, budget and mileage, for a discussion about possible options."}
].map(({text,href,Icon,body},index)=><Link key={href} href={href}><span className="service-directory-icon"><Icon aria-hidden="true" /></span><div><span className="service-directory-index">0{index+1}</span><h3>{text}</h3><p>{body}</p></div><span className="service-link-mark" aria-hidden="true">+</span></Link>)}</div></div></div></section></>;
}
function BlogPage() { return <BlogJournal />; }
export default function InnerPage({ kind }: { kind: PageKind }) {
  const content = { finance: <FinancePage />, "trade-ins": <TradePage />, delivery: <DeliveryPage />, "pre-order": <PreOrderPage />, "quality-promise": <QualityPage />, blog: <BlogPage /> };
  const breadcrumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://signetmotors.co.nz/" }, { "@type": "ListItem", position: 2, name: pageDetails[kind].title, item: `https://signetmotors.co.nz/${kind}` }] };
  return <PageShell kind={kind}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} /><PageMasthead kind={kind} />{content[kind]}{kind !== "blog" && <EndNote />}</PageShell>;
}
