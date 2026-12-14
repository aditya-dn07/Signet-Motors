export type StockExample = {
  id: string;
  title: string;
  price: number;
  kilometres: number;
  fuel: "Hybrid" | "Petrol";
  engineCc: number;
  highlights: string[];
  inTransit?: boolean;
};

export type ModelStock = {
  count: number;
  fromPrice: number;
  toPrice: number;
  years: [number, number];
  fuelCounts: Record<string, number>;
  variants: { name: string; count: number }[];
  examples: StockExample[];
};

// A manually verified snapshot, not a live stock feed. Source: all 13 pages of
// Signet Motors' dealer listings on Trade Me, inspected 14 December 2026.
export const stockSnapshot = {
  checkedAt: "2026-12-14",
  checkedLabel: "14 Dec 2026",
  dealerUrl: "https://www.trademe.co.nz/a/motors/dealer/signet-motors",
  carListings: 276,
  boatListings: 2,
  coveredCarListings: 228,
  otherCarListings: 48,
};

export const stockListingUrl = (id: string) => `https://www.trademe.co.nz/a/listing/${id}`;
export const stockMoney = (price: number) => `$${price.toLocaleString("en-NZ")}`;

export const modelStock: Record<string, ModelStock> = {
  "Lexus RX": {
    count:16,fromPrice:26990,toPrice:59990,years:[2014,2021],fuelCounts:{Hybrid:16},
    variants:[{name:"RX 450h",count:13},{name:"RX 450hL",count:3}],
    examples:[
      {id:"5634526798",title:"2018 Lexus RX 450h",price:44500,kilometres:71200,fuel:"Hybrid",engineCc:3500,highlights:["360° camera","Leather","New tyres"]},
      {id:"5621313119",title:"2018 Lexus RX 450hL",price:52990,kilometres:67700,fuel:"Hybrid",engineCc:3500,highlights:["7 seats","360° camera","E-FOUR"]},
      {id:"5445075637",title:"2020 Lexus RX 450h L",price:53990,kilometres:61400,fuel:"Hybrid",engineCc:3500,highlights:["Leather","High specification"]},
    ],
  },
  "Lexus IS": {
    count:13,fromPrice:22990,toPrice:51990,years:[2014,2023],fuelCounts:{Hybrid:13},variants:[{name:"IS 300h",count:13}],
    examples:[
      {id:"6172648060",title:"2015 Lexus IS 300h",price:24990,kilometres:60300,fuel:"Hybrid",engineCc:2500,highlights:["Reversing camera","Dark interior","Cruise control"]},
      {id:"6170733592",title:"2015 Lexus IS 300h L",price:23990,kilometres:73800,fuel:"Hybrid",engineCc:2500,highlights:["AA report available","Radar","High specification"]},
      {id:"6161815995",title:"2020 Lexus IS 300h",price:34990,kilometres:76700,fuel:"Hybrid",engineCc:2500,highlights:["Facelift","Reversing camera","Radar"]},
    ],
  },
  "Toyota Alphard": {
    count:25,fromPrice:22990,toPrice:66990,years:[2013,2023],fuelCounts:{Hybrid:16,Petrol:9},variants:[{name:"Hybrid",count:16},{name:"Petrol",count:9}],
    examples:[
      {id:"6250605192",title:"2021 Toyota Alphard SR C",price:49990,kilometres:73200,fuel:"Hybrid",engineCc:2500,highlights:["Leather","Radar","Reversing camera"],inTransit:true},
      {id:"6229953610",title:"2013 Toyota Alphard SR",price:22990,kilometres:96900,fuel:"Hybrid",engineCc:2400,highlights:["7 seats","E-FOUR","Reversing camera"]},
      {id:"6211298158",title:"2022 Toyota Alphard G F",price:48990,kilometres:89700,fuel:"Hybrid",engineCc:2500,highlights:["Leather","Radar","Reversing camera"],inTransit:true},
    ],
  },
  "Toyota Harrier": {
    count:6,fromPrice:26990,toPrice:42990,years:[2015,2024],fuelCounts:{Hybrid:6},variants:[{name:"Hybrid",count:6}],
    examples:[
      {id:"6216568958",title:"2023 Toyota Harrier G",price:41500,kilometres:68600,fuel:"Hybrid",engineCc:2500,highlights:["New shape","Reversing camera"]},
      {id:"6183685563",title:"2024 Toyota Harrier G",price:42990,kilometres:67800,fuel:"Hybrid",engineCc:2500,highlights:["New shape","High specification","Reversing camera"]},
      {id:"6144973615",title:"2023 Toyota Harrier Z",price:41990,kilometres:80800,fuel:"Hybrid",engineCc:2500,highlights:["New shape","Top specification","Reversing camera"]},
    ],
  },
  "Toyota Aqua": {
    count:16,fromPrice:6990,toPrice:17990,years:[2014,2021],fuelCounts:{Hybrid:16},variants:[{name:"Hybrid",count:16}],
    examples:[
      {id:"6265488806",title:"2014 Toyota Aqua L",price:6990,kilometres:137700,fuel:"Hybrid",engineCc:1500,highlights:["Reversing camera"]},
      {id:"6255974059",title:"2017 Toyota Aqua Crossover",price:15590,kilometres:94700,fuel:"Hybrid",engineCc:1500,highlights:["Crossover","Dark interior"]},
      {id:"6222772682",title:"2017 Toyota Aqua S",price:13990,kilometres:68800,fuel:"Hybrid",engineCc:1500,highlights:["Reversing camera","Dark interior"]},
    ],
  },
  "Toyota Prius": {
    count:35,fromPrice:13990,toPrice:35990,years:[2014,2024],fuelCounts:{Hybrid:29,"Plug-in hybrid":6},variants:[{name:"Hybrid / Alpha",count:29},{name:"Plug-in hybrid",count:6}],
    examples:[
      {id:"6255958681",title:"2014 Toyota Prius Alpha STS",price:14990,kilometres:82000,fuel:"Hybrid",engineCc:1800,highlights:["5 seats","Dark interior","Reversing camera"]},
      {id:"6250538573",title:"2015 Toyota Prius S",price:14800,kilometres:86400,fuel:"Hybrid",engineCc:1800,highlights:["Reversing camera","Dark interior"]},
      {id:"6250538567",title:"2014 Toyota Prius Alpha S",price:16590,kilometres:90700,fuel:"Hybrid",engineCc:1800,highlights:["7 seats","Dark interior","Reversing camera"]},
    ],
  },
  "Lexus NX": {
    count:5,fromPrice:31500,toPrice:45990,years:[2015,2020],fuelCounts:{Hybrid:5},variants:[{name:"NX 300h",count:5}],
    examples:[
      {id:"6183566667",title:"2019 Lexus NX 300h F Sport",price:40990,kilometres:76000,fuel:"Hybrid",engineCc:2500,highlights:["F Sport","Leather","360° cameras"]},
      {id:"6183468797",title:"2019 Lexus NX 300h L",price:41990,kilometres:25900,fuel:"Hybrid",engineCc:2500,highlights:["Leather","360° camera","New tyres"]},
      {id:"5775085929",title:"2019 Lexus NX 300h F Sport",price:43500,kilometres:52200,fuel:"Hybrid",engineCc:2500,highlights:["Head-up display","Leather","360° cameras"]},
    ],
  },
  "Lexus CT": {
    count:1,fromPrice:15990,toPrice:15990,years:[2013,2013],fuelCounts:{Hybrid:1},variants:[{name:"CT 200h",count:1}],
    examples:[{id:"5723409135",title:"2013 Lexus CT 200h C",price:15990,kilometres:79000,fuel:"Hybrid",engineCc:1800,highlights:["4.5 auction grade","New tyres","Dark interior"]}],
  },
  "Toyota Spade": {
    count:6,fromPrice:8990,toPrice:10990,years:[2013,2016],fuelCounts:{Petrol:6},variants:[{name:"Petrol",count:6}],
    examples:[
      {id:"6255985277",title:"2015 Toyota Spade G",price:10990,kilometres:69400,fuel:"Petrol",engineCc:1500,highlights:["Sliding door","Dark interior","Reversing camera"]},
      {id:"5860297053",title:"2015 Toyota Spade F",price:9990,kilometres:82100,fuel:"Petrol",engineCc:1500,highlights:["Sliding door","Dark interior","Reversing camera"]},
      {id:"5882063211",title:"2016 Toyota Spade F",price:10590,kilometres:85100,fuel:"Petrol",engineCc:1500,highlights:["Sliding door","Dark interior","Reversing camera"]},
    ],
  },
  "Lexus GS/IS 350": {
    count:9,fromPrice:18990,toPrice:40990,years:[2015,2019],fuelCounts:{Petrol:9},variants:[{name:"GS 350",count:4},{name:"IS 350",count:5}],
    examples:[
      {id:"6279366504",title:"2015 Lexus GS 350",price:18990,kilometres:56700,fuel:"Petrol",engineCc:3456,highlights:["Leather","V6","Reversing camera"],inTransit:true},
      {id:"6183589333",title:"2019 Lexus IS 350 L",price:37500,kilometres:21100,fuel:"Petrol",engineCc:3500,highlights:["Leather","V6","Radar"]},
      {id:"6222670044",title:"2019 Lexus GS 350",price:38990,kilometres:79100,fuel:"Petrol",engineCc:3456,highlights:["New shape","Leather","Radar"],inTransit:true},
    ],
  },
  "Lexus LS": {
    count:5,fromPrice:29990,toPrice:79990,years:[2013,2020],fuelCounts:{Petrol:1,Hybrid:4},variants:[{name:"LS 500",count:1},{name:"LS 500h",count:3},{name:"LS 600",count:1}],
    examples:[
      {id:"4840757717",title:"2018 Lexus LS 500",price:57990,kilometres:65000,fuel:"Petrol",engineCc:3500,highlights:["Leather","Turbo","Apple CarPlay"]},
      {id:"5872006741",title:"2020 Lexus LS 500h",price:68990,kilometres:52500,fuel:"Hybrid",engineCc:3500,highlights:["4.5 auction grade","Warranty","360° cameras"]},
      {id:"5527783966",title:"2013 Lexus LS 600 C",price:29990,kilometres:73200,fuel:"Hybrid",engineCc:5000,highlights:["Leather","High specification","New tyres"]},
    ],
  },
  "Toyota C-HR": {
    count:72,fromPrice:22500,toPrice:33990,years:[2017,2021],fuelCounts:{Hybrid:72},variants:[{name:"Hybrid",count:72}],
    examples:[
      {id:"6279384487",title:"2019 Toyota C-HR S GR",price:31500,kilometres:58900,fuel:"Hybrid",engineCc:1800,highlights:["360° camera","Blind spot monitor","New tyres"],inTransit:true},
      {id:"6255943258",title:"2018 Toyota C-HR G",price:25590,kilometres:31100,fuel:"Hybrid",engineCc:1800,highlights:["Warranty","Radar","Dark interior"]},
      {id:"6255929192",title:"2019 Toyota C-HR G",price:27590,kilometres:18100,fuel:"Hybrid",engineCc:1800,highlights:["Warranty","Radar","Blind spot monitor"]},
    ],
  },
  "Toyota Estima": {
    count:19,fromPrice:17990,toPrice:31990,years:[2014,2019],fuelCounts:{Petrol:15,Hybrid:4},variants:[{name:"Petrol",count:15},{name:"Hybrid",count:4}],
    examples:[
      {id:"6244995633",title:"2017 Toyota Estima Aeras",price:24990,kilometres:88100,fuel:"Petrol",engineCc:2400,highlights:["Dark interior","Reversing camera"]},
      {id:"6199828086",title:"2015 Toyota Estima Aeras",price:18500,kilometres:87500,fuel:"Petrol",engineCc:2400,highlights:["7 seats","Dark interior","Reversing camera"]},
      {id:"5268255759",title:"2016 Toyota Estima Aeras",price:29990,kilometres:83100,fuel:"Hybrid",engineCc:2400,highlights:["Cruise control","English dashboard","Reversing camera"]},
    ],
  },
};

export const getModelStock = (name: string): ModelStock | undefined => modelStock[name];
