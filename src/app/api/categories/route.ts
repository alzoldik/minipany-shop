import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createCategory, getCategories } from '@/lib/data';

const categorySchema = z.object({
    name: z.string().min(2),
    slug: z.string().min(2),
    description: z.string().min(10),
    image: z.string().url().optional()
});

export async function GET() {
    return NextResponse.json(getCategories());
}

export async function POST(request: NextRequest) {
    const body = await request.json();
    const parse = categorySchema.safeParse(body);
    if (!parse.success) {
        return NextResponse.json({ error: parse.error.flatten() }, { status: 400 });
    }

    const category = createCategory(parse.data);
    return NextResponse.json({ category });
}
