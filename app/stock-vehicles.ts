import batch1 from "./data/vehicle-stock-1.json" with { type: "json" };
import batch2 from "./data/vehicle-stock-2.json" with { type: "json" };
import batch3 from "./data/vehicle-stock-3.json" with { type: "json" };
import batch4 from "./data/vehicle-stock-4.json" with { type: "json" };
import batch5 from "./data/vehicle-stock-5.json" with { type: "json" };
import sourceMetadata from "./data/vehicle-source-metadata.json" with { type: "json" };
import { vehicles, vehicleSlug, type Vehicle } from "./vehicles.ts";
import type { ShowroomFilters } from "./showroom-models.ts";

export type StockRecord = { id:string; model:string; title:string; price:number; previousPrice:number|null; financeWeekly:number; specs:Record<string,string>; features:Record<string,string[]>; description:string; photoIds:string[]; ratings:{stars:string|null;text:string}[] };
export type StockVehicle = Vehicle & StockRecord & { stockId:string; stockNumber:string; slug:string; kilometres:number; price:number; year:number; inTransit:boolean; source:string; condition:string; interior:string; photos:string[]; dataNotes:string[]; summary:string };
export const checkedLabel = "14 Dec 2026";
export const checkedAt = "2026-12-14";
export const photoUrl = (id:string, thumbnail=false) => `https://trademe.tmcdn.co.nz/photoserver/${thumbnail ? "64x64m" : "full"}/${id}.jpg`;
const records = [...batch1,...batch2,...batch3,...batch4,...batch5] as StockRecord[];
const seenModels = new Set<string>();
const number = (value:string) => Number(value.replace(/[^\d.]/g,""));
export const stockVehicles:StockVehicle[] = records.map(record => {
  const model = vehicles.find(vehicle=>vehicle.name===record.model);
  if(!model) throw new Error(`Unknown stock model: ${record.model}`);
  const name=record.title.split("!")[0].replace(/\s+Hybrid$/i,"").replace(/,\s*Hybrid$/i,"").replace(/\s+Leather$/i,"").replace(/[,\s]+$/,"") + (record.title.includes("F-Sport") ? " F Sport" : "");
  const stockNumber=record.description.match(/Stock:\s*(\S+)/)?.[1] || record.id;
  const primary=!seenModels.has(record.model);
  seenModels.add(record.model);
  const slug=primary ? vehicleSlug(model) : `${name.toLowerCase().replace(/[^a-z0-9]+/g,"-")}-${stockNumber}`;
  return {...model,...record,name,summary:model.description,type:record.specs["Body style"]==="Station Wagon" ? "Wagon" : model.type,stockId:record.id,stockNumber,slug,documentReference:stockNumber,year:Number(record.specs.Year),kilometres:number(record.specs.Odometer),hybrid:/hybrid/i.test(record.specs["Fuel type"]),hybridAvailable:false,variants:[],image:photoUrl(record.photoIds[0]),photos:record.photoIds.map(id=>photoUrl(id)),url:`https://www.trademe.co.nz/a/listing/${record.id}`,source:`https://www.trademe.co.nz/a/listing/${record.id}`,inTransit:/in.transit/i.test(record.title+record.description),condition:record.description.match(/Condition:\s*([^\n]+)/)?.[1] || "Not stated",interior:record.description.match(/Interior Details:\s*([^\n]+)/)?.[1] || "Not stated",dataNotes:record.id==="6255958681" ? ["Seat count needs confirmation: the listing specification says 7 seats, while the seller description says 5. Please confirm with our team before booking."] : []};
});
export const getStockVehicle = (slug:string) => stockVehicles.find(vehicle=>vehicle.slug===slug);
export const getStockById = (id:string) => stockVehicles.find(vehicle=>vehicle.id===id);
export function stockHistory(id:string):{registration?:string;providedAt?:string;provider?:string;checks:Record<string,string>} {
  return (sourceMetadata.historyReports as Record<string,{registration:string;providedAt:string;provider:string;checks:Record<string,string>}>)[id] || {checks:{"Stolen vehicle check":"Unavailable","Damaged import check":"Unavailable","Re-registered check":"Unavailable","Money owing":"Unavailable"}};
}
export const stockMoney = (price:number) => `$${price.toLocaleString("en-NZ")}`;
export function filterStockVehicles(filters:ShowroomFilters, source=stockVehicles):StockVehicle[] {
  const tokens=filters.search.toLowerCase().replace(/[^a-z0-9]+/g," ").trim().split(/\s+/).filter(Boolean);
  const range=(value:number,min:string,max:string)=>(!min||value>=Number(min))&&(!max||value<=Number(max));
  return source.filter(vehicle=>{
    const text=[vehicle.name,vehicle.title,vehicle.model,vehicle.stockNumber,vehicle.description,...Object.values(vehicle.features).flat()].join(" ").toLowerCase().replace(/[^a-z0-9]+/g," ");
    return (filters.brand==="All"||vehicle.brand===filters.brand)&&(!filters.model||vehicle.model===filters.model)&&(filters.body==="All"||vehicle.type===filters.body)&&(!filters.hybridOnly||vehicle.hybrid)&&(filters.fuel==="All"||vehicle.specs["Fuel type"]===filters.fuel)&&range(vehicle.price,filters.priceMin,filters.priceMax)&&range(vehicle.kilometres,filters.kmMin,filters.kmMax)&&range(vehicle.year,filters.yearMin,filters.yearMax)&&tokens.every(token=>text.includes(token)||text.replace(/\s/g,"").includes(token));
  }).sort((a,b)=>filters.sort==="name" ? a.name.localeCompare(b.name,"en-NZ") : 0);
}
export const dealerInformation = "Signet Motors is a registered motor vehicle trader (M299792) and direct importer. Arrange a viewing before visiting: some cars are kept at a separate yard. The seller states that the odometer was inspected and certified in Japan before shipment. Listed prices include on-road costs, six months registration and a new one-year WOF. Finance and trade-ins are available; finance is subject to normal lending conditions. Please confirm current availability, equipment and preparation with the team.";
export const shippingInformation = [{destination:"Delivery to be arranged",price:"Confirm with our team"},{destination:"Pick-up from Kelston, Auckland",price:"Free"}];
