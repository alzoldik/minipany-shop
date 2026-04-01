'use client';
import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { signInAdmin } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function DashboardLogin() {
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);
        setError(null);

        const form = new FormData(event.currentTarget);
        const email = form.get('email')?.toString() || '';
        const password = form.get('password')?.toString() || '';

        const response = await signInAdmin(email, password);
        setLoading(false);

        if (response.success) {
            router.push('/dashboard');
            return;
        }

        setError(response.message || 'Unable to sign in');
    }

    return (
        <div className="grid min-h-[70vh] place-items-center px-6 pb-24 pt-14 sm:px-10">
            <div className="w-full max-w-md rounded-[32px] border border-white/80 bg-white/90 p-8 shadow-soft">
                <p className="text-sm uppercase tracking-[0.35em] text-[#b37a79]">Admin login</p>
                <h1 className="mt-4 text-3xl font-semibold text-[#432e2e]">Secure dashboard access</h1>
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <Input name="email" type="email" label="Email" required placeholder="owner@minipany.example" />
                    <Input name="password" type="password" label="Password" required placeholder="Enter your secure password" />
                    {error ? <p className="text-sm text-[#9b4c4c]">{error}</p> : null}
                    <Button type="submit" variant="primary" disabled={loading}>
                        {loading ? 'Signing in…' : 'Sign in'}
                    </Button>
                </form>
            </div>
        </div>
    );
}
