'use client';

import Link from 'next/link';
import { useState } from 'react';
import { NavLink } from '@/components/ui/nav-link';
import { Button } from '@/components/ui/button';
import { usePreferences } from '@/components/providers/preferences-provider';

const navItemKeys = [
    { href: '/', key: 'home' },
    { href: '/menu', key: 'menu' },
    { href: '/about', key: 'about' },
    { href: '/catering', key: 'catering' },
    { href: '/contact', key: 'contact' }
] as const;

export function SiteHeader() {
    const [open, setOpen] = useState(false);
    const { locale, theme, messages, setLocale, toggleTheme } = usePreferences();

    const nextLocale = locale === 'en' ? 'ar' : 'en';
    const nextLocaleLabel = locale === 'en' ? messages.header.switchToArabic : messages.header.switchToEnglish;

    return (
        <header className="sticky top-0 z-40 border-b border-white/70 bg-white/95 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-6 py-4 md:px-10">
                <Link href="/" className="text-2xl font-semibold text-[#8a5a46]">MiniPany</Link>

                <div className="hidden items-center gap-2 md:flex">
                    <button
                        type="button"
                        onClick={toggleTheme}
                        className="rounded-full border border-[#f0d5d6] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8a5a46] hover:bg-bakery-cream"
                    >
                        {messages.header.themeLabel}: {theme === 'dark' ? messages.header.dark : messages.header.light}
                    </button>
                    <button
                        type="button"
                        onClick={() => setLocale(nextLocale)}
                        className="rounded-full border border-[#f0d5d6] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8a5a46] hover:bg-bakery-cream"
                    >
                        {messages.header.localeLabel}: {nextLocaleLabel}
                    </button>
                </div>

                <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-full border border-[#f0d5d6] bg-bakery-cream p-3 text-sm text-[#8a5a46] md:hidden"
                    onClick={() => setOpen(!open)}
                >
                    {messages.header.mobileMenu}
                </button>

                <nav className={`fixed inset-x-0 bottom-0 top-20 bg-white/95 p-6 backdrop-blur-xl md:static md:block md:bg-transparent md:p-0 ${open ? 'block' : 'hidden'}`}>
                    <div className="space-y-4 md:flex md:items-center md:gap-6 md:space-y-0">
                        {navItemKeys.map((item) => (
                            <NavLink key={item.href} href={item.href} onNavigate={() => setOpen(false)}>
                                {messages.common[item.key]}
                            </NavLink>
                        ))}
                        <div className="flex items-center gap-2 md:hidden">
                            <button
                                type="button"
                                onClick={toggleTheme}
                                className="rounded-full border border-[#f0d5d6] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8a5a46] hover:bg-bakery-cream"
                            >
                                {messages.header.themeLabel}: {theme === 'dark' ? messages.header.dark : messages.header.light}
                            </button>
                            <button
                                type="button"
                                onClick={() => setLocale(nextLocale)}
                                className="rounded-full border border-[#f0d5d6] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8a5a46] hover:bg-bakery-cream"
                            >
                                {messages.header.localeLabel}: {nextLocaleLabel}
                            </button>
                        </div>
                        <Button href="/contact" variant="secondary" className="md:ml-3">
                            {messages.common.orderNow}
                        </Button>
                    </div>
                </nav>
            </div>
        </header>
    );
}
