"use client";
import Image from "next/image";
import { MapPin } from "lucide-react";
const email = "signetnz2011@gmail.com";
const footerLinks = [["Showroom","/showroom"],["Finance","/finance"],["Trade-ins","/trade-ins"],["Delivery","/delivery"],["Pre-order","/pre-order"],["Quality Promise","/quality-promise"],["Blog","/blog"]];
function SocialIcon({ name }: { name: "facebook" | "instagram" | "tiktok" | "youtube" }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
    {name === "facebook" && <path d="M13.5 21V12.5H16L16.5 9.5H13.5V8C13.5 7 14 6.5 15 6.5H16.5V3.8C15.8 3.6 15 3.5 14 3.5C11.5 3.5 10 5 10 7.7V9.5H7.5V12.5H10V21Z" fill="currentColor" stroke="none" />}
    {name === "instagram" && <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></>}
    {name === "tiktok" && <path d="M16.7 2h-3.3v13.2a2.8 2.8 0 1 1-2.4-2.8V9.1a6.1 6.1 0 1 0 5.7 6.1V8.5a8 8 0 0 0 4.6 1.5V6.7A4.7 4.7 0 0 1 16.7 2Z" fill="currentColor" stroke="none" />}
    {name === "youtube" && <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="M10 9L16 12L10 15Z" fill="currentColor" stroke="none" /></>}
  </svg>;
}


export default function SiteFooter({onEnquire}: {onEnquire?: () => void}) { return (
    <footer className="site-footer">
      <div className="container site-footer-main">
        <div className="site-footer-brand">
          <a href="/" aria-label="Signet Motors home"><Image src="/images/signet-logo.png" alt="Signet Motors" width={190} height={72} /></a>
          <h2>Home of<br />Quality Cars</h2>
          <p>Japanese imports<br />Glen Eden, Auckland</p>
          {onEnquire ? <button type="button" className="button button-orange" onClick={onEnquire}>Book a Viewing</button> : <a className="button button-orange" href="/#contact">Book a Viewing</a>}
        </div>
        <nav className="site-footer-explore" aria-label="Footer navigation">
          <h3>Explore</h3>
          {footerLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <a href="/#contact">Contact</a>
        </nav>
        <div className="site-footer-visit">
          <h3>Visit Our Showroom</h3>
          <address>4135 Great North Road,<br />Glen Eden,<br />Auckland 0602</address>
          <a className="site-footer-directions" href="https://www.google.com/maps/search/?api=1&query=Signet+Motors+4135+Great+North+Road+Glen+Eden" target="_blank" rel="noopener noreferrer"><MapPin aria-hidden="true" />Get directions<span className="sr-only"> (opens in a new tab)</span></a>
          <a className="site-footer-hours" href="https://goo.gl/maps/KspusGV5eFL1jsXj9" target="_blank" rel="noopener noreferrer">View opening hours on Google<span className="sr-only"> (opens in a new tab)</span></a>
        </div>
        <div className="site-footer-connect">
          <h3>Get In Touch</h3>
          <a className="site-footer-phone" href="tel:+6498139772">09 813 9772</a>
          <a className="site-footer-email" href={`mailto:${email}`}>{email}</a>
          <nav className="site-footer-socials" aria-label="Social media">
            <a href="https://www.facebook.com/SignetMotors/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><SocialIcon name="facebook" /></a>
            <a href="https://www.instagram.com/signetmotors" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><SocialIcon name="instagram" /></a>
            <a href="https://www.tiktok.com/@signet_motors" target="_blank" rel="noopener noreferrer" aria-label="TikTok"><SocialIcon name="tiktok" /></a>
            <a href="https://www.youtube.com/@signet_motors/shorts" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><SocialIcon name="youtube" /></a>
          </nav>
        </div>
      </div>
      <div className="container site-footer-bottom"><p>© {new Date().getFullYear()} Signet Motors. All rights reserved.</p><div className="footer-legal"><a href="/finance#loan-terms">Loan Terms</a><a href="https://signetmotors.co.nz/privacy/" target="_blank" rel="noopener noreferrer">Privacy<span className="sr-only"> (opens in a new tab)</span></a></div><a href="#top">Back to top</a></div>
    </footer>
); }
