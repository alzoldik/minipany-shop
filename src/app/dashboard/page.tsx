'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SummaryCard } from '@/components/admin/dashboard-summary';
import { isAdminAuthenticated } from '@/lib/auth';
import { getCategories, getProducts, inquiries } from '@/lib/data';

export default function DashboardHome() {
    const router = useRouter();

    useEffect(() => {
        if (!isAdminAuthenticated()) {
            router.replace('/dashboard/login');
        }
    }, [router]);

    const products = getProducts();
    const categories = getCategories();
    const availableCount = products.filter((product) => product.isAvailable).length;
    const unavailableCount = products.length - availableCount;

    return (
        <div className="space-y-8">
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                <SummaryCard label="Total products" value={products.length} />
                <SummaryCard label="Categories" value={categories.length} />
                <SummaryCard label="Available" value={availableCount} />
                <SummaryCard label="Unavailable" value={unavailableCount} />
            </div>

            <section className="rounded-[32px] border border-white/80 bg-white/90 p-8 shadow-soft">
                <h2 className="text-2xl font-semibold text-[#432e2e]">Recent updates</h2>
                <ul className="mt-6 space-y-4 text-sm text-[#6f514d]">
                    <li>• Product catalog updated with new Mini Croissant Sampler options.</li>
                    <li>• Added new category filters and WhatsApp quick order flow.</li>
                    <li>• Inquiry management now stores messages and order requests.</li>
                </ul>
            </section>

            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Link href="/dashboard/products" className="rounded-[28px] border border-white/80 bg-[#fff5f0] p-6 text-sm font-semibold text-[#8a5a46] shadow-soft">Manage products</Link>
                <Link href="/dashboard/categories" className="rounded-[28px] border border-white/80 bg-[#fff5f0] p-6 text-sm font-semibold text-[#8a5a46] shadow-soft">Edit categories</Link>
                <Link href="/dashboard/inquiries" className="rounded-[28px] border border-white/80 bg-[#fff5f0] p-6 text-sm font-semibold text-[#8a5a46] shadow-soft">View inquiries</Link>
            </section>
        </div>
    );
}
