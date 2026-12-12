"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";

const links = [["Showroom", "/showroom"], ["Finance", "/finance"], ["Trade-ins", "/trade-ins"], ["Quality Promise", "/quality-promise"], ["Blog", "/blog"]];
const extras = [["NZ-Wide Delivery", "/delivery"], ["Pre-order From Japan", "/pre-order"]];

export default function SiteHeader({ onEnquire }: { onEnquire?: () => void }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const dropdown = useRef<HTMLDetailsElement>(null);
  const close = () => { setOpen(false); if (dropdown.current) dropdown.current.open = false; };
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const isDropdown = !!dropdown.current?.open;
      if (!isDropdown && !document.getElementById("mobile-navigation")?.classList.contains("is-open")) return;
      close();
      if (isDropdown) dropdown.current?.querySelector("summary")?.focus();
      else document.querySelector<HTMLButtonElement>(".menu-button")?.focus();
    };
    const outside = (event: PointerEvent) => { if (dropdown.current && !dropdown.current.contains(event.target as Node)) dropdown.current.open = false; };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    return () => { document.removeEventListener("keydown", escape); document.removeEventListener("pointerdown", outside); };
  }, []);
  const navLink = ([label, href]: string[]) => <Link key={href} href={href} onClick={close} aria-current={path === href ? "page" : path.startsWith(`${href}/`) ? "location" : undefined}>{label}</Link>;
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="site-header" id="top"><div className="container header-inner">
      <Link href="/" className="brand-logo" aria-label="Signet Motors home" onClick={close}><Image src="/images/signet-logo.png" alt="Signet Motors" width={180} height={68} priority /><span>Glen Eden<br />Auckland</span></Link>
      <nav className="desktop-navigation" aria-label="Primary navigation">
        {links.slice(0, 3).map(navLink)}
        <details className="extras-menu" ref={dropdown}><summary>Extras</summary><div>{extras.map(navLink)}</div></details>
        {links.slice(3).map(navLink)}
      </nav>
      <div className="header-actions"><a className="header-phone" href="tel:+6498139772"><Phone aria-hidden="true" />09 813 9772</a>{onEnquire ? <button type="button" className="button button-orange header-book" onClick={() => { close(); onEnquire(); }}>Book a Viewing<ArrowRight aria-hidden="true" /></button> : <Link href="/#contact" className="button button-orange header-book" onClick={close}>Book a Viewing<ArrowRight aria-hidden="true" /></Link>}<button type="button" className="menu-button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button></div>
    </div><nav id="mobile-navigation" className={`mobile-navigation ${open ? "is-open" : ""}`} aria-label="Mobile navigation">{links.slice(0, 3).map(navLink)}<span className="mobile-menu-group">Extras</span>{extras.map(navLink)}{links.slice(3).map(navLink)}<Link href="/#contact" onClick={close}>Contact</Link></nav></header>
  </>;
}
