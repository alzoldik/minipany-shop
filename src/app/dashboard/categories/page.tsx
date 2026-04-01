'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Category } from '@/types';
import { isAdminAuthenticated } from '@/lib/auth';
import { Button } from '@/components/ui/button';

export default function DashboardCategories() {
    const router = useRouter();
    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() => {
        if (!isAdminAuthenticated()) {
            router.replace('/dashboard/login');
            return;
        }

        async function fetchCategories() {
            const response = await fetch('/api/categories');
            const data = await response.json();
            setCategories(Array.isArray(data) ? data : data.categories || []);
        }

        fetchCategories();
    }, [router]);

    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-[#b37a79]">Categories</p>
                    <h1 className="text-3xl font-semibold text-[#432e2e]">Manage category menu</h1>
                </div>
                <Button variant="primary">Add category</Button>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
                {categories.map((category: any) => (
                    <div key={category.id} className="rounded-[28px] border border-white/80 bg-white/90 p-6 shadow-soft">
                        <p className="text-lg font-semibold text-[#432e2e]">{category.name}</p>
                        <p className="mt-3 text-sm leading-7 text-[#6f514d]">{category.description}</p>
                        <div className="mt-5 flex items-center justify-between gap-3">
                            <Button variant="secondary">Edit</Button>
                            <span className="text-xs uppercase tracking-[0.3em] text-[#b37a79]">{category.slug}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
