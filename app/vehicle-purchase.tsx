"use client";

import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import FinanceCalculator from "./finance-calculator";
import SectionLabel from "./section-label";
import { vehicleLabel, type Vehicle } from "./vehicles";

type Intent = "viewing" | "finance" | "general";
const intents: Record<Intent,string> = {viewing:"Book a Viewing",finance:"Finance enquiry",general:"General enquiry"};

export default function VehiclePurchase({vehicle}:{vehicle:Vehicle}) {
  const label=vehicleLabel(vehicle);
  const messages={viewing:`I would like to book a viewing for ${label}.`,finance:`I would like to discuss finance options for ${label}.`,general:`I would like more information about ${label}.`};
  const [intent,setIntent]=useState<Intent>("viewing");
  const [message,setMessage]=useState(messages.viewing);
  const [status,setStatus]=useState("");
  const form=useRef<HTMLFormElement>(null);
  const enquiry=useRef<HTMLElement>(null);
  function changeIntent(next:Intent){setIntent(next);setMessage(current=>Object.values(messages).includes(current)?messages[next]:current);setStatus("");}
  function financeEnquiry(){
    changeIntent("finance");
    enquiry.current?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
    form.current?.querySelector<HTMLInputElement>('input[name="name"]')?.focus({preventScroll:true});
  }
  function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    const body=`Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")||"Not provided"}\nEnquiry: ${intents[intent]}\nVehicle: ${label}\nTrade Me stock: ${vehicle.url}\n\n${message}\n\nI agree to be contacted about my enquiry.`;
    window.location.href=`mailto:signetnz2011@gmail.com?subject=${encodeURIComponent(`Signet Motors ${intents[intent]}: ${label}`)}&body=${encodeURIComponent(body)}`;
    setStatus("Your email draft is ready. Review and send it from your email app to complete your enquiry. You can also call 09 813 9772.");
  }
  return <>
    <section className="vehicle-finance-section" id="vehicle-finance" aria-labelledby="vehicle-finance-title"><div className="container"><div className="vehicle-finance-intro"><SectionLabel lead="Plan your">Purchase</SectionLabel><h2 id="vehicle-finance-title">Calculate your<br /><em>finance options.</em></h2><p>Enter a vehicle cost from its Trade Me listing.</p><div className="vehicle-finance-identity"><Image src={`/images/${vehicle.image}`} alt={label} width={170} height={125} sizes="170px" /><div><span>YOUR SELECTED MODEL</span><h3>{label}</h3><p>{vehicle.category}</p></div></div><a href={vehicle.url} target="_blank" rel="noopener noreferrer" className="inner-text-link">Browse our {vehicle.name} stock<span className="sr-only"> (opens in a new tab)</span></a></div><FinanceCalculator onEnquire={financeEnquiry} /></div></section>
    <section ref={enquiry} className="vehicle-enquiry-section" id="vehicle-enquiry" aria-labelledby="vehicle-enquiry-title"><div className="container"><div className="vehicle-enquiry-intro"><SectionLabel lead="Your next">Step</SectionLabel><h2 id="vehicle-enquiry-title">Arrange a viewing<br /><em>with Signet Motors.</em></h2><p>Our vehicles are best viewed on Trade Me. Book a viewing for the vehicle to ensure it is ready for you at our main site.</p><div className="vehicle-enquiry-contact"><a href="https://www.google.com/maps/search/?api=1&query=Signet+Motors+4135+Great+North+Road+Glen+Eden" target="_blank" rel="noopener noreferrer"><MapPin aria-hidden="true" /><span>4135 Great North Road,<br />Glen Eden, Auckland 0602<span className="sr-only"> (opens in a new tab)</span></span></a><a href="tel:+6498139772"><Phone aria-hidden="true" />09 813 9772</a><a href="mailto:signetnz2011@gmail.com"><Mail aria-hidden="true" />signetnz2011@gmail.com</a></div></div>
    <form ref={form} className="vehicle-enquiry-form" onSubmit={submit} aria-label={`Enquire about ${label}`}><div className="vehicle-form-heading"><span>VEHICLE ENQUIRY</span><h3>{label}</h3></div><div className="vehicle-form-fields"><label>Name<span className="sr-only"> (required)</span><input name="name" autoComplete="name" required maxLength={100} /></label><label>Email<span className="sr-only"> (required)</span><input name="email" type="email" autoComplete="email" required maxLength={254} /></label><label>Phone<input name="phone" type="tel" autoComplete="tel" maxLength={30} /></label><label>Enquiry type<select value={intent} onChange={event=>changeIntent(event.target.value as Intent)}>{Object.entries(intents).map(([value,text])=><option key={value} value={value}>{text}</option>)}</select></label></div><label>Vehicle<input value={label} readOnly /></label><label>Message<textarea name="message" rows={4} value={message} onChange={event=>setMessage(event.target.value)} maxLength={3000} /></label><label className="vehicle-enquiry-consent"><input type="checkbox" required /><span>I agree to be contacted about my enquiry. <a href="https://signetmotors.co.nz/privacy/" target="_blank" rel="noopener noreferrer">Privacy Policy<span className="sr-only"> (opens in a new tab)</span></a></span></label><button type="submit" className="button button-orange">Continue to Email</button><p className="vehicle-email-note">Opens your email app with your enquiry ready to review and send.</p><p className="vehicle-email-status" role="status">{status}</p></form>
    </div></section>
  </>;
}
