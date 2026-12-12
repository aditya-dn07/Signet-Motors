export const pageDetails = {
  finance: {
    title: "Apply for Used Car Finance in Auckland", label: "Finance", image: "20260614_111537.webp", imageAlt: "Lexus LS 2488 at Signet Motors",
    intro: "Signet Motors team help you take the next step towards your next quality Japanese import.", action: "Calculate Your Finance Options", target: "#finance-options",
  },
  "trade-ins": {
    title: "Sell or Trade In Your Car in Auckland", label: "Trade-ins", image: "20260417_141828.webp", imageAlt: "Lexus RX at Signet Motors",
    intro: "Thinking about selling your car or trading it in towards your next vehicle? Submit your vehicle details and photos to Signet Motors for a trade-in valuation.", action: "Request a Trade-In Valuation", target: "#valuation",
  },
  delivery: {
    title: "NZ-Wide Vehicle Delivery", label: "Extras", image: "20261123_140117.webp", imageAlt: "Toyota Harrier 2766 at Signet Motors",
    intro: "Found the right Signet Motors vehicle? Request a delivery quote and our team can help you understand transport options before finalizing the vehicle.", action: "Request Delivery Quote", target: "#delivery-quote",
  },
  "pre-order": {
    title: "Pre-Order Your Next Car From Japan", label: "Extras", image: "toyota-c-hr.webp", imageAlt: "Toyota C-HR at Signet Motors",
    intro: "Tell Signet Motors what you are looking for and our Auckland team will review suitable options from Japan based on your preferred model, budget, specifications and requirements.", action: "Request Pre-Order Quote", target: "#pre-order-enquiry",
  },
  "quality-promise": {
    title: "Quality Used Cars in Auckland and Across NZ", label: "The Signet Difference", image: "20261123_140117.webp", imageAlt: "Toyota Harrier 2766 at Signet Motors",
    intro: "Learn how Signet Motors selects high-grade Japanese used cars, assesses auction information and provides vehicle preparation and buying services to customers across New Zealand.", action: "Browse Our Stock", target: "/#showroom",
  },
  blog: {
    title: "Blog", label: "Signet Motors", image: "editorial/about.webp", imageAlt: "Japanese imports outside Signet Motors",
    intro: "Used Car Buying Guide NZ", action: "Read the Buying Guide", target: "/blog/used-car-buying-guide",
  },
} as const;

export type PageKind = keyof typeof pageDetails;
export const financeCopy = [
  "At Signet Motors, we recognise that buying a vehicle is an important financial commitment. That's why we offer convenient, onsite vehicle finance services, making the application process as straightforward and stress-free as possible.",
  "Our finance team works with established lending providers to help identify finance solutions that may suit your individual circumstances, financial position and budget. We aim to make the process easier by connecting you with lenders whose lending requirements may align with your needs. All finance applications are subject to the relevant lender's approval and lending criteria.",
];
export const insuranceCopy = "We can also assist you with exploring a range of vehicle and loan insurance products. These options are designed to provide additional financial protection and peace of mind should unexpected circumstances arise.";
export const udcCopy = "Finance is provided by UDC Finance Limited. Approvals are subject to responsible lending. UDC's loan eligibility criteria, fees, terms and conditions apply.";

