'use client';
import { TextareaHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, label, ...props }, ref) => (
    <label className="block space-y-2 text-sm text-[#5d4240]">
        {label ? <span className="font-medium">{label}</span> : null}
        <textarea
            ref={ref}
            className={cn(
                'min-h-[140px] w-full rounded-3xl border border-[#e4d3cf] bg-white/90 px-4 py-3 text-sm text-[#3f2f2c] shadow-sm outline-none transition focus:border-bakery-blush focus:ring-2 focus:ring-bakery-blush/20',
                className
            )}
            {...props}
        />
    </label>
));

Textarea.displayName = 'Textarea';
export { Textarea };
