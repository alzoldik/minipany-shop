'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Inquiry } from '@/types';
import { isAdminAuthenticated } from '@/lib/auth';
import { InquiryList } from '@/components/admin/inquiry-list';

export default function DashboardInquiries() {
    const router = useRouter();
    const [items, setItems] = useState<Inquiry[]>([]);

    useEffect(() => {
        if (!isAdminAuthenticated()) {
            router.replace('/dashboard/login');
            return;
        }

        async function fetchInquiries() {
            const response = await fetch('/api/inquiries');
            const data = await response.json();
            setItems(Array.isArray(data) ? data : data.inquiries || []);
        }

        fetchInquiries();
    }, [router]);

    return (
        <div className="space-y-8">
            <div>
                <p className="text-sm uppercase tracking-[0.35em] text-[#b37a79]">Inquiries</p>
                <h1 className="text-3xl font-semibold text-[#432e2e]">Customer requests</h1>
            </div>
            <InquiryList inquiries={items} />
        </div>
    );
}
