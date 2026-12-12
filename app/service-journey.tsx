"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Camera, CarFront, ClipboardCheck, FileSearch, MapPin, MessageCircle, Search, Ship, Truck, Wallet } from "lucide-react";
import SectionLabel from "./section-label";

type JourneyKind = "trade" | "delivery" | "preorder";
const icons = {
  trade: [Camera, FileSearch, MessageCircle, CarFront],
  delivery: [CarFront, MapPin, ClipboardCheck, Truck],
  preorder: [Search, FileSearch, MessageCircle, Ship],
};

function RouteDrawing({ active }: { active: number }) {
  return <svg className="journey-route" viewBox="0 0 500 390" fill="none" aria-hidden="true">
    <path className="route-contour" d="M20 255Q70 100 190 170T485 90M-20 295Q90 150 190 215T520 140M-10 340Q120 210 215 260T510 200M40 385Q140 280 250 310T510 270" />
    <path className="route-base" d="M105 75C325 35 385 145 240 187S85 295 390 320" />
    <path className="route-traced" pathLength="100" style={{ strokeDasharray: 100, strokeDashoffset: 100 - (active + 1) * 25 }} d="M105 75C325 35 385 145 240 187S85 295 390 320" />
    {[[105,75],[326,117],[178,224],[390,320]].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y})`}><circle r="14" fill={i <= active ? "#2d762c" : "#faf8f3"} stroke="#2d762c" /><text y="4" textAnchor="middle" fill={i <= active ? "white" : "#2d762c"}>{i+1}</text></g>)}
    <text x="118" y="50" className="route-city">Auckland</text><text x="310" y="154" className="route-city">Hamilton</text><text x="100" y="260" className="route-city">Wellington</text><text x="318" y="360" className="route-city">Christchurch</text>
  </svg>;
}

export default function ServiceJourney({ title, steps, kind }: { title: string; steps: string[][]; kind: JourneyKind }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const nodes = root.current?.querySelectorAll<HTMLElement>("[data-journey-step]");
    if (!nodes || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);
      if (visible[0]) setActive(Number((visible[0].target as HTMLElement).dataset.journeyStep));
    }, { rootMargin: "-20% 0px -45% 0px", threshold: 0 });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  const ActiveIcon = icons[kind][active];
  return <section ref={root} className={`inner-section service-journey journey-${kind}`} id={`${kind}-journey`} aria-labelledby={`${kind}-journey-title`}>
    <div className="container"><header className="service-journey-heading"><div><SectionLabel lead="How It">Works</SectionLabel><h2 id={`${kind}-journey-title`}>{title}</h2></div><span className="journey-chapter-count" aria-hidden="true">{String(active+1).padStart(2,"0")} <span>/</span> 04</span></header>
      <div className="journey-spread"><div className="service-journey-scene" aria-hidden="true">
        {kind === "delivery" ? <><div className="journey-map"><RouteDrawing active={active} /><span className="journey-map-label">NZ-WIDE DELIVERY</span></div><div className="journey-panorama"><Image src="/images/editorial/landscape.webp" alt="" fill sizes="(max-width: 760px) 90vw, 42vw" /></div></> : <>
          <div className="service-journey-scene-photo"><Image src={kind === "trade" ? "/images/20260417_141828.webp" : "/images/20260420_115202.webp"} alt="" fill sizes="(max-width: 760px) 90vw, 42vw" /><span className="journey-photo-word">{kind === "trade" ? "NEXT" : "JAPAN"}</span></div>
          <div className="journey-paper"><span className="journey-paper-label">SIGNET MOTORS <span>{kind === "trade" ? "VEHICLE DETAILS" : "YOUR WISH LIST"}</span></span>{kind === "trade" ? <div className="journey-paper-fields"><span>Make & model</span><span>Year & odometer</span><span>Condition</span><span className="journey-paper-icon-field"><Camera />4-5 current photos</span></div> : <div className="journey-paper-fields"><span>Make & model</span><span>Year range</span><span>Maximum mileage</span><span>Specification</span><span className="journey-paper-icon-field"><Wallet />Budget</span></div>}</div>
        </>}
        <div className="journey-status"><ActiveIcon /><span>{steps[active][0]}</span><strong>{String(active+1).padStart(2,"0")}<small>/04</small></strong></div>
      </div><ol className="journey-stops">{steps.map(([label,body],index)=>{const Icon=icons[kind][index];return <li key={label} data-journey-step={index} className={index===active ? "is-current" : ""}><span className="journey-stop-marker"><Icon /></span><div><span className="journey-step-index">STEP {String(index+1).padStart(2,"0")}</span><h3>{label}</h3><p>{body}</p></div></li>;})}</ol></div>
    </div>
  </section>;
}
