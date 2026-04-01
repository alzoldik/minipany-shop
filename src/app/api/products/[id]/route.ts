import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { deleteProduct, getProductById, updateProduct } from '@/lib/data';

const productUpdateSchema = z.object({
    name: z.string().min(3).optional(),
    slug: z.string().min(3).optional(),
    shortDescription: z.string().min(10).optional(),
    fullDescription: z.string().min(10).optional(),
    categoryId: z.string().min(1).optional(),
    coverImage: z.string().url().optional(),
    basePrice: z.number().min(0).optional(),
    sizes: z.array(z.object({ name: z.string(), price: z.number().min(0), pieces: z.number().min(1).optional() })).optional(),
    flavors: z.array(z.object({ name: z.string(), extraPrice: z.number().min(0).optional() })).optional(),
    pieces: z.number().min(1).optional(),
    servingInfo: z.string().optional().nullable(),
    notes: z.string().optional().nullable(),
    isAvailable: z.boolean().optional(),
    isFeatured: z.boolean().optional(),
    isBestSeller: z.boolean().optional(),
    sortOrder: z.number().optional()
});

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
    const product = getProductById(params.id);
    if (!product) {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    return NextResponse.json(product);
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
    const body = await request.json();
    const parse = productUpdateSchema.safeParse(body);
    if (!parse.success) {
        return NextResponse.json({ error: parse.error.flatten() }, { status: 400 });
    }
    const updates = {
        ...parse.data,
        servingInfo: parse.data.servingInfo === null ? undefined : parse.data.servingInfo,
        notes: parse.data.notes === null ? undefined : parse.data.notes
    };
    const product = updateProduct(params.id, updates);
    if (!product) {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    return NextResponse.json(product);
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
    const deleted = deleteProduct(params.id);
    return NextResponse.json({ success: deleted });
}
