'use client';

import Link from 'next/link';
import { usePreferences } from '@/components/providers/preferences-provider';
import { siteSettings } from '@/lib/data';

export function SiteFooter() {
    const { messages } = usePreferences();

    return (
        <footer className="border-t border-white/70 bg-[#fff4ef] py-12">
            <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-3 md:px-10">
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-[#442f2e]">MiniPany</h3>
                    <p className="text-sm leading-7 text-[#6f514d]">{messages.footer.tagline}</p>
                    <p className="text-sm text-[#6f514d]">{siteSettings.address}</p>
                    <p className="text-sm text-[#6f514d]">{siteSettings.openingHours}</p>
                </div>
                <div>
                    <p className="text-sm uppercase tracking-[0.4em] text-[#b37a79]">{messages.footer.quickLinks}</p>
                    <ul className="mt-4 space-y-3 text-sm text-[#6f514d]">
                        <li><Link href="/menu">{messages.common.menu}</Link></li>
                        <li><Link href="/about">{messages.common.about}</Link></li>
                        <li><Link href="/catering">{messages.common.catering}</Link></li>
                        <li><Link href="/contact">{messages.common.contact}</Link></li>
                    </ul>
                </div>
                <div>
                    <p className="text-sm uppercase tracking-[0.4em] text-[#b37a79]">{messages.footer.social}</p>
                    <ul className="mt-4 space-y-3 text-sm text-[#6f514d]">
                        <li><Link href={siteSettings.instagramUrl} target="_blank" rel="noreferrer">{messages.footer.instagram}</Link></li>
                        <li><Link href={`https://wa.me/${siteSettings.whatsappNumber.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">{messages.footer.whatsapp}</Link></li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}
