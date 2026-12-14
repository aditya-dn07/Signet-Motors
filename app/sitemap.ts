import type { MetadataRoute } from "next";
import { vehiclePath } from "./vehicles";
import { stockVehicles as vehicles } from "./stock-vehicles";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/contact", "/about", "/process", "/faq", "/privacy", "/loan-terms", "/showroom", "/finance", "/trade-ins", "/delivery", "/pre-order", "/quality-promise", "/blog", "/blog/used-car-buying-guide", ...vehicles.map(vehiclePath)].map(path => ({ url: `https://signetmotors.co.nz${path || "/"}`, changeFrequency: path.includes("blog/") ? "monthly" as const : "weekly" as const, priority: !path ? 1 : path.includes("blog/") ? .6 : path.startsWith("/showroom/") ? .7 : .8 }));
}
