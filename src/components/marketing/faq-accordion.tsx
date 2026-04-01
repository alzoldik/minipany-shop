'use client';
import { useState } from 'react';

interface FaqItem {
    question: string;
    answer: string;
}

interface FaqAccordionProps {
    items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <div className="space-y-4">
            {items.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                    <button
                        key={item.question}
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="w-full rounded-[28px] border border-[#e7d7d2] bg-white/90 p-6 text-left shadow-sm transition hover:border-bakery-blush"
                    >
                        <div className="flex items-center justify-between gap-4">
                            <span className="font-medium text-[#442f2e]">{item.question}</span>
                            <span className="text-xl text-[#ba7a7a]">{isOpen ? '−' : '+'}</span>
                        </div>
                        {isOpen ? <p className="mt-4 text-sm leading-7 text-[#6f514d]">{item.answer}</p> : null}
                    </button>
                );
            })}
        </div>
    );
}
