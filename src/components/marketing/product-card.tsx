'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Product } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { usePreferences } from '@/components/providers/preferences-provider';

interface ProductCardProps {
    product: Product;
    whatsappNumber: string;
}

export function ProductCard({ product, whatsappNumber }: ProductCardProps) {
    const { locale, messages } = usePreferences();
    const startingPrice = formatCurrency(product.basePrice, locale);
    const availability = product.isAvailable ? messages.productCard.available : messages.productCard.unavailable;
    const badgeVariant = product.isAvailable ? 'success' : 'warning';

    const orderMessage = [
        messages.productCard.whatsappLines.greeting,
        `${messages.productCard.whatsappLines.product}: ${product.name}`,
        `${messages.productCard.whatsappLines.size}: ${product.sizes[0]?.name || messages.productCard.standard}`,
        messages.productCard.whatsappLines.request
    ].join('\n');

    return (
        <article className="group overflow-hidden rounded-[32px] border border-white/80 bg-white/90 shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
            <Link href={`/products/${product.slug}`} className="relative block h-72 overflow-hidden">
                <Image
                    src={product.coverImage}
                    alt={product.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                />
            </Link>
            <div className="space-y-4 p-6">
                <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={badgeVariant}>{availability}</Badge>
                    {product.isBestSeller ? <Badge variant="warning">{messages.productCard.bestSeller}</Badge> : null}
                    {product.isFeatured ? <Badge variant="neutral">{messages.productCard.featured}</Badge> : null}
                </div>
                <div>
                    <h3 className="text-xl font-semibold text-[#432e2d]">{product.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#6f514d]">{product.shortDescription}</p>
                </div>
                <div className="flex flex-wrap gap-2 text-sm text-[#6f514d]">
                    {product.sizes[0] ? <span>{messages.productCard.from} {startingPrice}</span> : null}
                    {product.pieces ? <span>{product.pieces} {messages.productCard.pieces}</span> : null}
                </div>
                <div className="flex items-center justify-between gap-3">
                    <Link href={`/products/${product.slug}`} className="text-sm font-medium text-[#8a5a46] hover:text-[#5f3f3a]">
                        {messages.productCard.viewDetails}
                    </Link>
                    <Button
                        href={`https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(orderMessage)}`}
                        variant="secondary"
                    >
                        {messages.productCard.order}
                    </Button>
                </div>
            </div>
        </article>
    );
}
