'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Category } from '@/types';
import { usePreferences } from '@/components/providers/preferences-provider';

interface CategoryCardProps {
    category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
    const { messages } = usePreferences();
    const localized = messages.catalog.categories[category.id as keyof typeof messages.catalog.categories];
    const name = localized?.name || category.name;
    const description = localized?.description || category.description;

    return (
        <Link href={`/menu?category=${category.slug}`} className="group overflow-hidden rounded-[28px] border border-white/80 bg-white/90 shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
            <div className="relative h-56 overflow-hidden">
                <Image src={category.image || '/logo.svg'} alt={name} fill className="object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="space-y-3 p-6">
                <p className="text-sm uppercase tracking-[0.25em] text-[#b37a79]">{name}</p>
                <h3 className="text-xl font-semibold text-[#432e2d]">{name}</h3>
                <p className="text-sm leading-6 text-[#6f514d]">{description}</p>
            </div>
        </Link>
    );
}
