import { getMessages } from '@/lib/i18n';
import { getServerPreferences } from '@/lib/server-preferences';

export default function Loading() {
    const { locale } = getServerPreferences();
    const messages = getMessages(locale);

    return (
        <div className="grid min-h-[70vh] place-items-center text-center">
            <div className="rounded-[32px] border border-white/80 bg-white/90 p-10 shadow-soft">
                <p className="text-sm uppercase tracking-[0.35em] text-[#b37a79]">{messages.loadingPage.loading}</p>
                <div className="mt-5 h-3 w-40 animate-pulse rounded-full bg-bakery-blush/40" />
            </div>
        </div>
    );
}
