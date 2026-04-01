import { Category, Inquiry, Product, Review, SiteSettings } from '@/types';

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export const categories: Category[] = [
  {
    id: 'mini-sandwiches',
    name: 'Mini Sandwiches',
    slug: 'mini-sandwiches',
    description: 'Handcrafted savory bites made for shareable moments.',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'mini-burgers',
    name: 'Mini Burgers',
    slug: 'mini-burgers',
    description: 'Premium party sliders with fresh fillings and soft buns.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'baked-delights',
    name: 'Baked Delights',
    slug: 'baked-delights',
    description: 'Warm croissants, pastries and sweet mini treats.',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80'
  }
];

export const products: Product[] = [
  {
    id: 'honey-brie-mini-sandwich',
    name: 'Honey Brie Mini Sandwich',
    slug: 'honey-brie-mini-sandwich',
    shortDescription: 'Soft brioche, melted brie, fig jam and arugula.',
    fullDescription: 'A bright, elegant mini sandwich designed for celebrations and cozy gatherings. Perfect for birthdays, brunch gifts, and stylish catering tables.',
    categoryId: 'mini-sandwiches',
    coverImage: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=80'
    ],
    basePrice: 24,
    sizes: [
      { name: 'Tray of 12', price: 24, pieces: 12 },
      { name: 'Tray of 24', price: 44, pieces: 24 }
    ],
    flavors: [
      { name: 'Classic Honey Brie' },
      { name: 'Herb & Lemon' },
      { name: 'Smoked Salmon' }
    ],
    pieces: 12,
    servingInfo: 'Serves 8-12 guests in cocktail style.',
    notes: 'Best enjoyed within 2 hours of delivery. Custom flavor combinations are available.',
    isAvailable: true,
    isFeatured: true,
    isBestSeller: true,
    sortOrder: 1,
    createdAt: '2026-03-10T08:00:00Z',
    updatedAt: '2026-03-18T14:00:00Z'
  },
  {
    id: 'petite-burger-box',
    name: 'Petite Burger Box',
    slug: 'petite-burger-box',
    shortDescription: 'Juicy mini burgers with gourmet toppings.',
    fullDescription: 'A premium burger box for baby showers, office events, or intimate celebrations. Packed with flavor, easy to share, and dressed with fresh ingredients.',
    categoryId: 'mini-burgers',
    coverImage: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80'
    ],
    basePrice: 28,
    sizes: [
      { name: 'Box of 10', price: 28, pieces: 10 },
      { name: 'Box of 20', price: 52, pieces: 20 }
    ],
    flavors: [
      { name: 'Classic Cheddar' },
      { name: 'Spicy Smash' },
      { name: 'BBQ & Caramelized Onion' }
    ],
    pieces: 10,
    servingInfo: 'A satisfying treat for gatherings and gift tables.',
    notes: 'Packaged with paper wrappers for easy passing around.',
    isAvailable: true,
    isFeatured: true,
    isBestSeller: false,
    sortOrder: 2,
    createdAt: '2026-03-12T08:00:00Z',
    updatedAt: '2026-03-18T14:00:00Z'
  },
  {
    id: 'mini-croissant-sampler',
    name: 'Mini Croissant Sampler',
    slug: 'mini-croissant-sampler',
    shortDescription: 'Buttery croissant bites with sweet and savory fillings.',
    fullDescription: 'A soft, elegant pastry assortment perfect for brunch events, engagement parties, and thoughtful gifting. Includes classic almond, chocolate, and ham-cheese options.',
    categoryId: 'baked-delights',
    coverImage: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=80'
    ],
    basePrice: 18,
    sizes: [
      { name: 'Pack of 8', price: 18, pieces: 8 },
      { name: 'Pack of 16', price: 34, pieces: 16 }
    ],
    flavors: [
      { name: 'Almond Cream' },
      { name: 'Chocolate Hazelnut' },
      { name: 'Savory Ham & Swiss' }
    ],
    pieces: 8,
    servingInfo: 'Ideal for sweet tables and refined brunches.',
    notes: 'Ready to serve; best warmed slightly before eating.',
    isAvailable: true,
    isFeatured: false,
    isBestSeller: true,
    sortOrder: 3,
    createdAt: '2026-03-14T08:00:00Z',
    updatedAt: '2026-03-18T14:00:00Z'
  }
];

