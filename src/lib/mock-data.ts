// ═══════════════════════════════════════════
// NAIROBI SOLE — Mock Data
// ═══════════════════════════════════════════

export interface Product {
  id: string;
  handle: string;
  title: string;
  brand: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  category: 'lifestyle' | 'performance' | 'limited';
  sizes: { size: string; available: boolean; variantId?: string }[];
  images: string[];
  description: string;
  careGuide: string[];
  tags: string[];
  isNew: boolean;
}

// High-quality sneaker images from Unsplash
const sneakerImages = {
  nike1: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80',
  ],
  nike2: [
    'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&q=80',
    'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800&q=80',
  ],
  jordan: [
    'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=800&q=80',
    'https://images.unsplash.com/photo-1585523059876-1db726b7690d?w=800&q=80',
  ],
  nb: [
    'https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&q=80',
    'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=800&q=80',
  ],
  adidas: [
    'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=800&q=80',
    'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80',
  ],
  yeezy: [
    'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=800&q=80',
    'https://images.unsplash.com/photo-1584735174914-9b8a00300d11?w=800&q=80',
  ],
  puma: [
    'https://images.unsplash.com/photo-1608379743498-63cc4e91f02a?w=800&q=80',
    'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80',
  ],
  converse: [
    'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800&q=80',
    'https://images.unsplash.com/photo-1494496195158-c3becb4f2475?w=800&q=80',
  ],
  retro: [
    'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&q=80',
    'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&q=80',
  ],
  running: [
    'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80',
    'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&q=80',
  ],
  white: [
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80',
    'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80',
  ],
  hightop: [
    'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&q=80',
    'https://images.unsplash.com/photo-1520256862855-398228c41684?w=800&q=80',
  ],
};

const standardSizes = [
  { size: 'EU 38', available: true },
  { size: 'EU 39', available: true },
  { size: 'EU 40', available: true },
  { size: 'EU 41', available: true },
  { size: 'EU 42', available: true },
  { size: 'EU 43', available: false },
  { size: 'EU 44', available: true },
  { size: 'EU 45', available: true },
  { size: 'EU 46', available: false },
];

const standardCare = [
  'Remove laces and insoles before cleaning',
  'Use a soft brush with mild soap and warm water',
  'Air dry at room temperature — never use direct heat',
  'Store in a cool, dry place away from direct sunlight',
  'Use shoe trees to maintain shape',
];

