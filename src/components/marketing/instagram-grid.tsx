'use client';
import Link from 'next/link';

const posts = [
    '/logo.svg',
    '/logo.svg',
    '/logo.svg',
    '/logo.svg'
];

export function InstagramGrid() {
    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {posts.map((post, index) => (
                <Link
                    key={index}
                    href="https://www.instagram.com/minipany"
                    target="_blank"
                    rel="noreferrer"
                    className="group overflow-hidden rounded-[28px] border border-white/80 bg-white/90 shadow-soft transition hover:-translate-y-1 hover:shadow-xl"
                >
                    <div className="relative h-64 bg-bakery-cream p-5">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(248,_212,_214,_0.18),_transparent_45%)]" />
                        <div className="absolute inset-0 flex items-center justify-center text-sm uppercase tracking-[0.35em] text-[#8a5a46] opacity-90">
                            @minipany
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    );
}