export const reviews: Review[] = [
  {
    id: 'review-01',
    customerName: 'Sofia M.',
    text: 'MiniPany made our baby shower dreamy. Everything arrived on time and looked so elegant—we got compliments all evening!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
    createdAt: '2026-03-21T09:00:00Z'
  },
  {
    id: 'review-02',
    customerName: 'Lena R.',
    text: 'The flavors are beautifully balanced and the mini sandwiches were the star of our engagement party.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
    createdAt: '2026-03-25T10:30:00Z'
  }
];

export const siteSettings: SiteSettings = {
  heroTitle: 'MiniPany: Premium Mini Catering for Every Celebration',
  heroSubtitle: 'Delicious mini sandwiches, burgers, croissants, and party trays crafted for birthdays, weddings, and intimate gatherings.',
  heroPrimaryCta: 'Browse the menu',
  heroSecondaryCta: 'Request a quote',
  aboutText: 'MiniPany is a warm bakery brand built for joyful moments. We create premium mini bites and curated catering boxes with a soft, modern aesthetic and a focus on beautiful presentation.',
  cateringText: 'Our catering makes planning simple: choose a package, customize flavors, and enjoy beautifully styled mini food for your next event.',
  whatsappNumber: process.env.MINIPANY_WHATSAPP_NUMBER || '+1234567890',
  instagramUrl: process.env.MINIPANY_INSTAGRAM_URL || 'https://www.instagram.com/minipany',
  address: '123 Sweet Street, Cityville',
  openingHours: 'Mon–Sat 9:00 AM – 6:00 PM'
};

export const inquiries: Inquiry[] = [
  {
    id: 'inquiry-01',
    customerName: 'Ana G.',
    phone: '+1 555 333 2222',
    message: 'Hi! I would like a custom order for 50 mini sandwiches for a baby shower next Saturday.',
    inquiryType: 'Custom Order',
    productReference: 'Honey Brie Mini Sandwich',
    createdAt: '2026-03-28T12:15:00Z',
    status: 'new'
  }
];

export function getProducts() {
  return [...products].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function createProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) {
  const next: Product = {
    ...product,
    id: createId('product'),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  products.push(next);
  return next;
}

export function updateProduct(id: string, updates: Partial<Product>) {
  const product = getProductById(id);
  if (!product) return null;
  Object.assign(product, { ...updates, updatedAt: new Date().toISOString() });
  return product;
}

export function deleteProduct(id: string) {
  const index = products.findIndex((product) => product.id === id);
  if (index === -1) return false;
  products.splice(index, 1);
  return true;
}

export function duplicateProduct(id: string) {
  const original = getProductById(id);
  if (!original) return null;
  const copy: Product = {
    ...original,
    id: createId('product'),
    name: `${original.name} (Copy)`,
    slug: `${original.slug}-copy-${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  products.push(copy);
  return copy;
}

export function getCategories() {
  return [...categories];
}

export function getCategoryById(id: string) {
  return categories.find((category) => category.id === id);
}

export function createCategory(category: Omit<Category, 'id'>) {
  const next: Category = {
    ...category,
    id: createId('category')
  };
  categories.push(next);
  return next;
}

export function updateCategory(id: string, updates: Partial<Category>) {
  const category = getCategoryById(id);
  if (!category) return null;
  Object.assign(category, updates);
  return category;
}

export function deleteCategory(id: string) {
  const index = categories.findIndex((category) => category.id === id);
  if (index === -1) return false;
  categories.splice(index, 1);
  return true;
}

export function getReviews() {
  return [...reviews];
}

export function getSiteSettings() {
  return { ...siteSettings };
}

export function updateSiteSettings(updates: Partial<SiteSettings>) {
  Object.assign(siteSettings, updates);
  return getSiteSettings();
}

export function getInquiries() {
  return [...inquiries];
}

export function createInquiry(inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) {
  const next: Inquiry = {
    ...inquiry,
    id: createId('inquiry'),
    createdAt: new Date().toISOString(),
    status: 'new'
  };
  inquiries.unshift(next);
  return next;
}

export function updateInquiryStatus(id: string, status: Inquiry['status']) {
  const inquiry = inquiries.find((item) => item.id === id);
  if (!inquiry) return null;
  inquiry.status = status;
  return inquiry;
}
