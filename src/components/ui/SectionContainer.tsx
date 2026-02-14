import { cn } from "@/lib/utils/classnames";

interface SectionContainerProps {
    children: React.ReactNode;
    className?: string;
}

export default function SectionContainer({
    children,
    className,
}: SectionContainerProps) {
    return (
        <section className={cn("py-16 lg:py-24", className)}>
            <div className="mx-auto max-w-7xl px-6 lg:px-8">{children}</div>
        </section>
    );
}
