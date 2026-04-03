export interface Project {
  id: string;
  title: string;
  category: "Residential" | "Commercial" | "Interior";
  location: string;
  area: string;
  budget: string;
  year: string;
  concept: string;
  problem: string;
  approach: string;
  outcome: string;
  mainImage: string;
  gallery: string[];
  beforeAfter?: {
    before: string;
    after: string;
  };
}

export const projects: Project[] = [
  {
    id: "the-lumina-residence",
    title: "The Lumina Residence",
    category: "Residential",
    location: "Mumbai, Maharashtra",
    area: "4,500 sq.ft",
    budget: "₹2.5 Cr+",
    year: "2025",
    concept: "Minimalist Luxury with Natural Light Integration",
    problem: "The client required a sanctuary that balanced expansive entertainment areas with absolute private seclusion, all within a dense, noisy urban footprint.",
    approach: "We employed a monolithic design language, utilizing strategic light wells, acoustic isolation, and bespoke imported materials to create an inward-looking oasis.",
    outcome: "A 4,500 sq.ft residence that feels entirely detached from the city noise, increasing the property's market valuation by 40%.",
    mainImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687644-aac4c15a57b4?q=80&w=2053&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18efc2291?q=80&w=2070&auto=format&fit=crop"
    ],
    beforeAfter: {
      before: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?q=80&w=2069&auto=format&fit=crop",
      after: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop"
    }
  },
  {
    id: "aurora-corporate-hq",
    title: "Aurora Corporate HQ",
    category: "Commercial",
    location: "Pune, Maharashtra",
    area: "12,000 sq.ft",
    budget: "₹5 Cr+",
    year: "2024",
    concept: "Modern Brutalism meets Corporate Elegance",
    problem: "A rapidly scaling tech firm needed a headquarters that reflected their market dominance while fostering deep work and executive privacy.",
    approach: "Implemented brutalist concrete elements softened by biophilic design, custom acoustic timber paneling, and automated environmental controls.",
    outcome: "A 12,000 sq.ft flagship office that improved employee retention by 25% and serves as a powerful client acquisition tool.",
    mainImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2069&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070&auto=format&fit=crop"
    ]
  },
  {
    id: "zenith-penthouse",
    title: "Zenith Penthouse",
    category: "Interior",
    location: "Bengaluru, Karnataka",
    area: "3,200 sq.ft",
    budget: "₹1.8 Cr+",
    year: "2025",
    concept: "Contemporary Opulence",
    problem: "The bare-shell penthouse lacked character and spatial flow, requiring a complete transformation into a high-end hosting venue.",
    approach: "Utilized imported Italian marbles, custom brass fixtures, and curated art pieces to establish a design language of understated wealth.",
    outcome: "A flawless, turnkey interior execution delivered 3 weeks ahead of schedule, resulting in a feature in Architectural Digest.",
    mainImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?q=80&w=1974&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop"
    ]
  },
  {
    id: "the-oak-retreat",
    title: "The Oak Retreat",
    category: "Residential",
    location: "Lonavala, Maharashtra",
    area: "6,000 sq.ft",
    budget: "₹3.5 Cr+",
    year: "2023",
    concept: "Biophilic Design in a Hill Station Context",
    problem: "The client wanted a weekend home that felt integrated with the lush surroundings without compromising on modern luxury and climate resilience.",
    approach: "Extensive use of local stone, reclaimed wood, and expansive double-glazed facades to create a sanctuary that frames the landscape.",
    outcome: "A sustainable, ultra-luxury retreat that requires 30% less energy for climate control while offering uninterrupted panoramic views.",
    mainImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop"
    ]
  }
];
