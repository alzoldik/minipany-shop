'use client';

import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppMessages, getMessages } from '@/lib/i18n';
import { APP_LOCALE_COOKIE, APP_THEME_COOKIE, AppLocale, AppTheme, getLocaleDirection, normalizeLocale, normalizeTheme } from '@/lib/preferences';

interface PreferencesContextValue {
    locale: AppLocale;
    theme: AppTheme;
    messages: AppMessages;
    setLocale: (nextLocale: AppLocale) => void;
    setTheme: (nextTheme: AppTheme) => void;
    toggleTheme: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

function setCookie(name: string, value: string) {
    document.cookie = `${name}=${value}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax`;
}

function applyDocumentPreferences(locale: AppLocale, theme: AppTheme) {
    document.documentElement.lang = locale;
    document.documentElement.dir = getLocaleDirection(locale);
    document.documentElement.classList.toggle('dark', theme === 'dark');
}

export function PreferencesProvider({
    initialLocale,
    initialTheme,
    children
}: {
    initialLocale: AppLocale;
    initialTheme: AppTheme;
    children: ReactNode;
}) {
    const router = useRouter();
    const [locale, setLocaleState] = useState<AppLocale>(initialLocale);
    const [theme, setThemeState] = useState<AppTheme>(initialTheme);

    useEffect(() => {
        const storedTheme = localStorage.getItem(APP_THEME_COOKIE);
        if (!storedTheme) return;
        const normalized = normalizeTheme(storedTheme);
        if (normalized !== theme) {
            setThemeState(normalized);
            setCookie(APP_THEME_COOKIE, normalized);
        }
    }, [theme]);

    useEffect(() => {
        applyDocumentPreferences(locale, theme);
    }, [locale, theme]);

    const setLocale = useCallback(
        (nextLocale: AppLocale) => {
            const normalized = normalizeLocale(nextLocale);
            if (normalized === locale) return;
            setLocaleState(normalized);
            setCookie(APP_LOCALE_COOKIE, normalized);
            router.refresh();
        },
        [locale, router]
    );

    const setTheme = useCallback((nextTheme: AppTheme) => {
        const normalized = normalizeTheme(nextTheme);
        setThemeState(normalized);
        setCookie(APP_THEME_COOKIE, normalized);
        localStorage.setItem(APP_THEME_COOKIE, normalized);
    }, []);

    const toggleTheme = useCallback(() => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    }, [setTheme, theme]);

    const value = useMemo<PreferencesContextValue>(
        () => ({
            locale,
            theme,
            messages: getMessages(locale),
            setLocale,
            setTheme,
            toggleTheme
        }),
        [locale, theme, setLocale, setTheme, toggleTheme]
    );

    return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
    const context = useContext(PreferencesContext);
    if (!context) {
        throw new Error('usePreferences must be used inside PreferencesProvider.');
    }
    return context;
}
