"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ComponentProps } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { vehicles, vehiclePath } from "./vehicles";
import { stockSnapshot } from "./stock-snapshot";

const links = [["Finance", "/finance"], ["Trade-ins", "/trade-ins"], ["Quality Promise", "/quality-promise"], ["Blog", "/blog"], ["Contact", "/contact"]];
const extraLinks = [["About us", "/about"], ["Buying process", "/process"], ["NZ-wide delivery", "/delivery"], ["Pre-order from Japan", "/pre-order"], ["FAQs", "/faq"]];
const otherMakes = [
  { name: "BMW", slug: "bmw", models: "116i" },
  { name: "Mazda", slug: "mazda", models: "Atenza" },
  { name: "Mercedes-Benz", slug: "mercedes-benz", models: "G 500, GLE 43, SL 500" },
  { name: "Nissan", slug: "nissan", models: "Primera, X-Trail" },
  { name: "Porsche", slug: "porsche", models: "Boxster" },
];
const makeStockUrl = (make: string) => `https://www.trademe.co.nz/a/motors/cars/${make}/search?search_string=signet`;

export default function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const close = () => {
    setOpen(false);
    header.current?.querySelectorAll<HTMLDetailsElement>("details").forEach(menu => { menu.open = false; });
  };

  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const expanded = header.current?.querySelector<HTMLDetailsElement>("details[open]");
      const mobile = header.current?.querySelector('.dealer-menu-toggle[aria-expanded="true"]');
      if (!expanded && !mobile) return;
      close();
      if (expanded) expanded.querySelector("summary")?.focus();
      else header.current?.querySelector<HTMLButtonElement>(".dealer-menu-toggle")?.focus();
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    return () => { document.removeEventListener("keydown", escape); document.removeEventListener("pointerdown", outside); };
  }, []);

  const navLink = ([label, href]: string[]) => <Link key={href} href={href} onClick={close} aria-current={path === href ? "page" : href !== "/" && path.startsWith(`${href}/`) ? "location" : undefined}>{label}</Link>;
  const menuInteraction = (mobile: boolean): Pick<ComponentProps<"details">, "onPointerEnter" | "onPointerLeave" | "onBlur"> => ({
    onPointerEnter: event => {
      if (mobile || event.pointerType !== "mouse" || !window.matchMedia("(hover: hover)").matches) return;
      header.current?.querySelectorAll<HTMLDetailsElement>(".dealer-desktop-nav details").forEach(menu => { if (menu !== event.currentTarget) menu.open = false; });
      event.currentTarget.open = true;
    },
    onPointerLeave: event => { if (!mobile && event.pointerType === "mouse" && !event.currentTarget.contains(document.activeElement)) event.currentTarget.open = false; },
    onBlur: event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) event.currentTarget.open = false; },
  });
  const extrasMenu = (mobile = false) => <details className={mobile ? "compact-mobile-extras" : "dealer-model-menu compact-extras-menu"} {...menuInteraction(mobile)}><summary aria-current={extraLinks.some(([, href]) => path === href) ? "location" : undefined}>Extras<ChevronDown className="compact-dropdown-arrow" aria-hidden="true" /></summary><div className="compact-extras-dropdown">{extraLinks.map(navLink)}</div></details>;
  const vehicleMenu = (mobile = false) => <details
    className={mobile ? "compact-mobile-vehicles" : "dealer-model-menu compact-vehicles-menu"}
    {...menuInteraction(mobile)}
  ><summary aria-current={path.startsWith("/showroom") ? "location" : undefined}>Vehicles<ChevronDown className="compact-dropdown-arrow" aria-hidden="true" /></summary><div className={mobile ? "dealer-mobile-models" : "dealer-model-dropdown"}><Link className="compact-all-vehicles" href="/showroom" onClick={close}>Browse all vehicles<ArrowRight aria-hidden="true" /></Link>{(["Toyota", "Lexus"] as const).map(make => <div key={make}><strong>{make}</strong>{vehicles.filter(vehicle => vehicle.brand === make).map(vehicle => <Link href={vehiclePath(vehicle)} key={vehicle.name} onClick={close} aria-current={path === vehiclePath(vehicle) ? "page" : undefined}>{vehicle.name}</Link>)}<a className="compact-more-stock" href={makeStockUrl(make.toLowerCase())} target="_blank" rel="noopener noreferrer" onClick={close}>More {make} stock<ArrowUpRight aria-hidden="true" /><span className="sr-only"> on Trade Me (opens in a new tab)</span></a></div>)}<div className="compact-other-makes"><strong>More makes</strong>{otherMakes.map(make => <a key={make.slug} href={makeStockUrl(make.slug)} target="_blank" rel="noopener noreferrer" onClick={close}><span>{make.name}<small>{make.models}</small></span><ArrowUpRight aria-hidden="true" /><span className="sr-only"> on Trade Me (opens in a new tab)</span></a>)}<a className="compact-more-stock" href={stockSnapshot.dealerUrl} target="_blank" rel="noopener noreferrer" onClick={close}>Full dealer inventory<ArrowUpRight aria-hidden="true" /><span className="sr-only"> on Trade Me (opens in a new tab)</span></a></div></div></details>;

  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <header ref={header} className="dealer-header compact-header" id="top">
      <div className="container compact-header-inner">
        <div className="compact-brand"><Link href="/" className="dealer-logo" aria-label="Signet Motors home" onClick={close}><Image src="/images/signet-logo.png" alt="Signet Motors" width={220} height={83} priority /></Link></div>
        <nav className="dealer-desktop-nav" aria-label="Primary navigation">{navLink(["Home", "/"])}{vehicleMenu()}{links.slice(0, 2).map(navLink)}{extrasMenu()}{links.slice(2).map(navLink)}</nav>
        <div className="compact-header-actions"><a className="compact-phone" href="tel:+6498139772"><Phone aria-hidden="true" /><span>09 813 9772</span></a><Link href="/contact?enquiry=viewing" className="button compact-booking-link" onClick={close}>Book a Viewing</Link></div>
        <button type="button" className="dealer-menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="dealer-mobile-nav" onClick={() => setOpen(!open)}>{open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
      </div>
      <nav id="dealer-mobile-nav" className={`dealer-mobile-nav ${open ? "is-open" : ""}`} aria-label="Mobile navigation">{navLink(["Home", "/"])}{vehicleMenu(true)}{links.slice(0, 2).map(navLink)}{extrasMenu(true)}{links.slice(2).map(navLink)}<a className="compact-mobile-phone" href="tel:+6498139772"><Phone aria-hidden="true" />09 813 9772</a><Link href="/contact?enquiry=viewing" className="button compact-booking-link compact-mobile-booking" onClick={close}>Book a Viewing</Link></nav>
    </header>
  </>;
}
