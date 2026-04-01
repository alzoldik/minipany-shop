import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
    children: ReactNode;
    variant?: 'success' | 'warning' | 'neutral';
    className?: string;
}

export function Badge({ children, variant = 'neutral', className }: BadgeProps) {
    const styles = {
        success: 'bg-[#ecf6ed] text-[#2f5f3d]',
        warning: 'bg-[#fff1f0] text-[#9b4c4c]',
        neutral: 'bg-[#fff6f2] text-[#74534c]'
    };

    return (
        <span className={cn('inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold', styles[variant], className)}>
            {children}
        </span>
    );
}
