"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { vehicles, vehicleLabel } from "./vehicles";
import { enquiryTypes, type ContactIntent } from "./site-information";

export default function ContactForm({ initialIntent = "general", initialVehicle = "" }: { initialIntent?: ContactIntent; initialVehicle?: string }) {
  const [status, setStatus] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const intent = enquiryTypes[data.get("intent") as ContactIntent];
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone") || "Not provided"}\nEnquiry: ${intent}\nVehicle: ${data.get("vehicle") || "Not chosen"}\n\n${data.get("message") || "Please contact me about my enquiry."}\n\nI agree to be contacted about my enquiry.`;
    window.location.href = `mailto:signetnz2011@gmail.com?subject=${encodeURIComponent(`Signet Motors: ${intent}`)}&body=${encodeURIComponent(body)}`;
    setStatus("Your enquiry is ready in your email app. Review and send it to complete your request. You can also call 09 813 9772.");
  }
  return <form className="contact-page-form" onSubmit={submit} aria-labelledby="contact-form-title">
    <span className="form-section-index">DIRECT ENQUIRY</span><h2 id="contact-form-title">Contact our team</h2>
    <div className="contact-page-fields">
      <label htmlFor="contact-name">Name <span aria-hidden="true">*</span><input id="contact-name" name="name" autoComplete="name" required maxLength={100} placeholder="Your name" /></label>
      <label htmlFor="contact-email">Email <span aria-hidden="true">*</span><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label>
      <label htmlFor="contact-phone">Phone<input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="Your phone number" /></label>
      <label htmlFor="contact-intent">Enquiry type<select id="contact-intent" name="intent" defaultValue={initialIntent}>{Object.entries(enquiryTypes).map(([value,label]) => <option key={value} value={value}>{label}</option>)}</select></label>
    </div>
    <label htmlFor="contact-vehicle">Vehicle of interest<select id="contact-vehicle" name="vehicle" defaultValue={initialVehicle}><option value="">I haven’t chosen yet</option>{vehicles.map(vehicle => <option key={vehicle.name} value={vehicle.name}>{vehicleLabel(vehicle)}</option>)}</select></label>
    <label htmlFor="contact-message">Message<textarea id="contact-message" name="message" rows={4} maxLength={3000} placeholder="Tell us how we can help" /></label>
    <label className="contact-page-consent"><input type="checkbox" name="consent" required /><span>I agree to be contacted about my enquiry. <Link href="/privacy">Privacy Policy</Link></span></label>
    <button type="submit" className="button button-orange">Continue to Email</button><p className="contact-page-note">Opens your email app with your enquiry ready to review and send. Fields marked * are required.</p><p role="status" className="contact-page-status">{status}</p>
  </form>;
}
