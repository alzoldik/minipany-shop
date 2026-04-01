import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SectionTitle } from '@/components/ui/section-title';
import { ProductCard } from '@/components/marketing/product-card';
import { CategoryCard } from '@/components/marketing/category-card';
import { TestimonialCard } from '@/components/marketing/testimonial-card';
import { InstagramGrid } from '@/components/marketing/instagram-grid';
import { categories, getProducts, reviews, siteSettings } from '@/lib/data';
import { getMessages } from '@/lib/i18n';
import { getServerPreferences } from '@/lib/server-preferences';

export default function HomePage() {
    const products = getProducts().slice(0, 3);
    const { locale } = getServerPreferences();
    const messages = getMessages(locale);

    return (
        <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:px-10 lg:px-12">
            <section className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
                <div className="space-y-6">
                    <p className="text-sm uppercase tracking-[0.4em] text-[#b37a79]">{messages.homePage.eyebrow}</p>
                    <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-[#412f2b] sm:text-5xl">
                        {messages.homePage.title}
                    </h1>
                    <p className="max-w-2xl text-base leading-8 text-[#6f514d]">{messages.homePage.description}</p>
                    <div className="flex flex-wrap gap-4">
                        <Link href="/menu">
                            <Button>{locale === 'ar' ? messages.homePage.primaryCta : siteSettings.heroPrimaryCta}</Button>
                        </Link>
                        <Link href="/contact">
                            <Button variant="secondary">{locale === 'ar' ? messages.homePage.secondaryCta : siteSettings.heroSecondaryCta}</Button>
                        </Link>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-[28px] border border-white/80 bg-white/90 p-6 shadow-soft">
                            <p className="text-sm uppercase tracking-[0.35em] text-[#b37a79]">{messages.homePage.featuredLabel}</p>
                            <p className="mt-3 text-2xl font-semibold text-[#432e2e]">{messages.homePage.featuredValue}</p>
                        </div>
                        <div className="rounded-[28px] border border-white/80 bg-white/90 p-6 shadow-soft">
                            <p className="text-sm uppercase tracking-[0.35em] text-[#b37a79]">{messages.homePage.serviceLabel}</p>
                            <p className="mt-3 text-2xl font-semibold text-[#432e2e]">{messages.homePage.serviceValue}</p>
                        </div>
                    </div>
                </div>
                <div className="relative overflow-hidden rounded-[42px] border border-white/80 bg-[#fff3ef] p-6 shadow-soft">
                    <Image
                        alt="MiniPany gourmet tray"
                        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80"
                        width={720}
                        height={850}
                        className="rounded-[32px] object-cover"
                    />
                </div>
            </section>

            <section className="mt-20 space-y-10">
                <SectionTitle
                    eyebrow={messages.homePage.productsEyebrow}
                    title={messages.homePage.productsTitle}
                    description={messages.homePage.productsDescription}
                />
                <div className="grid gap-8 lg:grid-cols-3">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} whatsappNumber={siteSettings.whatsappNumber} />
                    ))}
                </div>
            </section>

            <section className="mt-20 space-y-10">
                <SectionTitle
                    eyebrow={messages.homePage.categoriesEyebrow}
                    title={messages.homePage.categoriesTitle}
                    description={messages.homePage.categoriesDescription}
                />
                <div className="grid gap-6 md:grid-cols-3">
                    {categories.map((category) => (
                        <CategoryCard key={category.id} category={category} />
                    ))}
                </div>
            </section>

            <section className="mt-20 grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
                <div className="space-y-4">
                    <p className="text-sm uppercase tracking-[0.34em] text-[#b37a79]">{messages.homePage.whyEyebrow}</p>
                    <h2 className="text-3xl font-semibold text-[#432e2e] sm:text-4xl">{messages.homePage.whyTitle}</h2>
                    <ul className="space-y-4 text-sm leading-7 text-[#6f514d]">
                        {messages.homePage.whyPoints.map((point) => (
                            <li key={point}>• {point}</li>
                        ))}
                    </ul>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                    {messages.homePage.cards.map((item) => (
                        <div key={item.title} className="rounded-[28px] border border-white/80 bg-white/90 p-6 shadow-soft">
                            <h3 className="text-lg font-semibold text-[#432e2e]">{item.title}</h3>
                            <p className="mt-3 text-sm text-[#6f514d]">{item.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mt-20 space-y-10">
                <SectionTitle
                    eyebrow={messages.homePage.occasionsEyebrow}
                    title={messages.homePage.occasionsTitle}
                    description={messages.homePage.occasionsDescription}
                />
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {messages.homePage.occasions.map((label) => (
                        <div key={label} className="rounded-[28px] border border-white/80 bg-white/90 p-6 shadow-soft">
                            <p className="font-semibold text-[#432e2e]">{label}</p>
                            <p className="mt-3 text-sm leading-7 text-[#6f514d]">{messages.homePage.occasionsCardDescription}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mt-20 space-y-10">
                <SectionTitle eyebrow={messages.homePage.reviewsEyebrow} title={messages.homePage.reviewsTitle} />
                <div className="grid gap-6 lg:grid-cols-2">
                    {reviews.map((review) => (
                        <TestimonialCard key={review.id} review={review} />
                    ))}
                </div>
            </section>

            <section className="mt-20 space-y-10">
                <SectionTitle
                    eyebrow={messages.homePage.socialEyebrow}
                    title={messages.homePage.socialTitle}
                    description={messages.homePage.socialDescription}
                />
                <InstagramGrid />
            </section>

            <section className="mt-20 rounded-[32px] border border-white/80 bg-white/90 p-10 shadow-soft">
                <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">
                    <div>
                        <p className="text-sm uppercase tracking-[0.35em] text-[#b37a79]">{messages.homePage.ctaEyebrow}</p>
                        <h2 className="mt-3 text-3xl font-semibold text-[#432e2e] sm:text-4xl">{messages.homePage.ctaTitle}</h2>
                        <p className="mt-4 max-w-xl text-sm leading-7 text-[#6f514d]">{messages.homePage.ctaDescription}</p>
                    </div>
                    <div className="flex flex-col gap-4">
                        <Link href="/contact" className="rounded-full bg-bakery-blush px-6 py-4 text-center text-sm font-semibold text-white shadow-soft hover:bg-[#f0b2b6]">
                            {messages.common.requestQuote}
                        </Link>
                        <Link href={siteSettings.instagramUrl} target="_blank" className="rounded-full border border-[#e8d3d0] bg-white px-6 py-4 text-center text-sm font-semibold text-[#8a5a46] hover:bg-bakery-cream">
                            {messages.common.viewInstagram}
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
