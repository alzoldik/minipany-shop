'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { isAdminAuthenticated } from '@/lib/auth';
import { Product } from '@/types';

export default function DashboardProducts() {
    const router = useRouter();
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        if (!isAdminAuthenticated()) {
            router.replace('/dashboard/login');
            return;
        }

        async function fetchProducts() {
            const response = await fetch('/api/products');
            const data = await response.json();
            setProducts(Array.isArray(data) ? data : data.products || []);
        }
        fetchProducts();
    }, [router]);

    const featuredCount = useMemo(() => products.filter((product) => product.isFeatured).length, [products]);

    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-[#b37a79]">Products</p>
                    <h1 className="text-3xl font-semibold text-[#432e2e]">Manage menu items</h1>
                </div>
                <Button variant="primary">Create new product</Button>
            </div>
            <div className="grid gap-6 xl:grid-cols-3">
                <div className="rounded-[28px] border border-white/80 bg-white/90 p-6 shadow-soft">
                    <p className="text-sm uppercase tracking-[0.35em] text-[#b37a79]">Total</p>
                    <p className="mt-4 text-3xl font-semibold text-[#432e2e]">{products.length}</p>
                </div>
                <div className="rounded-[28px] border border-white/80 bg-white/90 p-6 shadow-soft">
                    <p className="text-sm uppercase tracking-[0.35em] text-[#b37a79]">Featured</p>
                    <p className="mt-4 text-3xl font-semibold text-[#432e2e]">{featuredCount}</p>
                </div>
                <div className="rounded-[28px] border border-white/80 bg-white/90 p-6 shadow-soft">
                    <p className="text-sm uppercase tracking-[0.35em] text-[#b37a79]">Unavailable</p>
                    <p className="mt-4 text-3xl font-semibold text-[#432e2e]">{products.filter((product) => !product.isAvailable).length}</p>
                </div>
            </div>
            <div className="overflow-hidden rounded-[32px] border border-white/80 bg-white/90 shadow-soft">
                <table className="min-w-full border-separate border-spacing-0 text-sm text-[#6f514d]">
                    <thead className="bg-[#fff3ef] text-left text-xs uppercase tracking-[0.28em] text-[#b87a80]">
                        <tr>
                            <th className="px-6 py-4">Product</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Price</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product.id} className="border-t border-[#f1ded9] hover:bg-[#fff4f1]">
                                <td className="px-6 py-4 font-medium text-[#432e2e]">{product.name}</td>
                                <td className="px-6 py-4">{product.categoryId.replace(/-/g, ' ')}</td>
                                <td className="px-6 py-4">${product.basePrice}</td>
                                <td className="px-6 py-4">
                                    <Badge variant={product.isAvailable ? 'success' : 'warning'}>{product.isAvailable ? 'Available' : 'Unavailable'}</Badge>
                                </td>
                                <td className="px-6 py-4">
                                    <Button variant="secondary">Edit</Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
