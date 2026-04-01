import 'server-only';
import { cookies } from 'next/headers';
import { APP_LOCALE_COOKIE, APP_THEME_COOKIE, getLocaleDirection, normalizeLocale, normalizeTheme } from '@/lib/preferences';

export function getServerPreferences() {
    const cookieStore = cookies();
    const locale = normalizeLocale(cookieStore.get(APP_LOCALE_COOKIE)?.value);
    const theme = normalizeTheme(cookieStore.get(APP_THEME_COOKIE)?.value);

    return {
        locale,
        theme,
        direction: getLocaleDirection(locale)
    };
}