export const products: Product[] = [
  {
    id: 'ns-001',
    handle: 'air-max-90-essential',
    title: 'Air Max 90 Essential',
    brand: 'Nike',
    price: 18500,
    compareAtPrice: 22000,
    currency: 'KES',
    category: 'lifestyle',
    sizes: standardSizes,
    images: sneakerImages.nike1,
    description: 'The Nike Air Max 90 stays true to its OG running roots with the iconic Waffle outsole, stitched overlays and classic TPU accents. Fresh colors give a modern look while Max Air cushioning adds comfort to your journey.',
    careGuide: standardCare,
    tags: ['new-drop', 'bestseller'],
    isNew: true,
  },
  {
    id: 'ns-002',
    handle: 'jordan-1-retro-high-og',
    title: 'Jordan 1 Retro High OG',
    brand: 'Jordan',
    price: 24500,
    currency: 'KES',
    category: 'limited',
    sizes: [
      { size: 'EU 39', available: true },
      { size: 'EU 40', available: true },
      { size: 'EU 41', available: false },
      { size: 'EU 42', available: true },
      { size: 'EU 43', available: true },
      { size: 'EU 44', available: false },
      { size: 'EU 45', available: true },
    ],
    images: sneakerImages.jordan,
    description: 'The Air Jordan 1 Retro High remakes the classic sneaker with new leather and textile construction, reimagining the iconic silhouette for today. Premium materials satisfy the most discerning sneaker collectors.',
    careGuide: standardCare,
    tags: ['new-drop', 'limited-edition'],
    isNew: true,
  },
  {
    id: 'ns-003',
    handle: 'ultraboost-light',
    title: 'Ultraboost Light',
    brand: 'Adidas',
    price: 28000,
    compareAtPrice: 32000,
    currency: 'KES',
    category: 'performance',
    sizes: standardSizes,
    images: sneakerImages.adidas,
    description: 'Experience incredible energy return with the Ultraboost Light. Featuring a Light BOOST midsole, this is the lightest Ultraboost ever. A Primeknit+ upper hugs your foot while Continental Rubber outsole grips every surface.',
    careGuide: standardCare,
    tags: ['bestseller'],
    isNew: false,
  },
  {
    id: 'ns-004',
    handle: 'new-balance-550',
    title: '550',
    brand: 'New Balance',
    price: 16500,
    currency: 'KES',
    category: 'lifestyle',
    sizes: standardSizes.map((s, i) => ({ ...s, available: i !== 5 })),
    images: sneakerImages.nb,
    description: 'Originally released in 1989, the New Balance 550 returns as a timeless court classic. Clean leather construction and subtle branding make this a wardrobe staple for any sneakerhead who values understated style.',
    careGuide: standardCare,
    tags: ['new-drop'],
    isNew: true,
  },
  {
    id: 'ns-005',
    handle: 'yeezy-350-v2',
    title: '350 V2 Slate',
    brand: 'Yeezy',
    price: 35000,
    currency: 'KES',
    category: 'limited',
    sizes: [
      { size: 'EU 40', available: true },
      { size: 'EU 41', available: false },
      { size: 'EU 42', available: true },
      { size: 'EU 43', available: true },
      { size: 'EU 44', available: false },
    ],
    images: sneakerImages.yeezy,
    description: 'The Yeezy 350 V2 features a Primeknit upper with a distinctive center stitching detail. The BOOST cushioned midsole provides unmatched comfort. A cultural icon that needs no introduction.',
    careGuide: standardCare,
    tags: ['limited-edition'],
    isNew: false,
  },
  {
    id: 'ns-006',
    handle: 'air-force-1-07',
    title: "Air Force 1 '07",
    brand: 'Nike',
    price: 14500,
    currency: 'KES',
    category: 'lifestyle',
    sizes: standardSizes.map(s => ({ ...s, available: true })),
    images: sneakerImages.white,
    description: "The radiance lives on in the Nike Air Force 1 '07, the basketball original that puts a fresh spin on what you know best: crisp overlays, clean finishes and the perfect amount of flash to make you shine.",
    careGuide: standardCare,
    tags: ['bestseller', 'classic'],
    isNew: false,
  },
  {
    id: 'ns-007',
    handle: 'puma-suede-classic',
    title: 'Suede Classic XXI',
    brand: 'Puma',
    price: 11500,
    currency: 'KES',
    category: 'lifestyle',
    sizes: standardSizes,
    images: sneakerImages.puma,
    description: 'The PUMA Suede debuted on the court in 1968 and has been an icon of street culture ever since. This latest version features a premium suede upper, a padded collar for comfort, and the signature formstrip.',
    careGuide: standardCare,
    tags: ['classic'],
    isNew: false,
  },
  {
    id: 'ns-008',
    handle: 'chuck-70-hi',
    title: 'Chuck 70 Hi',
    brand: 'Converse',
    price: 13000,
    currency: 'KES',
    category: 'lifestyle',
    sizes: standardSizes,
    images: sneakerImages.converse,
    description: 'A remastered icon that features premium canvas, vintage details, and improved OrthoLite cushioning. The Chuck 70 stays true to the original while adding modern comfort for all-day wear.',
    careGuide: standardCare,
    tags: [],
    isNew: false,
  },
  {
    id: 'ns-009',
    handle: 'nike-dunk-low-retro',
    title: 'Dunk Low Retro',
    brand: 'Nike',
    price: 15500,
    compareAtPrice: 18000,
    currency: 'KES',
    category: 'lifestyle',
    sizes: standardSizes,
    images: sneakerImages.retro,
    description: 'Created for the hardwood but taken to the streets, the Nike Dunk Low Retro returns with crisp overlays and original team colors. This basketball icon channels 80s vibes with premium leather construction.',
    careGuide: standardCare,
    tags: ['new-drop', 'bestseller'],
    isNew: true,
  },
  {
    id: 'ns-010',
    handle: 'pegasus-41',
    title: 'Pegasus 41',
    brand: 'Nike',
    price: 19500,
    currency: 'KES',
    category: 'performance',
    sizes: standardSizes.map(s => ({ ...s, available: true })),
    images: sneakerImages.running,
    description: 'Responsive cushioning in the Pegasus provides an energized ride for everyday road running. The breathable mesh upper delivers a secure fit from the first run. ReactX foam gives 13% more energy return.',
    careGuide: standardCare,
    tags: ['performance'],
    isNew: false,
  },
  {
    id: 'ns-011',
    handle: 'air-max-dn',
    title: 'Air Max Dn',
    brand: 'Nike',
    price: 22000,
    currency: 'KES',
    category: 'lifestyle',
    sizes: standardSizes,
    images: sneakerImages.nike2,
    description: "Inspired by a new generation's love of Air, the Air Max Dn features an all-new Dynamic Air unit system delivering a reactive, bouncy feel with every step. A bold silhouette for the modern sneakerhead.",
    careGuide: standardCare,
    tags: ['new-drop'],
    isNew: true,
  },
  {
    id: 'ns-012',
    handle: 'jordan-4-retro',
    title: 'Jordan 4 Retro SE',
    brand: 'Jordan',
    price: 29000,
    currency: 'KES',
    category: 'limited',
    sizes: [
      { size: 'EU 40', available: true },
      { size: 'EU 41', available: true },
      { size: 'EU 42', available: false },
      { size: 'EU 43', available: true },
      { size: 'EU 44', available: true },
    ],
    images: sneakerImages.hightop,
    description: 'The Air Jordan 4 returned in a special edition colorway that celebrates the heritage of the game. Premium nubuck and mesh construction with visible Air in the heel offers legendary cushioning and support.',
    careGuide: standardCare,
    tags: ['limited-edition', 'new-drop'],
    isNew: true,
  },
];

export function getProductByHandle(handle: string): Product | undefined {
  return products.find(p => p.handle === handle);
}

export function getNewDrops(): Product[] {
  return products.filter(p => p.isNew);
}

export function getRelatedProducts(currentId: string, limit = 4): Product[] {
  return products.filter(p => p.id !== currentId).slice(0, limit);
}

export function formatPrice(amount: number): string {
  return `KES ${amount.toLocaleString('en-KE')}`;
}

export const brands = ['Nike', 'Jordan', 'Adidas', 'Yeezy', 'New Balance', 'Puma', 'Converse'];
export const categories = ['lifestyle', 'performance', 'limited'] as const;
export const priceRanges = [
  { label: 'Under KES 15,000', min: 0, max: 15000 },
  { label: 'KES 15,000 — 25,000', min: 15000, max: 25000 },
  { label: 'Over KES 25,000', min: 25000, max: Infinity },
];
