"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionLabel from "./section-label";

const chapters = [
  { id: "research", title: "Research makes and models", body: "Compare prices, running costs, possible faults that develop and anything else that may influence your decision.", image: "20260420_115202.webp", car: "Lexus NX", second: "20260417_111913.webp", secondCar: "Lexus IS" },
  { id: "budget", title: "Set a budget", body: "Establish what you need to pay and work out what you can afford in monthly payments.", image: "20260805_102628.webp", car: "Toyota Prius", second: "20260828_121019.webp", secondCar: "Toyota Aqua" },
  { id: "questions", title: "Ask the right questions", body: "Warrant of fitness (WOF), service history, total kilometres on odometer.", image: "20261123_140117.webp", car: "Toyota Harrier", second: "20260417_141828.webp", secondCar: "Lexus RX" },
];

export default function JournalChapters() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  function selectTab(index: number) {
    const next = (index + chapters.length) % chapters.length;
    setActive(next);
    tabs.current[next]?.focus();
  }
  return <section className="journal-explore" id="guide-chapters" aria-labelledby="explore-title"><div className="container">
    <header className="journal-explore-heading"><div><SectionLabel lead="Inside the">Guide</SectionLabel><h2 id="explore-title">Before you choose<br /><em>your next car.</em></h2></div><span className="journal-explore-caption">THREE CHAPTERS.<br />ONE INFORMED CHOICE.</span></header>
    <div className="journal-explore-spread"><div className="journal-topic-navigation" role="tablist" aria-label="Buying guide chapters" aria-orientation="vertical">
      {chapters.map(({id,title},index)=><button key={id} ref={node=>{tabs.current[index]=node;}} id={`chapter-tab-${id}`} role="tab" aria-selected={active===index} aria-controls={`chapter-panel-${id}`} tabIndex={active===index?0:-1} onClick={()=>setActive(index)} onKeyDown={event=>{if(event.altKey||event.ctrlKey||event.metaKey)return;if(event.key==="ArrowDown"){event.preventDefault();selectTab(active+1);}if(event.key==="ArrowUp"){event.preventDefault();selectTab(active-1);}if(event.key==="Home"){event.preventDefault();selectTab(0);}if(event.key==="End"){event.preventDefault();selectTab(chapters.length-1);}}}><span className="journal-topic-number">0{index+1}</span><span className="journal-topic-name">{title}</span><span className="journal-topic-indicator" aria-hidden="true" /></button>)}
      <p className="journal-navigation-note">Used Car Buying Guide NZ<br /><span>Signet Motors, Glen Eden</span></p>
    </div><div className="journal-topic-panels">
      {chapters.map(({id,title,body,image,car,second,secondCar},index)=><div className="journal-topic-panel" key={id} id={`chapter-panel-${id}`} role="tabpanel" aria-labelledby={`chapter-tab-${id}`} hidden={active!==index} tabIndex={0}>
        <div className="journal-photo-composition"><span className="journal-photo-index" aria-hidden="true">0{index+1}</span><figure className="journal-photo-primary"><Image src={`/images/${image}`} alt={`${car} outside Signet Motors`} fill sizes="(max-width: 760px) 83vw, 46vw" /><figcaption>{car}</figcaption></figure><figure className="journal-photo-secondary"><Image src={`/images/${second}`} alt={`${secondCar} at Signet Motors`} fill sizes="(max-width: 760px) 43vw, 22vw" /><figcaption>{secondCar}</figcaption></figure><span className="journal-photo-caption">JAPANESE IMPORTS<br />GLEN EDEN, AUCKLAND</span></div>
        <div className="journal-topic-summary"><p>{body}</p><Link href={`/blog/used-car-buying-guide#${id}`} className="journal-editorial-link" aria-label={`Read ${title}`}>Read this chapter</Link></div>
      </div>)}
    </div></div>
  </div></section>;
}
