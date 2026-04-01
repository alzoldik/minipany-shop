'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { isAdminAuthenticated } from '@/lib/auth';

interface AuthGuardProps {
    children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
    const router = useRouter();

    useEffect(() => {
        if (!isAdminAuthenticated()) {
            router.replace('/dashboard/login');
        }
    }, [router]);

    return <>{children}</>;
}
