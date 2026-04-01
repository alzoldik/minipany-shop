import type { Metadata } from 'next';
import '../styles/globals.css';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { PreferencesProvider } from '@/components/providers/preferences-provider';
import { getServerPreferences } from '@/lib/server-preferences';

export const metadata: Metadata = {
    title: 'MiniPany — Mini bakery catering for celebrations',
    description: 'MiniPany creates premium mini sandwiches, burgers, croissants, and catering trays for weddings, birthdays, and special occasions.',
    metadataBase: new URL('https://www.minipany.example'),
    openGraph: {
        title: 'MiniPany',
        description: 'Soft, elegant mini bakery catering for your next gathering.',
        type: 'website',
        url: 'https://www.minipany.example',
        siteName: 'MiniPany'
    }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    const { locale, theme, direction } = getServerPreferences();

    return (
        <html lang={locale} dir={direction} className={theme === 'dark' ? 'dark' : undefined} suppressHydrationWarning>
            <body>
                <PreferencesProvider initialLocale={locale} initialTheme={theme}>
                    <div className="min-h-screen">
                        <SiteHeader />
                        <main>{children}</main>
                        <SiteFooter />
                    </div>
                </PreferencesProvider>
            </body>
        </html>
    );
}
