interface SummaryCardProps {
    label: string;
    value: number;
}

export function SummaryCard({ label, value }: SummaryCardProps) {
    return (
        <div className="rounded-[28px] border border-white/80 bg-white/90 p-6 shadow-soft">
            <p className="text-sm uppercase tracking-[0.35em] text-[#b37a79]">{label}</p>
            <p className="mt-4 text-3xl font-semibold text-[#432e2e]">{value}</p>
        </div>
    );
}
