import { ContactPage, informationMetadata } from "../information-pages";
import { contactCopy, enquiryTypes, type ContactIntent } from "../site-information";
import { vehicles, vehicleSlug } from "../vehicles";
export const metadata = informationMetadata("Contact", "/contact", contactCopy);
export default async function Page({ searchParams }: { searchParams: Promise<{ enquiry?: string | string[]; vehicle?: string | string[] }> }) {
  const query = await searchParams;
  const intent: ContactIntent = typeof query.enquiry === "string" && Object.hasOwn(enquiryTypes, query.enquiry) ? query.enquiry as ContactIntent : "general";
  const vehicle = vehicles.find(item => item.name === query.vehicle || vehicleSlug(item) === query.vehicle)?.name || "";
  return <ContactPage intent={intent} vehicle={vehicle} />;
}
