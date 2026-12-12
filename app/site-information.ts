export const aboutCopy = "Signet Motors helps New Zealand drivers find quality vehicles without the usual used-car stress. We focus on reliable Japanese imports, with transparent auction information and practical support from first search through to after-sales care.";
export const contactCopy = "Looking for a reliable car? Visit Signet Motors in Glen Eden to view available vehicles, arrange for a test drive, discuss finance options or ask about delivery.";
export const buyerQuestions = [
  ["Where can I view your current stock?", "Our vehicles are best viewed on Trade Me. You can filter by budget, make, model and features, then book a viewing for the vehicle to ensure it is ready for you at our main site."],
  ["What comes with my car?", "All cars at Signet Motors come with Dealership warranty, service, registration, WOF, grooming and mechanical checks."],
  ["What makes your Japanese imports different?", "Our minimum standard is 4.5 Japanese auction grade. Auction sheets provide information about the vehicle’s recorded condition, mileage, damage and rust. This information helps buyers ask informed questions before purchasing."],
];
export const aboutPillars = [
  ["Quality Japanese imports", "Signet Motors sources Japanese vehicles directly from auctions, with a focus on Toyota and Lexus."],
  ["Auction-grade transparency", "Our minimum standard is 4.5 Japanese auction grade."],
  ["Vehicle preparation", "Preparation, compliance and documentation also help buyers understand what they are purchasing."],
  ["Support after you buy", "All cars at Signet Motors come with Dealership warranty, service, registration, WOF, grooming and mechanical checks."],
];
export const directionsUrl = "https://www.google.com/maps/search/?api=1&query=Signet+Motors+4135+Great+North+Road+Glen+Eden";
export const enquiryTypes = { viewing: "Book a viewing", finance: "Finance enquiry", delivery: "Delivery enquiry", general: "General enquiry" } as const;
export type ContactIntent = keyof typeof enquiryTypes;
