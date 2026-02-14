import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Instructor Dashboard",
};

export default function InstructorDashboardPage() {
    return (
        <div className="max-w-3xl">
            <h1 className="font-serif text-2xl font-bold tracking-tight text-brand-navy">
                Instructor Dashboard
            </h1>
            <p className="mt-4 text-base leading-relaxed text-brand-navy/70">
                This section will contain course management tools, assessment
                grading, and instructional resources.
            </p>
        </div>
    );
}
