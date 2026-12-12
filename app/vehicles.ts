export type Vehicle = {
  name: string;
  category: string;
  description: string;
  documentReference?: string;
  image?: string;
  brand: "Toyota" | "Lexus";
  type: "SUV" | "Sedan" | "Hatchback" | "Family";
  hybrid: boolean;
  url: string;
};

export const vehicleLabel = (vehicle: Vehicle) => [vehicle.name, vehicle.documentReference].filter(Boolean).join(" ");

const tradeMe = "https://www.trademe.co.nz/a/motors/cars/";
export const stockUrl = "https://www.trademe.co.nz/a/motors/dealer/signet-motors";
export const vehicles: Vehicle[] = [
  { name: "Lexus RX", category: "Luxury SUV", description: "Luxury SUV with premium features, spacious interior and powerful performance.", image: "20260417_141828.webp", brand: "Lexus", type: "SUV", hybrid: true, url: `${tradeMe}lexus/rx-450h/search?search_string=signet&sort_order=motorspricedesc` },
  { name: "Lexus IS", category: "Sport Economy", description: "Luxury hybrid sports sedan with bold styling, impressive fuel economy and premium features.", image: "20260417_111913.webp", brand: "Lexus", type: "Sedan", hybrid: true, url: `${tradeMe}lexus/is-300h/search?search_string=signet&sort_order=motorspriceasc` },
  { name: "Toyota Alphard", category: "Executive Luxury", description: "MPV with spacious seating, premium features and exceptional passenger comfort.", image: "IMG_9182.webp", brand: "Toyota", type: "Family", hybrid: false, url: `${tradeMe}toyota/search?search_string=signet%20vellfire&sort_order=motorspriceasc` },
  { name: "Toyota Harrier", documentReference: "2766", category: "Premium SUV", description: "Hybrid SUV, reliable, spacious and economical with practical features for everyday driving.", image: "20261123_140117.webp", brand: "Toyota", type: "SUV", hybrid: true, url: `${tradeMe}toyota/search?search_string=signet%20harrier&sort_order=motorspriceasc` },
  { name: "Toyota Aqua", documentReference: "2656", category: "Smart Economy", description: "Hybrid Hatchback with excellent fuel economy, compact design and affordable running costs.", image: "20260828_121019.webp", brand: "Toyota", type: "Hatchback", hybrid: true, url: `${tradeMe}toyota/aqua/search?search_string=signet&sort_order=motorspriceasc` },
  { name: "Toyota Prius", documentReference: "2496", category: "Eco Performance", description: "Hybrid with excellent fuel economy, modern features and a comfortable, practical interior.", image: "20260805_102628.webp", brand: "Toyota", type: "Hatchback", hybrid: true, url: `${tradeMe}toyota/prius/search?search_string=signet%20prius&sort_order=motorspriceasc` },
  { name: "Lexus NX", documentReference: "2428", category: "Urban Prestige", description: "Luxury SUV with hybrid efficiency, spacious interior and advanced safety features.", image: "20260420_115202.webp", brand: "Lexus", type: "SUV", hybrid: true, url: `${tradeMe}lexus/nx-300h/search?search_string=signet&sort_order=motorspriceasc` },
  { name: "Lexus CT", documentReference: "2655", category: "Compact Luxury", description: "Hybrid Hatchback, affordable luxury with excellent fuel economy and everyday practicality.", image: "20260822_115824.webp", brand: "Lexus", type: "Hatchback", hybrid: true, url: `${tradeMe}lexus/search?search_string=signet%20ct200h` },
  { name: "Toyota Spade", documentReference: "2379", category: "Compact Utility", description: "Compact Hatchback with sliding rear doors, spacious interior and easy access.", image: "20260421_122825.webp", brand: "Toyota", type: "Hatchback", hybrid: false, url: `${tradeMe}toyota/spade/search?search_string=signet&sort_order=motorspriceasc` },
  { name: "Lexus GS/IS 350", documentReference: "2756", category: "Street Performance", description: "Sports Sedan, powerful V6 performance, sporty styling and premium features.", image: "20261123_145005.webp", brand: "Lexus", type: "Sedan", hybrid: false, url: `${tradeMe}lexus/search?search_string=signet&sort_order=motorspriceasc&body_style=sedan&fuel_type=petrol` },
  { name: "Lexus LS", documentReference: "2488", category: "Flagship Prestige", description: "Luxury Sedan, flagship comfort, premium features and powerful performance.", image: "20260614_111537.webp", brand: "Lexus", type: "Sedan", hybrid: false, url: `${tradeMe}lexus/search?search_string=signet%20ls&sort_order=motorspriceasc` },
  { name: "Toyota C-HR", image: "toyota-c-hr.webp", category: "Hybrid SUV", description: "Compact hybrid SUV with coupe-inspired styling, sporty performance and modern technology. Stylish, practical and built to stand out.", brand: "Toyota", type: "SUV", hybrid: true, url: `${tradeMe}toyota/c-hr/search?search_string=signet&sort_order=motorspriceasc` },
  { name: "Toyota Estima", image: "toyota-estima.webp", category: "Family Vehicle", description: "Spacious family car, with a minimal impact on your fuel bill and environmental footprint.", brand: "Toyota", type: "Family", hybrid: false, url: `${stockUrl}?category=334&search_string=estima&sort_order=motorspriceasc` },
];

export const vehicleSlug = (vehicle: Vehicle) => vehicle.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const vehiclePath = (vehicle: Vehicle) => `/showroom/${vehicleSlug(vehicle)}`;
export const getVehicleBySlug = (slug: string) => vehicles.find(vehicle => vehicleSlug(vehicle) === slug);

