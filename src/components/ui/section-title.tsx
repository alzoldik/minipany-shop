import { ReactNode } from 'react';

interface SectionTitleProps {
    eyebrow?: string;
    title: string;
    description?: string;
}

export function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
    return (
        <div className="space-y-3">
            {eyebrow ? <p className="text-xs uppercase tracking-[0.3em] text-[#a16e6a]">{eyebrow}</p> : null}
            <h2 className="text-3xl font-semibold tracking-tight text-[#442f2e] sm:text-4xl">{title}</h2>
            {description ? <p className="max-w-2xl text-sm leading-7 text-[#6f514d]">{description}</p> : null}
        </div>
    );
}
