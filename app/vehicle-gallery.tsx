"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight, Expand, Images, X } from "lucide-react";
import type { Vehicle } from "./vehicles";

export default function VehicleGallery({ vehicle }: { vehicle: Vehicle }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <div className="dealer-gallery">
    <button type="button" className="dealer-gallery-main" onClick={() => dialog.current?.showModal()} aria-label={`Enlarge ${vehicle.name} photo`}><Image src={`/images/${vehicle.image}`} alt={`${vehicle.name} at Signet Motors in Glen Eden`} fill priority sizes="(max-width: 950px) 92vw, 62vw" quality={90} /><span className="dealer-gallery-tag">{vehicle.hybrid ? "HYBRID" : "JAPANESE IMPORT"}</span><span className="dealer-gallery-expand"><Expand aria-hidden="true" />View photo</span></button>
    <div className="dealer-gallery-bottom"><button type="button" onClick={() => dialog.current?.showModal()} aria-label={`Open ${vehicle.name} overview photo`}><Image src={`/images/${vehicle.image}`} alt="Vehicle overview" width={100} height={70} /><span>Vehicle overview</span></button><a href={vehicle.url} target="_blank" rel="noopener noreferrer"><Images aria-hidden="true" /><span>See current vehicles<br /><strong>&amp; all photos on Trade Me</strong></span><ArrowUpRight aria-hidden="true" /></a></div>
    <dialog ref={dialog} className="dealer-photo-dialog" aria-label={`${vehicle.name} photo`} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}><div><h2 className="sr-only">{vehicle.name} photo</h2><button autoFocus type="button" aria-label="Close photo" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button><Image src={`/images/${vehicle.image}`} alt={`${vehicle.name} at Signet Motors, enlarged view`} width={1800} height={1350} sizes="95vw" quality={90} /><p>{vehicle.name} · Signet Motors, Glen Eden</p></div></dialog>
  </div>;
}
