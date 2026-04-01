'use client';
import { AnchorHTMLAttributes, ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

type ButtonProps = {
    href?: string;
    variant?: 'primary' | 'secondary' | 'ghost';
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'href'> & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>;

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
    ({ className, variant = 'primary', href, ...props }, ref) => {
        const classes = cn(
            'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bakery-blush focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
            variant === 'primary' && 'bg-bakery-blush text-white shadow-soft hover:bg-[#f0b2b6]',
            variant === 'secondary' && 'border border-bakery-latte bg-white text-[#5b3f3b] hover:bg-bakery-cream',
            variant === 'ghost' && 'bg-transparent text-[#6b4d4a] hover:bg-bakery-cream',
            className
        );

        if (href) {
            return (
                <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} className={classes} {...props} />
            );
        }

        return (
            <button ref={ref as React.Ref<HTMLButtonElement>} className={classes} {...props} />
        );
    }
);

Button.displayName = 'Button';
export { Button };
