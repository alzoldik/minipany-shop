'use client';

import { FormEvent, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { usePreferences } from '@/components/providers/preferences-provider';

export function ContactForm() {
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
    const { messages } = usePreferences();

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setStatus('sending');
        const form = new FormData(event.currentTarget);
        const body = {
            customerName: form.get('name'),
            phone: form.get('phone'),
            message: form.get('message'),
            inquiryType: form.get('inquiryType')
        };

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });

            if (!response.ok) throw new Error('Failed to send message');
            setStatus('success');
            event.currentTarget.reset();
        } catch (error) {
            setStatus('error');
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5 rounded-[32px] border border-white/80 bg-white/90 p-8 shadow-soft">
            <div className="grid gap-5 sm:grid-cols-2">
                <Input name="name" label={messages.contactForm.name} required placeholder={messages.contactForm.namePlaceholder} />
                <Input name="phone" label={messages.contactForm.phone} required placeholder={messages.contactForm.phonePlaceholder} />
            </div>
            <div>
                <label className="block text-sm font-medium text-[#5d4240]">{messages.contactForm.inquiryType}</label>
                <select name="inquiryType" className="mt-3 w-full rounded-3xl border border-[#e4d3cf] bg-white/90 px-4 py-3 text-sm text-[#3f2f2c] outline-none focus:border-bakery-blush focus:ring-2 focus:ring-bakery-blush/20">
                    {messages.contactForm.inquiryOptions.map((option) => (
                        <option key={option}>{option}</option>
                    ))}
                </select>
            </div>
            <Textarea name="message" label={messages.contactForm.message} required placeholder={messages.contactForm.messagePlaceholder} />
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Button type="submit" variant="primary" disabled={status === 'sending'}>
                    {status === 'sending' ? messages.contactForm.sending : messages.contactForm.sendInquiry}
                </Button>
                {status === 'success' ? <p className="text-sm text-[#2f5f3d]">{messages.contactForm.success}</p> : null}
                {status === 'error' ? <p className="text-sm text-[#9b4c4c]">{messages.contactForm.error}</p> : null}
            </div>
        </form>
    );
}
