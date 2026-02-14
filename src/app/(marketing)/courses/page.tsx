import Link from "next/link";
import type { Metadata } from "next";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionHeader from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
    title: "Programs",
    description:
        "Structured vocational training pathways in cosmetic and aesthetic arts at CAATA Academy.",
};

const programs = [
    {
        title: "NVQ Beautician Program",
        slug: "nvq-beautician",
        description:
            "Comprehensive training in professional beauty therapy structured according to defined vocational training standards.",
    },
    {
        title: "Nail Technician Training",
        slug: "nail-technician",
        description:
            "Structured instruction in nail care, enhancement techniques, and salon-level service delivery.",
    },
    {
        title: "Skincare & Facial Specialist",
        slug: "skincare-specialist",
        description:
            "Focused training on facial treatment protocols and professional skincare product application.",
    },
    {
        title: "Advanced Hydrodermabrasion Training",
        slug: "hydrodermabrasion",
        description:
            "Specialised instruction in hydrodermabrasion equipment operation and treatment delivery.",
    },
];

export default function CoursesPage() {
    return (
        <SectionContainer>
            <SectionHeader
                title="Programs"
                subtitle="Structured vocational pathways delivered under institutional governance."
            />
            <div className="grid gap-6 md:grid-cols-2">
                {programs.map((program) => (
                    <Link
                        key={program.slug}
                        href={`/courses/${program.slug}`}
                        className="group rounded border border-gray-200 bg-white p-6 transition-colors duration-200 hover:border-brand-gold lg:p-8"
                    >
                        <h3 className="font-serif text-xl font-bold">
                            {program.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-brand-navy/70">
                            {program.description}
                        </p>
                    </Link>
                ))}
            </div>
        </SectionContainer>
    );
}
