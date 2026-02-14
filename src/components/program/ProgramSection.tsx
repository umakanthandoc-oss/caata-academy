interface ProgramSectionProps {
    title: string;
    children: React.ReactNode;
}

export default function ProgramSection({ title, children }: ProgramSectionProps) {
    return (
        <div className="mt-12 first:mt-0">
            <h2 className="font-serif text-2xl font-bold tracking-tight">
                {title}
            </h2>
            <div className="mt-4">{children}</div>
        </div>
    );
}
