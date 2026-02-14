interface BulletListProps {
    items: string[];
}

export default function BulletList({ items }: BulletListProps) {
    return (
        <ul className="space-y-2">
            {items.map((item) => (
                <li
                    key={item}
                    className="flex items-start gap-2 text-base text-brand-navy/80"
                >
                    <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold"
                        aria-hidden="true"
                    />
                    {item}
                </li>
            ))}
        </ul>
    );
}
