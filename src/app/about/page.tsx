import { SectionTitle } from '@/components/ui/section-title';
import { getMessages } from '@/lib/i18n';
import { getServerPreferences } from '@/lib/server-preferences';

export default function AboutPage() {
    const { locale } = getServerPreferences();
    const messages = getMessages(locale);

    return (
        <div className="mx-auto max-w-6xl px-6 pb-24 pt-14 sm:px-10 lg:px-12">
            <section className="space-y-6 rounded-[32px] border border-white/80 bg-white/90 p-10 shadow-soft">
                <SectionTitle
                    eyebrow={messages.aboutPage.eyebrow}
                    title={messages.aboutPage.title}
                    description={messages.aboutPage.description}
                />
                <div className="grid gap-10 lg:grid-cols-2">
                    <div className="space-y-4 text-sm leading-7 text-[#6f514d]">
                        <p>{messages.aboutPage.paragraphs[0]}</p>
                        <p>{messages.aboutPage.paragraphs[1]}</p>
                    </div>
                    <div className="space-y-4 text-sm leading-7 text-[#6f514d]">
                        <p>{messages.aboutPage.paragraphs[2]}</p>
                        <p>{messages.aboutPage.paragraphs[3]}</p>
                    </div>
                </div>
            </section>

            <section className="mt-14 grid gap-10 lg:grid-cols-3">
                {messages.aboutPage.values.map((item) => (
                    <div key={item.title} className="rounded-[32px] border border-white/80 bg-[#fff5f0] p-8 shadow-soft">
                        <h3 className="text-xl font-semibold text-[#432e2e]">{item.title}</h3>
                        <p className="mt-4 text-sm leading-7 text-[#6f514d]">{item.content}</p>
                    </div>
                ))}
            </section>

            <section className="mt-14 rounded-[32px] bg-[#fff3ef] p-10 shadow-soft">
                <h2 className="text-3xl font-semibold text-[#432e2e]">{messages.aboutPage.specialTitle}</h2>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-[#6f514d]">{messages.aboutPage.specialDescription}</p>
            </section>
        </div>
    );
}
