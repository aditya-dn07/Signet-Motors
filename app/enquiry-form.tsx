"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ImagePlus, X } from "lucide-react";
import { buildEmailDraft, toBase64, validateVehiclePhotos } from "./email-draft";

type Kind = "trade-ins" | "delivery" | "pre-order" | "finance";
const titles = { "trade-ins": "Request Your Trade-In Valuation", delivery: "Request Delivery Quote", "pre-order": "Tell us about your dream car", finance: "Discuss finance options" };

export default function EnquiryForm({ kind }: { kind: Kind }) {
  const prefix = useId();
  const [photos, setPhotos] = useState<{ file: File; url: string }[]>([]);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const urls = useRef(new Set<string>());
  const photoInput = useRef<HTMLInputElement>(null);
  useEffect(() => { const current = urls.current; return () => current.forEach(url => URL.revokeObjectURL(url)); }, []);
  const field = (name: string, label: string, type = "text", required = false, placeholder = "") => <label htmlFor={`${prefix}-${name}`} key={name}>{label}{required && <span className="sr-only"> (required)</span>}<input id={`${prefix}-${name}`} name={label} type={type} required={required} placeholder={placeholder} autoComplete={name === "name" ? "name" : name === "email" ? "email" : name === "phone" ? "tel" : undefined} maxLength={type === "email" ? 254 : 120} min={type === "number" ? 0 : undefined} /></label>;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(""); setStatus("");
    const data = new FormData(event.currentTarget);
    const entries = [...data.entries()].filter(([key, value]) => key !== "photos" && key !== "consent" && typeof value === "string");
    const body = entries.map(([label, value]) => `${label}: ${value || "Not provided"}`).join("\n") + "\n\nI agree to be contacted about this enquiry.";
    const subject = `Signet Motors: ${titles[kind]}`;
    if (kind === "trade-ins") {
      const problem = validateVehiclePhotos(photos.map(photo => photo.file));
      if (problem) { setError(problem); photoInput.current?.focus(); return; }
      setBusy(true);
      try {
        const attachments = await Promise.all(photos.map(async ({ file }) => ({ filename: file.name, contentType: file.type, base64: toBase64(new Uint8Array(await file.arrayBuffer())) })));
        const draft = buildEmailDraft({ from: String(data.get("Email")), subject, body, attachments });
        const url = URL.createObjectURL(new Blob([draft], { type: "message/rfc822" }));
        urls.current.add(url);
        const anchor = document.createElement("a"); anchor.href = url; anchor.download = "signet-trade-in-enquiry.eml"; anchor.click();
        setStatus(`Your email draft has been downloaded with ${photos.length} photos attached. Open it in your email app, review it and send it to complete your enquiry.`);
      } catch { setError("The email draft could not be prepared. Please try again or call 09 813 9772."); }
      finally { setBusy(false); }
    } else {
      window.location.href = `mailto:signetnz2011@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("Your enquiry is ready in your email app. Review and send it to complete your request. You can also call 09 813 9772.");
    }
  }

  return <form className="service-form" onSubmit={submit} aria-labelledby={`${prefix}-title`}>
    <div className="service-form-heading"><span className="form-section-index" aria-hidden="true">SIGNET MOTORS</span><h3 id={`${prefix}-title`}>{titles[kind]}</h3></div>
    <fieldset><legend>Your details</legend><div className="service-form-grid">{field("name", "Name", "text", true, "Your name")}{field("email", "Email", "email", true, "you@example.com")}{field("phone", "Phone", "tel", true, "Your phone number")}</div></fieldset>
    {kind === "delivery" && <fieldset><legend>Vehicle and destination</legend><div className="service-form-grid">{field("vehicle", "Signet Vehicle details", "text", true, "Make, model or listing link")}{field("address", "Delivery address", "text", true, "Street, town and postcode")}</div></fieldset>}
    {kind === "finance" && <fieldset><legend>Your next vehicle</legend><div className="service-form-grid">{field("vehicle", "Vehicle of interest", "text", false, "Make and model, if chosen")}{field("budget", "Budget (NZD)", "number", false)}</div></fieldset>}
    {(kind === "trade-ins" || kind === "pre-order") && <fieldset><legend>{kind === "trade-ins" ? "Your vehicle" : "Your wish list"}</legend><div className="service-form-grid">{field("make", "Make", "text", true)}{field("model", "Model", "text", true)}{field("year", kind === "pre-order" ? "Year or year range" : "Year", "text", true)}{field("odometer", kind === "pre-order" ? "Maximum odometer (km)" : "Odometer (km)", "number", true)}
      {kind === "trade-ins" ? <>{field("rego", "Rego", "text", true)}<label htmlFor={`${prefix}-condition`}>Condition<select id={`${prefix}-condition`} name="Condition" required defaultValue=""><option value="" disabled>Select condition</option><option>Excellent</option><option>Good</option><option>Fair</option><option>Needs work</option></select></label>{field("finance", "Finance owing (NZD)", "number", false)}</> : <><label htmlFor={`${prefix}-transmission`}>Transmission<select id={`${prefix}-transmission`} name="Transmission" defaultValue="Any"><option>Any</option><option>Automatic</option><option>Manual</option><option>Tiptronic</option></select></label>{field("colour", "Colour")}{field("budget", "Budget (NZD)", "number", true)}{field("delivery", "Delivery address (optional)")}</>}
    </div></fieldset>}
    {kind === "trade-ins" && <fieldset className="photo-field"><legend>Vehicle photos</legend><p id={`${prefix}-photo-help`}>Choose 4-5 current photos of the front, rear, sides, interior and odometer. JPG, PNG or WebP, maximum 2MB each.</p><label className="photo-picker" htmlFor={`${prefix}-photos`}><ImagePlus aria-hidden="true" /><span>Choose vehicle photos</span><input ref={photoInput} id={`${prefix}-photos`} name="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple aria-describedby={`${prefix}-photo-help ${prefix}-photo-error`} aria-invalid={!!error} onChange={event => {
      const incoming = Array.from(event.currentTarget.files || []);
      const chosen = [...photos.map(photo => photo.file), ...incoming];
      const problem = chosen.length > 5 ? "Choose a maximum of 5 photos." : chosen.some(file => file.size > 2 * 1024 * 1024) ? "Each photo must be 2MB or smaller." : chosen.some(file => !["image/jpeg", "image/png", "image/webp"].includes(file.type)) ? "Use JPG, PNG or WebP photos." : "";
      if (problem) setError(problem); else { setError(""); setPhotos(current => [...current, ...incoming.map(file => { const url = URL.createObjectURL(file); urls.current.add(url); return { file, url }; })]); }
      event.currentTarget.value = "";
    }} /></label><div className="photo-previews">{photos.map((photo, index) => <div key={photo.url}><img src={photo.url} alt={`Selected vehicle photo ${index + 1}`} width={120} height={90} /><button type="button" aria-label={`Remove photo ${index + 1}`} onClick={() => { URL.revokeObjectURL(photo.url); urls.current.delete(photo.url); setPhotos(current => current.filter(item => item.url !== photo.url)); setError(""); }}><X aria-hidden="true" /></button><span>{photo.file.name}</span></div>)}</div><p className="photo-count">{photos.length} of 5 photos selected</p></fieldset>}
    <label htmlFor={`${prefix}-message`}>{kind === "pre-order" ? "Any special requirements?" : kind === "trade-ins" ? "Anything else we should know?" : "Message"}<textarea id={`${prefix}-message`} name="Message" rows={4} maxLength={3000} /></label>
    <label className="service-consent"><input type="checkbox" name="consent" required /><span>I agree to be contacted about my enquiry. <a href="https://signetmotors.co.nz/privacy/" target="_blank" rel="noopener noreferrer">Privacy Policy<span className="sr-only"> (opens in a new tab)</span></a></span></label>
    <p className="service-error" id={`${prefix}-photo-error`} role="alert">{error}</p>
    <button className="button button-orange" type="submit" disabled={busy}>{busy ? "Preparing your draft" : kind === "trade-ins" ? "Download enquiry with photos" : "Continue to Email"}</button>
    <p className="service-form-note">{kind === "trade-ins" ? "Downloads an email draft with your photos attached. Open it in your email app, review and send." : "Opens your email app with your enquiry ready to review and send."}</p>
    <p className="service-status" role="status">{status}</p>
  </form>;
}
