import Link from 'next/link';
import { SectionTitle } from '@/components/ui/section-title';
import { ContactForm } from '@/components/marketing/contact-form';
import { siteSettings } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { getMessages } from '@/lib/i18n';
import { getServerPreferences } from '@/lib/server-preferences';

export default function ContactPage() {
    const { locale } = getServerPreferences();
    const messages = getMessages(locale);

    return (
        <div className="mx-auto max-w-6xl px-6 pb-24 pt-14 sm:px-10 lg:px-12">
            <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-[32px] border border-white/80 bg-white/90 p-10 shadow-soft">
                    <SectionTitle
                        eyebrow={messages.contactPage.eyebrow}
                        title={messages.contactPage.title}
                        description={messages.contactPage.description}
                    />
                    <div className="mt-8 space-y-5 text-sm leading-7 text-[#6f514d]">
                        <p>
                            <strong>{messages.contactPage.whatsapp}</strong>:{' '}
                            <Link href={`https://wa.me/${siteSettings.whatsappNumber.replace(/\D/g, '')}`} className="text-[#8a5a46]">
                                {siteSettings.whatsappNumber}
                            </Link>
                        </p>
                        <p>
                            <strong>{messages.contactPage.instagram}</strong>:{' '}
                            <Link href={siteSettings.instagramUrl} target="_blank" rel="noreferrer" className="text-[#8a5a46]">
                                @MiniPany
                            </Link>
                        </p>
                        <p><strong>{messages.contactPage.address}</strong>: {siteSettings.address}</p>
                        <p><strong>{messages.contactPage.hours}</strong>: {siteSettings.openingHours}</p>
                    </div>
                    <div className="mt-8 rounded-[28px] bg-[#fff5f0] p-6">
                        <p className="text-sm uppercase tracking-[0.35em] text-[#b37a79]">{messages.contactPage.quickQuoteTitle}</p>
                        <p className="mt-3 text-sm leading-7 text-[#6f514d]">{messages.contactPage.quickQuoteDescription}</p>
                        <Button href={`https://wa.me/${siteSettings.whatsappNumber.replace(/\D/g, '')}`} variant="secondary">
                            {messages.contactPage.sendWhatsapp}
                        </Button>
                    </div>
                </div>
                <ContactForm />
            </section>
        </div>
    );
}
