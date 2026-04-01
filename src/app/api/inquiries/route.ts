import { NextRequest, NextResponse } from 'next/server';
import { createInquiry, getInquiries } from '@/lib/data';
import { z } from 'zod';

const inquirySchema = z.object({
    customerName: z.string().min(2),
    phone: z.string().min(5),
    message: z.string().min(10),
    inquiryType: z.string().min(3),
    productReference: z.string().optional().nullable()
});

export async function GET() {
    return NextResponse.json(getInquiries());
}

export async function POST(request: NextRequest) {
    const body = await request.json();
    const parse = inquirySchema.safeParse(body);
    if (!parse.success) {
        return NextResponse.json({ error: parse.error.flatten() }, { status: 400 });
    }

    const inquiry = createInquiry({
        ...parse.data,
        productReference: parse.data.productReference === null ? undefined : parse.data.productReference
    });
    return NextResponse.json({ inquiry });
}