export const tradeCopy = [
  "Knowing your vehicle’s value can help you make a more informed decision when choosing your next car.",
  "At Signet Motors, the process starts with your vehicle details, photos and information about its condition. Our team can then review the vehicle and discuss the available options with you.",
];
export const preOrderCopy = [
  "Looking for a specific vehicle that is not currently available in our Auckland stock? Complete the form below with your requirements and our team will review what may be available to order from Japan.",
  "Whether you know the exact vehicle you want or have a broader idea of the type of car you need, give us as many details as possible.",
];
export const targetedCopy = [
  "Sometimes the right vehicle is not yet sitting in a dealership yard.",
  "A pre-order gives you the opportunity to get the exact vehicle you are looking for, including the make, model, year, mileage, specification and budget.",
  "Signet Motors has long experience with Japanese imports and understands what New Zealand buyers look for when purchasing a vehicle from Japan.",
  "Our team can review potential options based on vehicle quality, auction information, mileage, specification and expected costs before you decide whether to proceed.",
];
export const deliveryCopy = [
  "Buying a car from outside of Auckland does not have to mean travelling far.",
  "Signet Motors can help buyers from all over New Zealand with vehicle information, inspection options, paperwork and delivery arrangements for their chosen vehicle.",
];
export const deliveryCostCopy = [
  "Delivery costs vary depending on the destination, vehicle, access requirements and carrier availability.",
  "That is why we request your vehicle details and delivery address before providing a delivery quote. This helps you understand the expected transport cost before moving ahead.",
];
export const remoteCopy = "Whether you are in Christchurch, Wellington, Hamilton or elsewhere in New Zealand, our team can help you through the remote buying process. You can ask about the vehicle, inspection options, finance, paperwork and delivery before making your purchase.";

export const deliverySteps = [
  ["Choose your vehicle", "Find your vehicle on Trade Me."],
  ["Request a Quote", "Send us the vehicle details and delivery address so we can check transport options and costs."],
  ["Confirm Your Purchase", "Review the vehicle, purchase arrangements and any inspection requirements before proceeding."],
  ["Arrange delivery", "Once everything is confirmed, our team can help coordinate suitable transport to your location."],
];
export const preOrderSteps = [
  ["Share Your Wish List", "Tell us the make, model, year range, maximum mileage, transmission, colour, budget and any features you require."],
  ["We Review Available Options", "Our team reviews your requirements against the Japanese market, including available vehicles, auction information, vehicle grade, mileage, specification and expected costs."],
  ["We Discuss Suitable Options", "If suitable vehicles are identified, our team can discuss the available information and help you understand the vehicle before you decide whether to proceed."],
  ["Confirm the Next Steps", "If you decide to proceed, our team can guide you through the next steps involved in purchasing and importing the vehicle."],
];
export const tradeSteps = [
  ["Tell Us About Your Car", "Submit your vehicle details, condition information and clear photos."],
  ["We Review Your Details", "Our team reviews your vehicle information and may request additional details or an inspection."],
  ["Discuss Your Options", "We discuss the available options for selling or trading your vehicle."],
  ["Choose Your Next Vehicle", "If you are trading in, browse our current stock and arrange a viewing."],
];

export const qualityCopy = [
  "Signet Motors sources Japanese vehicles directly from auctions, with a focus on Toyota and Lexus. Our minimum standard is 4.5 Japanese auction grade.",
  "Auction sheets provide information about the vehicle’s recorded condition, mileage, damage and rust. This information helps buyers ask informed questions before purchasing.",
];
export const qualityChecks = [
  ["Auction grade", "An initial indication of recorded condition."], ["Condition", ""],
  ["Compliance", "NZ compliance requirements and checks."], ["Mileage and history", "Available odometer details and vehicle records."],
  ["Preparation", "Servicing, mechanical checks and grooming."], ["Value", "Quality vehicles at reasonable prices."],
];
export const preparationCopy = "Quality involves more than selecting a suitable vehicle at the auction. Preparation, compliance and documentation also help buyers understand what they are purchasing.";
export const preparationItems = ["NZ compliance inspection processes", "Odometer certification through recognised import processes", "Mechanical and electrical checks", "Full service and vehicle grooming", "Six months registration and one year WOF", "Dealership Warranty"];
export const grades = [["6", "Near-new condition, usually with very low kilometres"], ["5", "Excellent condition with minimal signs of use"], ["4.5", "High-grade used condition"], ["4", "Good used condition, with some wear possible"], ["3.5 and below", "More visible wear or repair requirements may be present"], ["R / RA", "Generally indicates accident or repair history"]];
