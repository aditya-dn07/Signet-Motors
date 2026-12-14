"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { photoUrl, type StockVehicle } from "./stock-vehicles";

export default function StockGallery({ vehicle }: { vehicle:StockVehicle }) {
  const [selected,setSelected]=useState(0);
  const [failed,setFailed]=useState(false);
  const dialog=useRef<HTMLDialogElement>(null);
  const thumbnails=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const strip=thumbnails.current;
    const active=strip?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if(!strip||!active)return;
    const bounds=strip.getBoundingClientRect();
    const photo=active.getBoundingClientRect();
    // Center each selection in the strip, so rapid clicks replace any pending
    // scroll animation and changing photos never moves the page itself.
    strip.scrollTo({left:strip.scrollLeft+photo.left-bounds.left-(strip.clientWidth-photo.width)/2,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  },[selected,vehicle.id]);
  const go=(step:number)=>{setSelected(current=>(current+step+vehicle.photos.length)%vehicle.photos.length);setFailed(false);};
  return <div className="dealer-gallery stock-gallery" onKeyDown={event=>{if(event.key==="ArrowLeft"){event.preventDefault();go(-1);}if(event.key==="ArrowRight"){event.preventDefault();go(1);}}}>
    <button className="dealer-gallery-main" type="button" aria-label={`Enlarge photo ${selected+1} of ${vehicle.name}`} onClick={()=>dialog.current?.showModal()}><Image unoptimized src={vehicle.photos[selected]} alt={`${vehicle.name}, photo ${selected+1} of ${vehicle.photos.length}`} fill priority sizes="(max-width: 760px) 92vw, 55vw" onError={()=>setFailed(true)} /><span className="dealer-gallery-tag">{vehicle.inTransit ? "IN TRANSIT" : vehicle.specs["Fuel type"].toUpperCase()}</span><span className="dealer-gallery-expand"><Expand aria-hidden="true" />View photo</span>{failed&&<span className="stock-photo-error">Photo unavailable. View the original listing for this image.</span>}</button>
    <div className="stock-gallery-controls"><span aria-live="polite">Photo {selected+1} of {vehicle.photos.length}</span><div><button type="button" aria-label="Previous vehicle photo" onClick={()=>go(-1)}><ChevronLeft aria-hidden="true" /></button><button type="button" aria-label="Next vehicle photo" onClick={()=>go(1)}><ChevronRight aria-hidden="true" /></button></div></div>
    <div ref={thumbnails} className="stock-gallery-thumbnails" aria-label="Vehicle photos">{vehicle.photoIds.map((id,index)=><button key={id} type="button" aria-label={`Show vehicle photo ${index+1}`} aria-pressed={index===selected} onClick={()=>{setSelected(index);setFailed(false);}}><Image unoptimized src={photoUrl(id,true)} alt="" width={80} height={60} /></button>)}</div>
    <dialog ref={dialog} className="dealer-photo-dialog" aria-label={`${vehicle.name} photo gallery`} onClick={event=>{if(event.target===event.currentTarget)dialog.current?.close();}}><div><button type="button" autoFocus aria-label="Close photo gallery" onClick={()=>dialog.current?.close()}><X aria-hidden="true" /></button><Image unoptimized src={vehicle.photos[selected]} alt={`${vehicle.name}, enlarged photo ${selected+1}`} width={1600} height={1200} sizes="95vw" /><div className="stock-dialog-controls"><button type="button" aria-label="Previous enlarged photo" onClick={()=>go(-1)}><ChevronLeft aria-hidden="true" /></button><p>{vehicle.name} · {selected+1} / {vehicle.photos.length}</p><button type="button" aria-label="Next enlarged photo" onClick={()=>go(1)}><ChevronRight aria-hidden="true" /></button></div></div></dialog>
  </div>;
}
