import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Administrative Dashboard",
};

export default function AdminDashboardPage() {
    return (
        <div className="max-w-3xl">
            <h1 className="font-serif text-2xl font-bold tracking-tight text-brand-navy">
                Administrative Dashboard
            </h1>
            <p className="mt-4 text-base leading-relaxed text-brand-navy/70">
                This section will contain institutional management tools, student
                records, reporting, and governance controls.
            </p>
        </div>
    );
}
