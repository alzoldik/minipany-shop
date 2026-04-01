import { NextRequest, NextResponse } from 'next/server';
import { updateInquiryStatus } from '@/lib/data';
import { z } from 'zod';

const statusSchema = z.object({
    status: z.enum(['new', 'read', 'replied'])
});

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
    const body = await request.json();
    const parse = statusSchema.safeParse(body);
    if (!parse.success) {
        return NextResponse.json({ error: parse.error.flatten() }, { status: 400 });
    }
    const inquiry = updateInquiryStatus(params.id, parse.data.status);
    if (!inquiry) {
        return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
    }
    return NextResponse.json(inquiry);
}
