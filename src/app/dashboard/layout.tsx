'use client';
import { ReactNode, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AuthGuard } from '@/components/admin/auth-guard';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const skipGuard = useMemo(() => pathname === '/dashboard/login', [pathname]);

    return (
        <html lang="en">
            <body className="min-h-screen bg-[#f7edea] text-[#412f2b]">
                <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8 sm:px-10 lg:px-12">
                    <header className="mb-8 flex flex-col gap-4 rounded-[32px] border border-white/80 bg-white/90 p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm uppercase tracking-[0.35em] text-[#b37a79]">MiniPany dashboard</p>
                            <h1 className="mt-3 text-3xl font-semibold text-[#432e2e]">Admin workspace</h1>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <Link href="/dashboard/products" className="rounded-full border border-[#e8d3d0] bg-white px-5 py-3 text-sm font-semibold text-[#8a5a46] hover:bg-bakery-cream">Products</Link>
                            <Link href="/dashboard/categories" className="rounded-full border border-[#e8d3d0] bg-white px-5 py-3 text-sm font-semibold text-[#8a5a46] hover:bg-bakery-cream">Categories</Link>
                            <Link href="/dashboard/inquiries" className="rounded-full border border-[#e8d3d0] bg-white px-5 py-3 text-sm font-semibold text-[#8a5a46] hover:bg-bakery-cream">Inquiries</Link>
                        </div>
                    </header>

                    {skipGuard ? <main className="flex-1">{children}</main> : <AuthGuard><main className="flex-1">{children}</main></AuthGuard>}
                </div>
            </body>
        </html>
    );
}
