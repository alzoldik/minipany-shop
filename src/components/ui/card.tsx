import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
    children: ReactNode;
    className?: string;
}

export function Card({ children, className }: CardProps) {
    return (
        <div className={cn('rounded-[28px] border border-white/80 bg-white/90 p-6 shadow-soft backdrop-blur-md', className)}>
            {children}
        </div>
    );
}
