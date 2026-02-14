import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Student Dashboard",
};

export default function StudentDashboardPage() {
    return (
        <div className="max-w-3xl">
            <h1 className="font-serif text-2xl font-bold tracking-tight text-brand-navy">
                Student Dashboard
            </h1>
            <p className="mt-4 text-base leading-relaxed text-brand-navy/70">
                This section will contain enrolled course modules, progress
                tracking, and assessment records.
            </p>
        </div>
    );
}
