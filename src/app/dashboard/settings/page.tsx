'use client';
import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAdminAuthenticated } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function DashboardSettings() {
    const router = useRouter();
    const [settings, setSettings] = useState<any>(null);
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!isAdminAuthenticated()) {
            router.replace('/dashboard/login');
            return;
        }

        async function fetchSettings() {
            const response = await fetch('/api/settings');
            const data = await response.json();
            setSettings(data);
        }
        fetchSettings();
    }, [router]);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSaved(false);
        setError(null);

        const form = new FormData(event.currentTarget);
        const body = {
            heroTitle: form.get('heroTitle'),
            heroSubtitle: form.get('heroSubtitle'),
            heroPrimaryCta: form.get('heroPrimaryCta') || 'Browse the menu',
            heroSecondaryCta: form.get('heroSecondaryCta') || 'Request a quote',
            aboutText: form.get('aboutText'),
            cateringText: form.get('cateringText'),
            whatsappNumber: form.get('whatsappNumber'),
            instagramUrl: form.get('instagramUrl'),
            address: form.get('address'),
            openingHours: form.get('openingHours')
        };

        const response = await fetch('/api/settings', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });

        if (!response.ok) {
            setError('Unable to save settings.');
            return;
        }

        setSaved(true);
        const updated = await response.json();
        setSettings(updated);
    }

    if (!settings) {
        return null;
    }

    return (
        <div className="space-y-8">
            <div>
                <p className="text-sm uppercase tracking-[0.35em] text-[#b37a79]">Settings</p>
                <h1 className="text-3xl font-semibold text-[#432e2e]">Manage site content</h1>
            </div>
            <form onSubmit={handleSubmit} className="grid gap-6 rounded-[32px] border border-white/80 bg-white/90 p-8 shadow-soft">
                <Input name="heroTitle" label="Hero title" defaultValue={settings.heroTitle} required />
                <Textarea name="heroSubtitle" label="Hero subtitle" defaultValue={settings.heroSubtitle} required />
                <Input name="heroPrimaryCta" label="Hero primary CTA" defaultValue={settings.heroPrimaryCta} required />
                <Input name="heroSecondaryCta" label="Hero secondary CTA" defaultValue={settings.heroSecondaryCta} required />
                <Input name="whatsappNumber" label="WhatsApp" defaultValue={settings.whatsappNumber} required />
                <Input name="instagramUrl" label="Instagram URL" defaultValue={settings.instagramUrl} required />
                <Input name="address" label="Address" defaultValue={settings.address} required />
                <Input name="openingHours" label="Opening hours" defaultValue={settings.openingHours} required />
                <Textarea name="aboutText" label="About section" defaultValue={settings.aboutText} />
                <Textarea name="cateringText" label="Catering section" defaultValue={settings.cateringText} />
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <Button type="submit" variant="primary">Save changes</Button>
                    {saved ? <p className="text-sm text-[#2f5f3d]">Saved successfully.</p> : null}
                    {error ? <p className="text-sm text-[#9b4c4c]">{error}</p> : null}
                </div>
            </form>
        </div>
    );
}
