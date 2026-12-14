import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUp, Mail, MapPin, Phone } from "lucide-react";
function SocialIcon({ name }: { name: "facebook" | "instagram" | "tiktok" | "youtube" }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
    {name === "facebook" && <path d="M13.5 21V12.5H16L16.5 9.5H13.5V8C13.5 7 14 6.5 15 6.5H16.5V3.8C15.8 3.6 15 3.5 14 3.5C11.5 3.5 10 5 10 7.7V9.5H7.5V12.5H10V21Z" fill="currentColor" stroke="none" />}
    {name === "instagram" && <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></>}
    {name === "tiktok" && <path d="M16.7 2h-3.3v13.2a2.8 2.8 0 1 1-2.4-2.8V9.1a6.1 6.1 0 1 0 5.7 6.1V8.5a8 8 0 0 0 4.6 1.5V6.7A4.7 4.7 0 0 1 16.7 2Z" fill="currentColor" stroke="none" />}
    {name === "youtube" && <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="M10 9L16 12L10 15Z" fill="currentColor" stroke="none" /></>}
  </svg>;
}


export default function SiteFooter() {
  return <footer className="dealer-footer"><div className="container">
    <div className="dealer-footer-grid"><div className="dealer-footer-brand"><Link href="/" aria-label="Signet Motors home"><Image src="/images/signet-logo.png" alt="Signet Motors" width={200} height={76} /></Link><p>Quality Japanese imports.<br />Honest advice. A better drive.</p><nav className="dealer-footer-socials" aria-label="Social media"><a href="https://www.facebook.com/SignetMotors/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><SocialIcon name="facebook" /></a><a href="https://www.instagram.com/signetmotors" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><SocialIcon name="instagram" /></a><a href="https://www.tiktok.com/@signet_motors" target="_blank" rel="noopener noreferrer" aria-label="TikTok"><SocialIcon name="tiktok" /></a><a href="https://www.youtube.com/@signet_motors/shorts" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><SocialIcon name="youtube" /></a></nav></div>
      <nav className="dealer-footer-links" aria-label="Explore Signet"><h3>Explore</h3>{[["Vehicles", "/showroom"], ["Finance", "/finance"], ["Trade-ins", "/trade-ins"], ["About us", "/about"], ["Our journal", "/blog"], ["Contact", "/contact"]].map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
      <nav className="dealer-footer-links" aria-label="Buying support"><h3>Here to help</h3>{[["Quality Promise", "/quality-promise"], ["Buying process", "/process"], ["NZ-wide delivery", "/delivery"], ["Pre-order from Japan", "/pre-order"], ["Frequently asked questions", "/faq"]].map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
      <div className="dealer-footer-contact"><h3>Come say hello</h3><a href="https://www.google.com/maps/search/?api=1&query=Signet+Motors+4135+Great+North+Road+Glen+Eden" target="_blank" rel="noopener noreferrer"><MapPin aria-hidden="true" /><address>4135 Great North Road,<br />Glen Eden, Auckland 0602</address></a><a href="tel:+6498139772"><Phone aria-hidden="true" />09 813 9772</a><a href="mailto:signetnz2011@gmail.com"><Mail aria-hidden="true" />signetnz2011@gmail.com</a><a href="https://goo.gl/maps/KspusGV5eFL1jsXj9" target="_blank" rel="noopener noreferrer" className="dealer-footer-hours">Directions &amp; opening hours<ArrowRight aria-hidden="true" /></a></div>
    </div>
    <div className="dealer-footer-bottom"><p>© {new Date().getFullYear()} Signet Motors. All rights reserved.</p><nav aria-label="Legal"><Link href="/privacy">Privacy Policy</Link><Link href="/loan-terms">Loan Terms</Link></nav><a href="#top">Back to top<ArrowUp aria-hidden="true" /></a></div>
  </div></footer>;
}
