'use client';

import { useMemo, useState } from 'react';
import { ProductCard } from '@/components/marketing/product-card';
import { SectionTitle } from '@/components/ui/section-title';
import { categories, getProducts, siteSettings } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { usePreferences } from '@/components/providers/preferences-provider';

export default function MenuPage() {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('all');
    const [sort, setSort] = useState<'recommended' | 'price' | 'newest'>('recommended');
    const products = getProducts();
    const { messages } = usePreferences();

    const filteredProducts = useMemo(() => {
        let results = products;
        if (category !== 'all') {
            results = results.filter((product) => product.categoryId === category);
        }
        if (search) {
            results = results.filter((product) => product.name.toLowerCase().includes(search.toLowerCase()));
        }
        if (sort === 'price') {
            results = [...results].sort((a, b) => a.basePrice - b.basePrice);
        }
        if (sort === 'newest') {
            results = [...results].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        }
        return results;
    }, [category, search, sort, products]);

    return (
        <div className="mx-auto max-w-7xl px-6 pb-24 pt-14 sm:px-10 lg:px-12">
            <section className="space-y-6">
                <SectionTitle
                    eyebrow={messages.menuPage.eyebrow}
                    title={messages.menuPage.title}
                    description={messages.menuPage.description}
                />
                <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <input
                            className="rounded-3xl border border-[#e4d3cf] bg-white/90 px-4 py-3 text-sm text-[#3f2f2c] shadow-sm outline-none focus:border-bakery-blush focus:ring-2 focus:ring-bakery-blush/20"
                            placeholder={messages.menuPage.searchPlaceholder}
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                        <select
                            className="rounded-3xl border border-[#e4d3cf] bg-white/90 px-4 py-3 text-sm text-[#3f2f2c] shadow-sm outline-none focus:border-bakery-blush focus:ring-2 focus:ring-bakery-blush/20"
                            value={category}
                            onChange={(event) => setCategory(event.target.value)}
                        >
                            <option value="all">{messages.menuPage.allCategories}</option>
                            {categories.map((item) => {
                                const localized = messages.catalog.categories[item.id as keyof typeof messages.catalog.categories];
                                return (
                                    <option key={item.id} value={item.id}>
                                        {localized?.name || item.name}
                                    </option>
                                );
                            })}
                        </select>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <span className="text-sm text-[#6f514d]">{messages.menuPage.sortBy}</span>
                        <Button variant={sort === 'recommended' ? 'primary' : 'secondary'} onClick={() => setSort('recommended')}>
                            {messages.menuPage.recommended}
                        </Button>
                        <Button variant={sort === 'price' ? 'primary' : 'secondary'} onClick={() => setSort('price')}>
                            {messages.menuPage.price}
                        </Button>
                        <Button variant={sort === 'newest' ? 'primary' : 'secondary'} onClick={() => setSort('newest')}>
                            {messages.menuPage.newest}
                        </Button>
                    </div>
                </div>
            </section>

            <section className="mt-14">
                {filteredProducts.length ? (
                    <div className="grid gap-8 xl:grid-cols-3">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} whatsappNumber={siteSettings.whatsappNumber} />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-[32px] border border-[#e7d7d2] bg-white/90 p-12 text-center shadow-soft">
                        <p className="text-lg font-semibold text-[#432e2e]">{messages.menuPage.noResultsTitle}</p>
                        <p className="mt-3 text-sm leading-7 text-[#6f514d]">{messages.menuPage.noResultsDescription}</p>
                    </div>
                )}
            </section>
        </div>
    );
}
