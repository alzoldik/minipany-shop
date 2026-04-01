import Link from 'next/link';
import { getMessages } from '@/lib/i18n';
import { getServerPreferences } from '@/lib/server-preferences';

export default function NotFound() {
    const { locale } = getServerPreferences();
    const messages = getMessages(locale);

    return (
        <div className="grid min-h-[70vh] place-items-center px-6 text-center">
            <div className="max-w-xl rounded-[32px] border border-white/80 bg-white/90 p-10 shadow-soft">
                <p className="text-sm uppercase tracking-[0.35em] text-[#b37a79]">404</p>
                <h1 className="mt-4 text-4xl font-semibold text-[#432e2e]">{messages.notFoundPage.title}</h1>
                <p className="mt-4 text-sm leading-7 text-[#6f514d]">{messages.notFoundPage.description}</p>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
                    <Link href="/" className="rounded-full bg-bakery-blush px-6 py-3 text-sm font-semibold text-white shadow-soft hover:bg-[#f0b2b6]">{messages.common.home}</Link>
                    <Link href="/menu" className="rounded-full border border-[#e8d3d0] bg-white px-6 py-3 text-sm font-semibold text-[#8a5a46] hover:bg-bakery-cream">{messages.common.menu}</Link>
                </div>
            </div>
        </div>
    );
}
