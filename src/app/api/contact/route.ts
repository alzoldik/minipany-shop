import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { inquiries } from '@/lib/data';

const contactSchema = z.object({
    customerName: z.string().min(1),
    phone: z.string().min(1),
    message: z.string().min(10),
    inquiryType: z.string().min(1)
});

export async function POST(request: NextRequest) {
    const body = await request.json();
    const parse = contactSchema.safeParse(body);

    if (!parse.success) {
        return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    const record = {
        id: `inquiry-${Date.now()}`,
        customerName: parse.data.customerName,
        phone: parse.data.phone,
        message: parse.data.message,
        inquiryType: parse.data.inquiryType,
        createdAt: new Date().toISOString(),
        status: 'new'
    };

    inquiries.unshift(record as typeof inquiries[number]);
    return NextResponse.json({ success: true, inquiry: record });
}
