import { Product } from './types';

export const HERO_SLIDES = [
  {
    id: 1,
    title: "DOMINATE THE TRACK",
    subtitle: "Professional Grade Carbon Fiber Helmets",
    image: "https://picsum.photos/id/1/1920/1080",
    cta: "SHOP HELMETS"
  },
  {
    id: 2,
    title: "FEEL THE APEX",
    subtitle: "Fire-Resistant Nomex Suits",
    image: "https://picsum.photos/id/146/1920/1080",
    cta: "VIEW SUITS"
  },
  {
    id: 3,
    title: "PRECISION CONTROL",
    subtitle: "High-Grip Racing Gloves",
    image: "https://picsum.photos/id/191/1920/1080",
    cta: "GRAB GLOVES"
  }
];

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Vortex Carbon X1",
    category: "Helmets",
    price: 1299.99,
    image: "https://picsum.photos/id/453/600/600",
    description: "Ultra-lightweight carbon fiber construction with advanced aerodynamic sculpting.",
    specs: ["FIA 8860-2018 Approved", "1.2kg Weight", "Anti-fog Visor"]
  },
  {
    id: 2,
    name: "Apex Pro Suit",
    category: "Suits",
    price: 899.50,
    image: "https://picsum.photos/id/338/600/600",
    description: "Breathable 3-layer Nomex construction designed for maximum comfort in high-heat cockpits.",
    specs: ["SFI 3.2A/5 Rated", "Floating Sleeves", "Stretch Panels"]
  },
  {
    id: 3,
    name: "GripMaster GT",
    category: "Gloves",
    price: 149.00,
    image: "https://picsum.photos/id/76/600/600",
    description: "External seam construction with silicone palm print for ultimate steering feedback.",
    specs: ["Pre-curved Fingers", "Elastic Wrist", "High-Tactility Leather"]
  },
  {
    id: 4,
    name: "Velocity Boots",
    category: "Footwear",
    price: 320.00,
    image: "https://picsum.photos/id/103/600/600",
    description: "Super-thin rubber sole for precise pedal control and heel-and-toe shifting.",
    specs: ["Kangaroo Leather", "Perforated Lining", "Quick-Lace System"]
  }
];

// Helper to generate 50 more products
const generateMoreProducts = (): Product[] => {
  const adjectives = ["Carbon", "Aero", "Hyper", "Nitro", "Drift", "Sonic", "Endurance", "Titanium", "Velocity", "Apex"];
  const categories = ["Helmets", "Suits", "Gloves", "Footwear", "Tech", "Accessories"];
  const nouns = {
    "Helmets": ["Visor", "Guard", "Shell", "Protector"],
    "Suits": ["Skin", "Overall", "Suit", "Armor"],
    "Gloves": ["Grip", "Paw", "Mitt", "Touch"],
    "Footwear": ["Shoe", "Boot", "Kicks", "Pedal-Pusher"],
    "Tech": ["Logger", "Display", "Sensor", "Radio"],
    "Accessories": ["Bag", "Bottle", "Cooler", "Kit"]
  };

  const products: Product[] = [...INITIAL_PRODUCTS];

  for (let i = 0; i < 50; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    // @ts-ignore
    const noun = nouns[category][Math.floor(Math.random() * nouns[category].length)];
    const name = `${adj} ${noun} ${Math.floor(Math.random() * 1000)}`;
    
    products.push({
      id: 100 + i,
      name: name,
      category: category,
      price: Math.floor(Math.random() * 2000) + 50,
      image: `https://picsum.photos/seed/${100 + i}/600/600`,
      description: `Professional grade ${category.toLowerCase()} designed for extreme racing conditions. Engineered for performance and durability.`,
      specs: ["FIA Approved", "Lightweight", "Pro Spec"]
    });
  }
  return products;
};

export const PRODUCTS = generateMoreProducts();

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Alex Rivera",
    role: "GT3 Champion",
    image: "https://picsum.photos/id/1005/100/100",
    rating: 5,
    comment: "The carbon fiber helmet I bought saved my life on the Nürburgring. Incredibly light and the aero is unmatched. Apex Velocity is the real deal."
  },
  {
    id: 2,
    name: "Sarah Chen",
    role: "Formula Drift Pro",
    image: "https://picsum.photos/id/338/100/100",
    rating: 5,
    comment: "I need suits that breathe when the cabin hits 50°C. The Apex Pro Suit is a game changer. Super fast shipping to Japan too!"
  },
  {
    id: 3,
    name: "Marcus Weber",
    role: "Endurance Racer",
    image: "https://picsum.photos/id/64/100/100",
    rating: 5,
    comment: "The AI consultant helped me pick the exact gloves for wet conditions. The grip was phenomenal during the 24h race. Highly recommended."
  }
];