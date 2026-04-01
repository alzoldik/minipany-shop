import { SectionTitle } from '@/components/ui/section-title';
import { Button } from '@/components/ui/button';
import { siteSettings } from '@/lib/data';
import { getMessages } from '@/lib/i18n';
import { getServerPreferences } from '@/lib/server-preferences';

export default function CateringPage() {
    const { locale } = getServerPreferences();
    const messages = getMessages(locale);

    return (
        <div className="mx-auto max-w-6xl px-6 pb-24 pt-14 sm:px-10 lg:px-12">
            <section className="rounded-[32px] border border-white/80 bg-white/90 p-10 shadow-soft">
                <SectionTitle
                    eyebrow={messages.cateringPage.eyebrow}
                    title={messages.cateringPage.title}
                    description={messages.cateringPage.description}
                />
                <div className="mt-10 grid gap-6 lg:grid-cols-3">
                    {messages.cateringPage.packages.map((item) => (
                        <div key={item.name} className="rounded-[28px] border border-[#e7d7d2] bg-[#fff5f1] p-6 shadow-sm">
                            <p className="text-sm uppercase tracking-[0.35em] text-[#b37a79]">{item.name}</p>
                            <p className="mt-4 text-sm leading-7 text-[#6f514d]">{item.description}</p>
                            <p className="mt-4 text-sm font-semibold text-[#432e2e]">{item.details}</p>
                        </div>
                    ))}
                </div>
                <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <Button href="/contact">{messages.cateringPage.requestQuote}</Button>
                    <a href={siteSettings.instagramUrl} target="_blank" rel="noreferrer" className="rounded-full border border-[#e8d3d0] bg-white px-6 py-3 text-sm font-semibold text-[#8a5a46] hover:bg-bakery-cream">
                        {messages.cateringPage.inspiration}
                    </a>
                </div>
            </section>
        </div>
    );
}
