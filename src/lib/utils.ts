import { Product, ProductFlavor, ProductSize } from '@/types';
import { AppLocale, getIntlLocale } from '@/lib/preferences';
import { getMessages } from '@/lib/i18n';

export function cn(...classes: Array<string | undefined | false | null>) {
    return classes.filter(Boolean).join(' ');
}

export function formatCurrency(value: number, locale: AppLocale = 'en') {
    return new Intl.NumberFormat(getIntlLocale(locale), {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    }).format(value);
}

export function createWhatsAppLink({
    number,
    product,
    size,
    flavor,
    pieces,
    locale = 'en'
}: {
    number: string;
    product: string;
    size?: string;
    flavor?: string;
    pieces?: number;
    locale?: AppLocale;
}) {
    const text = getMessages(locale).productCard.whatsappLines;
    const base = `https://wa.me/${number.replace(/\D/g, '')}`;
    const lines = [
        text.greeting,
        `${text.product}: ${product}`,
        size ? `${text.size}: ${size}` : undefined,
        flavor ? `${text.flavor}: ${flavor}` : undefined,
        pieces ? `${text.pieces}: ${pieces}` : undefined,
        text.request
    ].filter(Boolean);

    return `${base}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function getPriceLabel(size?: ProductSize, locale: AppLocale = 'en') {
    if (!size) {
        return '';
    }
    return `${size.name} • ${formatCurrency(size.price, locale)}`;
}

export function getFlavorLabel(flavor: ProductFlavor, locale: AppLocale = 'en') {
    return flavor.extraPrice ? `${flavor.name} (+${formatCurrency(flavor.extraPrice, locale)})` : flavor.name;
}
