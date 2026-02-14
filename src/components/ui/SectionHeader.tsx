import { cn } from "@/lib/utils/classnames";

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    className?: string;
}

export default function SectionHeader({
    title,
    subtitle,
    className,
}: SectionHeaderProps) {
    return (
        <div className={cn("mb-12", className)}>
            <h2 className="font-serif text-3xl font-bold tracking-tight lg:text-4xl">
                {title}
            </h2>
            {subtitle && (
                <p className="mt-4 max-w-2xl text-base text-brand-navy/70">
                    {subtitle}
                </p>
            )}
            <div className="mt-4 h-1 w-12 bg-brand-gold" aria-hidden="true" />
        </div>
    );
}
