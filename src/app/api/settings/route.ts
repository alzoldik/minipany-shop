import { NextRequest, NextResponse } from 'next/server';
import { getSiteSettings, updateSiteSettings } from '@/lib/data';
import { z } from 'zod';

const settingsSchema = z.object({
    heroTitle: z.string().min(1),
    heroSubtitle: z.string().min(1),
    heroPrimaryCta: z.string().min(1),
    heroSecondaryCta: z.string().min(1),
    aboutText: z.string().min(10),
    cateringText: z.string().min(10),
    whatsappNumber: z.string().min(5),
    instagramUrl: z.string().url(),
    address: z.string().min(5),
    openingHours: z.string().min(5)
});

export async function GET() {
    return NextResponse.json(getSiteSettings());
}

export async function PATCH(request: NextRequest) {
    const body = await request.json();
    const parse = settingsSchema.safeParse(body);
    if (!parse.success) {
        return NextResponse.json({ error: parse.error.flatten() }, { status: 400 });
    }
    return NextResponse.json(updateSiteSettings(parse.data));
}
