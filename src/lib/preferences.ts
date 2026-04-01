export const APP_LOCALE_COOKIE = 'minipany-locale';
export const APP_THEME_COOKIE = 'minipany-theme';

export type AppLocale = 'en' | 'ar';
export type AppTheme = 'light' | 'dark';

export const SUPPORTED_LOCALES: AppLocale[] = ['en', 'ar'];
export const SUPPORTED_THEMES: AppTheme[] = ['light', 'dark'];

export function normalizeLocale(value?: string | null): AppLocale {
    if (!value) return 'en';
    return SUPPORTED_LOCALES.includes(value as AppLocale) ? (value as AppLocale) : 'en';
}

export function normalizeTheme(value?: string | null): AppTheme {
    if (!value) return 'light';
    return SUPPORTED_THEMES.includes(value as AppTheme) ? (value as AppTheme) : 'light';
}

export function getLocaleDirection(locale: AppLocale) {
    return locale === 'ar' ? 'rtl' : 'ltr';
}

export function getIntlLocale(locale: AppLocale) {
    return locale === 'ar' ? 'ar-EG' : 'en-US';
}
