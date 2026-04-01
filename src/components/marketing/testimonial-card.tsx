import { Review } from '@/types';

interface TestimonialCardProps {
    review: Review;
}

export function TestimonialCard({ review }: TestimonialCardProps) {
    return (
        <article className="rounded-[28px] border border-white/80 bg-white/90 p-6 shadow-soft">
            <p className="text-sm leading-7 text-[#5f3d3d]">“{review.text}”</p>
            <div className="mt-5 flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-bakery-blush/20" />
                <div>
                    <p className="font-semibold text-[#432e2d]">{review.customerName}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#b37a79]">{review.rating} / 5</p>
                </div>
            </div>
        </article>
    );
}
