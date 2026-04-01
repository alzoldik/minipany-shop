import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { deleteCategory, getCategoryById, updateCategory } from '@/lib/data';

const categoryUpdateSchema = z.object({
    name: z.string().min(2).optional(),
    slug: z.string().min(2).optional(),
    description: z.string().min(10).optional(),
    image: z.string().url().optional().nullable()
});

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
    const category = getCategoryById(params.id);
    if (!category) {
        return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }
    return NextResponse.json(category);
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
    const body = await request.json();
    const parse = categoryUpdateSchema.safeParse(body);
    if (!parse.success) {
        return NextResponse.json({ error: parse.error.flatten() }, { status: 400 });
    }
    const updates = {
        ...parse.data,
        image: parse.data.image === null ? undefined : parse.data.image
    };
    const category = updateCategory(params.id, updates);
    if (!category) {
        return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }
    return NextResponse.json(category);
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
    const deleted = deleteCategory(params.id);
    return NextResponse.json({ success: deleted });
}
