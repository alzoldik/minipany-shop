import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createProduct, getProducts } from '@/lib/data';

const productSchema = z.object({
    name: z.string().min(3),
    slug: z.string().min(3),
    shortDescription: z.string().min(10),
    fullDescription: z.string().min(10),
    categoryId: z.string().min(1),
    coverImage: z.string().url().optional().default('https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80'),
    basePrice: z.number().min(1),
    sizes: z.array(z.object({ name: z.string(), price: z.number().min(0), pieces: z.number().min(1).optional() })).optional().default([]),
    flavors: z.array(z.object({ name: z.string(), extraPrice: z.number().min(0).optional() })).optional().default([]),
    pieces: z.number().min(1).optional(),
    servingInfo: z.string().optional().nullable(),
    notes: z.string().optional().nullable(),
    isAvailable: z.boolean().optional().default(true),
    isFeatured: z.boolean().optional().default(false),
    isBestSeller: z.boolean().optional().default(false),
    sortOrder: z.number().optional().default(99)
});

export async function GET() {
    return NextResponse.json(getProducts());
}

export async function POST(request: NextRequest) {
    const body = await request.json();
    const parse = productSchema.safeParse(body);
    if (!parse.success) {
        return NextResponse.json({ error: parse.error.flatten() }, { status: 400 });
    }

    const product = createProduct({
        ...parse.data,
        servingInfo: parse.data.servingInfo === null ? undefined : parse.data.servingInfo,
        notes: parse.data.notes === null ? undefined : parse.data.notes,
        images: [parse.data.coverImage]
    });
    return NextResponse.json({ product });
}
