import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Dashboard",
};

export default function DashboardPage() {
    return (
        <div className="max-w-3xl">
            <h1 className="font-serif text-2xl font-bold tracking-tight text-brand-navy">
                Dashboard
            </h1>
            <p className="mt-4 text-base leading-relaxed text-brand-navy/70">
                This area is reserved for future LMS functionality including
                course modules, student access, instructor tools, and
                administrative controls.
            </p>
        </div>
    );
}
