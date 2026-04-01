import Image from 'next/image';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getProductBySlug, siteSettings, getProducts } from '@/lib/data';
import { createWhatsAppLink, formatCurrency, getFlavorLabel } from '@/lib/utils';
import { SectionTitle } from '@/components/ui/section-title';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getMessages } from '@/lib/i18n';
import { getServerPreferences } from '@/lib/server-preferences';

interface ProductPageProps {
    params: { slug: string };
}

export default function ProductPage({ params }: ProductPageProps) {
    const { locale } = getServerPreferences();
    const messages = getMessages(locale);

    const product = getProductBySlug(params.slug);
    if (!product) {
        notFound();
    }

    const whatsappLink = createWhatsAppLink({
        number: siteSettings.whatsappNumber,
        product: product.name,
        size: product.sizes[0]?.name,
        flavor: product.flavors[0]?.name,
        pieces: product.pieces,
        locale
    });

    const category = messages.catalog.categories[product.categoryId as keyof typeof messages.catalog.categories];

    return (
        <div className="mx-auto max-w-7xl px-6 pb-24 pt-14 sm:px-10 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
                <div className="space-y-8">
                    <div className="overflow-hidden rounded-[42px] border border-white/80 bg-[#fff3ef] shadow-soft">
                        <Image src={product.coverImage} alt={product.name} width={1200} height={900} className="h-full w-full object-cover" />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {product.images.slice(0, 2).map((image) => (
                            <div key={image} className="overflow-hidden rounded-[32px] border border-white/80 bg-white/90 shadow-soft">
                                <Image src={image} alt={product.name} width={640} height={480} className="h-full w-full object-cover" />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-6 rounded-[32px] border border-white/80 bg-white/90 p-8 shadow-soft">
                    <div className="flex flex-wrap items-center gap-3">
                        {product.isAvailable ? <Badge variant="success">{messages.productPage.available}</Badge> : <Badge variant="warning">{messages.productPage.unavailable}</Badge>}
                        {product.isBestSeller ? <Badge variant="warning">{messages.productPage.bestSeller}</Badge> : null}
                    </div>
                    <div className="space-y-3">
                        <p className="text-sm uppercase tracking-[0.35em] text-[#b37a79]">{category?.name || product.categoryId.replace(/-/g, ' ')}</p>
                        <h1 className="text-4xl font-semibold text-[#432e2e]">{product.name}</h1>
                        <p className="text-sm leading-7 text-[#6f514d]">{product.fullDescription}</p>
                    </div>

                    <div className="space-y-5">
                        <div>
                            <h2 className="text-lg font-semibold text-[#432e2e]">{messages.productPage.sizesPricing}</h2>
                            <ul className="mt-4 space-y-3 text-sm text-[#6f514d]">
                                {product.sizes.map((size) => (
                                    <li key={size.name} className="rounded-3xl border border-[#f0d7d1] bg-[#fff5f1] p-4">
                                        <div className="flex items-center justify-between gap-4">
                                            <span>{size.name}</span>
                                            <strong>{formatCurrency(size.price, locale)}</strong>
                                        </div>
                                        {size.pieces ? <p className="mt-2 text-xs text-[#8a5a46]">{size.pieces} {messages.productPage.pieces}</p> : null}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="rounded-3xl border border-[#f0d7d1] bg-[#fff5f1] p-4">
                                <p className="text-sm font-semibold text-[#432e2e]">{messages.productPage.flavorHighlights}</p>
                                <ul className="mt-3 space-y-2 text-sm text-[#6f514d]">
                                    {product.flavors.map((flavor) => (
                                        <li key={flavor.name}>{getFlavorLabel(flavor, locale)}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="rounded-3xl border border-[#f0d7d1] bg-[#fff5f1] p-4">
                                <p className="text-sm font-semibold text-[#432e2e]">{messages.productPage.serving}</p>
                                <p className="mt-3 text-sm leading-7 text-[#6f514d]">{product.servingInfo || messages.productPage.defaultServing}</p>
                            </div>
                        </div>
                        <div className="rounded-3xl border border-[#f0d7d1] bg-[#fff5f1] p-4 text-sm leading-7 text-[#6f514d]">
                            <p className="font-semibold text-[#432e2e]">{messages.productPage.notes}</p>
                            <p className="mt-3">{product.notes || messages.productPage.defaultNotes}</p>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                        <Button href={whatsappLink} variant="primary">
                            {messages.productPage.orderWhatsapp}
                        </Button>
                        <Link href={siteSettings.instagramUrl} target="_blank" className="inline-flex rounded-full border border-[#e8d3d0] bg-white px-6 py-3 text-sm font-semibold text-[#8a5a46] hover:bg-bakery-cream">
                            {messages.common.viewInstagram}
                        </Link>
                    </div>
                </div>
            </div>

            <section className="mt-20 space-y-6">
                <SectionTitle eyebrow={messages.productPage.relatedEyebrow} title={messages.productPage.relatedTitle} />
                <div className="grid gap-6 md:grid-cols-3">
                    {getProducts()
                        .filter((item) => item.id !== product.id)
                        .slice(0, 3)
                        .map((related) => (
                            <article key={related.id} className="rounded-[28px] border border-white/80 bg-white/90 p-5 shadow-soft">
                                <h3 className="text-lg font-semibold text-[#432e2e]">{related.name}</h3>
                                <p className="mt-2 text-sm leading-7 text-[#6f514d]">{related.shortDescription}</p>
                                <Link href={`/products/${related.slug}`} className="mt-4 inline-block text-sm font-medium text-[#8a5a46] hover:text-[#5f3f3a]">
                                    {messages.productPage.viewProduct}
                                </Link>
                            </article>
                        ))}
                </div>
            </section>
        </div>
    );
}
