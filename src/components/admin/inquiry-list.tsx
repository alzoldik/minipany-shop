'use client';
import { Inquiry } from '@/types';
import { Badge } from '@/components/ui/badge';

interface InquiryListProps {
    inquiries: Inquiry[];
}

export function InquiryList({ inquiries }: InquiryListProps) {
    return (
        <div className="space-y-4">
            {inquiries.map((inquiry) => (
                <div key={inquiry.id} className="rounded-[28px] border border-white/80 bg-white/90 p-6 shadow-soft">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h3 className="text-lg font-semibold text-[#432e2e]">{inquiry.customerName}</h3>
                            <p className="text-sm text-[#6f514d]">{inquiry.inquiryType}</p>
                        </div>
                        <Badge variant={inquiry.status === 'new' ? 'warning' : 'success'}>{inquiry.status}</Badge>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-[#6f514d]">{inquiry.message}</p>
                    <p className="mt-4 text-xs uppercase tracking-[0.35em] text-[#b37a79]">{new Date(inquiry.createdAt).toLocaleDateString()}</p>
                </div>
            ))}
        </div>
    );
}
