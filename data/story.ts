export type Venture = {
  id: string;
  name: string;
  category: "Mobility" | "Energy" | "Agri" | "Water" | "Buildings" | "Industry" | "Waste" | "Finance";
  city: string;
  province: string;
  // [lng, lat]
  coordinates: [number, number];
  summary: string;
  image: string; // path under /public
};

export type YearNode = {
  year: number;
  headline: string;
  narrative: string;
  ventures: Venture[];
};

export const YEARS: YearNode[] = [
  {
    year: 2025,
    headline: "Baseline: early signals, tiny pilots, big potential",
    narrative:
      "Pakistan’s climate venture ecosystem is still early-stage. A handful of climate startups and pilots exist in major cities, mostly operating small-scale — but the talent + need is real, and the demand curve is only going up.",
    ventures: [
      {
        id: "concept-loop",
        name: "Concept Loop (early-stage pilots)",
        category: "Industry",
        city: "Lahore",
        province: "Punjab",
        coordinates: [74.3436, 31.5204],
        summary:
          "Small-scale circular economy / industrial sustainability pilots. The point: early movers exist — they just need runway and systems support.",
        image: "/scenes/2025-lahore.svg"
      },
      {
        id: "ev-khi",
        name: "EV adoption: first wave",
        category: "Mobility",
        city: "Karachi",
        province: "Sindh",
        coordinates: [67.0099, 24.8615],
        summary:
          "Early EV bikes + fleet experiments around dense corridors. Adoption is real, but charging infrastructure and financing are still bottlenecks.",
        image: "/scenes/2025-karachi.svg"
      }
    ]
  },
  {
    year: 2030,
    headline: "Scale begins: more cities, clearer playbooks",
    narrative:
      "Pilots that worked start scaling. Better capital pathways appear. Climate tech spreads beyond the biggest cities and begins proving unit economics.",
    ventures: [
      {
        id: "agri-sensors",
        name: "Precision agri: sensors + advisory",
        category: "Agri",
        city: "Multan",
        province: "Punjab",
        coordinates: [71.5249, 30.1575],
        summary:
          "Water-smart farming becomes mainstream in key crop belts, improving yields while cutting water and fertilizer waste.",
        image: "/scenes/2030-multan.svg"
      },
      {
        id: "solar-microgrids",
        name: "Solar microgrids + storage",
        category: "Energy",
        city: "Quetta",
        province: "Balochistan",
        coordinates: [66.9750, 30.1798],
        summary:
          "Off-grid + weak-grid communities get reliable power through community microgrids, unlocking SMEs and household resilience.",
        image: "/scenes/2030-quetta.svg"
      }
    ]
  },
  {
    year: 2035,
    headline: "Ecosystem era: corridors connect, industries decarbonize",
    narrative:
      "By 2035, climate ventures are not a niche — they’re infrastructure. Low-carbon manufacturing pilots mature, and green supply chains start connecting provinces.",
    ventures: [
      {
        id: "green-logistics",
        name: "Green logistics corridors",
        category: "Mobility",
        city: "Islamabad",
        province: "ICT",
        coordinates: [73.0479, 33.6844],
        summary:
          "Route optimization + electrified last-mile becomes the default across major trade routes, cutting costs and emissions.",
        image: "/scenes/2035-islamabad.svg"
      },
      {
        id: "water-reuse",
        name: "Industrial water reuse",
        category: "Water",
        city: "Faisalabad",
        province: "Punjab",
        coordinates: [73.0791, 31.4504],
        summary:
          "Textile and manufacturing clusters adopt water reuse + treatment — less groundwater stress, more export resilience.",
        image: "/scenes/2035-faisalabad.svg"
      }
    ]
  },
  {
    year: 2040,
    headline: "Target state: a low-carbon, climate-smart Pakistan",
    narrative:
      "By 2040, climate tech is everywhere — from rural energy efficiency to green construction and low-carbon industry. The ecosystem self-sustains through capital + talent pipelines.",
    ventures: [
      {
        id: "clean-cooking",
        name: "Clean cooking at rural scale",
        category: "Energy",
        city: "Gilgit",
        province: "GB",
        coordinates: [74.3080, 35.9208],
        summary:
          "High-efficiency stoves and clean fuels reduce deforestation and household pollution, improving health outcomes.",
        image: "/scenes/2040-gilgit.svg"
      },
      {
        id: "green-buildings",
        name: "Green buildings + materials",
        category: "Buildings",
        city: "Peshawar",
        province: "KPK",
        coordinates: [71.5249, 34.0151],
        summary:
          "Low-carbon materials and passive cooling are standard, lowering peak electricity demand and improving comfort.",
        image: "/scenes/2040-peshawar.svg"
      }
    ]
  }
];

export const YEAR_VALUES = YEARS.map((y) => y.year);
