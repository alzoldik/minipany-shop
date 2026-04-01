'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

interface NavLinkProps {
    href: string;
    children: React.ReactNode;
    onNavigate?: () => void;
}

export function NavLink({ href, children, onNavigate }: NavLinkProps) {
    const pathname = usePathname();
    const isActive = pathname === href;

    return (
        <Link
            href={href}
            onClick={onNavigate}
            className={cn('transition text-sm font-medium text-[#6f514d] hover:text-[#8a5a46]', isActive && 'text-[#8a5a46]')}
        >
            {children}
        </Link>
    );
}
