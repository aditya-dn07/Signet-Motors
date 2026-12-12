"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";

export const guideChapters = [{id:"research",title:"Research makes and models"},{id:"budget",title:"Set a budget"},{id:"questions",title:"Ask the right questions"}];
const questions = ["Warrant of fitness (WOF)","Service history","Total kilometres on odometer","Are there any faults?","Has it been involved in any accidents?","What is included with the price?","What is the warranty?"];

export function GuideContents() {
  const [active,setActive]=useState("research");
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)setActive(entry.target.id);},{rootMargin:"-10% 0px -55% 0px"});
    guideChapters.forEach(({id})=>{const node=document.getElementById(id);if(node)observer.observe(node);});
    return ()=>observer.disconnect();
  },[]);
  return <nav className="guide-contents" aria-label="In this guide"><p>In this guide</p>{guideChapters.map(({id,title},i)=><a key={id} href={`#${id}`} aria-current={active===id ? "location" : undefined}><span>0{i+1}</span>{title}<i aria-hidden="true" /></a>)}</nav>;
}
export function BuyingChecklist(){
  const [checked,setChecked]=useState<string[]>([]);
  return <div className="buying-checklist"><div className="checklist-topline"><span>YOUR BUYING CHECKLIST</span><output aria-live="polite">{checked.length} / {questions.length}</output></div><div className="checklist-progress" aria-hidden="true"><span style={{width:`${checked.length/questions.length*100}%`}} /></div>{questions.map(question=><label key={question}><input type="checkbox" checked={checked.includes(question)} onChange={event=>setChecked(current=>event.target.checked?[...current,question]:current.filter(item=>item!==question))} /><span className="checklist-box" aria-hidden="true"><Check /></span><span>{question}</span></label>)}</div>;
}
