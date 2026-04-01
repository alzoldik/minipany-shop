export type ProductSize = {
    name: string;
    price: number;
    pieces?: number;
};

export type ProductFlavor = {
    name: string;
    extraPrice?: number;
};

export type Product = {
    id: string;
    name: string;
    slug: string;
    shortDescription: string;
    fullDescription: string;
    categoryId: string;
    coverImage: string;
    images: string[];
    basePrice: number;
    sizes: ProductSize[];
    flavors: ProductFlavor[];
    pieces?: number;
    servingInfo?: string;
    notes?: string;
    isAvailable: boolean;
    isFeatured: boolean;
    isBestSeller: boolean;
    sortOrder: number;
    createdAt: string;
    updatedAt: string;
};

export type Category = {
    id: string;
    name: string;
    slug: string;
    description: string;
    image?: string;
};

export type Review = {
    id: string;
    customerName: string;
    text: string;
    rating: number;
    image?: string;
    createdAt: string;
};

export type SiteSettings = {
    heroTitle: string;
    heroSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    aboutText: string;
    cateringText: string;
    whatsappNumber: string;
    instagramUrl: string;
    address: string;
    openingHours: string;
};

export type Inquiry = {
    id: string;
    customerName: string;
    phone: string;
    message: string;
    inquiryType: string;
    productReference?: string;
    createdAt: string;
    status: 'new' | 'read' | 'replied';
};
