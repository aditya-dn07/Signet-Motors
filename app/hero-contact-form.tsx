"use client";

import { ArrowRight } from "lucide-react";
import type { FormEvent } from "react";
import { stockVehicles as vehicles } from "./stock-vehicles";

export default function HeroContactForm({ onSubmit, status }: { onSubmit: (event: FormEvent<HTMLFormElement>) => void; status: string }) {
  return <form name="hero-enquiry" className="hero-contact-form" aria-labelledby="hero-contact-title" onSubmit={onSubmit}>
    <span className="dealer-kicker">LET’S FIND YOUR NEXT CAR</span>
    <h2 id="hero-contact-title">How can we help?</h2>
    <p className="hero-contact-intro">Ask about a vehicle, finance or a viewing.</p>
    <div className="hero-contact-row"><label htmlFor="hero-contact-name">Name<input id="hero-contact-name" name="name" autoComplete="name" placeholder="Your name" maxLength={100} required /></label><label htmlFor="hero-contact-phone">Phone<input id="hero-contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your phone" maxLength={30} /></label></div>
    <div className="hero-contact-row"><label htmlFor="hero-contact-email">Email<input id="hero-contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required /></label><label htmlFor="hero-contact-vehicle">I’m interested in<select id="hero-contact-vehicle" name="vehicle" defaultValue=""><option value="">General enquiry</option>{vehicles.map(vehicle => <option key={vehicle.name}>{vehicle.name}</option>)}<option>Finance enquiry</option><option>Book a viewing</option><option>Delivery enquiry</option></select></label></div>
    <label htmlFor="hero-contact-message">Message<textarea id="hero-contact-message" name="message" placeholder="Tell us how we can help…" rows={3} maxLength={3000} required /></label>
    <button className="button dealer-primary" type="submit">Submit<ArrowRight aria-hidden="true" /></button>
    <p className="hero-contact-helper">Opens your email app with your enquiry ready to send.</p>
    {status && <p className="hero-contact-status" role="status">{status}</p>}
  </form>;
}
