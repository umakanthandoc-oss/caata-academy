import Image from "next/image";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionHeader from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";

const programTracks = [
    {
        title: "NVQ Beautician Program",
        description:
            "Comprehensive training in professional beauty therapy structured according to defined vocational training standards.",
        competencies: [
            "Skin analysis and consultation procedures",
            "Professional makeup application techniques",
            "Hair removal and waxing protocols",
        ],
    },
    {
        title: "Nail Technician Training",
        description:
            "Structured instruction in nail care, enhancement techniques, and salon-level service delivery.",
        competencies: [
            "Manicure and pedicure procedures",
            "Nail art and extension application",
            "Hygiene and sterilisation compliance",
        ],
    },
    {
        title: "Skincare & Facial Specialist",
        description:
            "Focused training on facial treatment protocols and professional skincare product application.",
        competencies: [
            "Facial analysis and treatment planning",
            "Chemical peel and mask application",
            "Post-treatment care and documentation",
        ],
    },
    {
        title: "Advanced Hydrodermabrasion Training",
        description:
            "Specialised instruction in hydrodermabrasion equipment operation and treatment delivery.",
        competencies: [
            "Equipment calibration and operation",
            "Skin assessment for treatment suitability",
            "Safety and contraindication management",
        ],
    },
];

const trainingSteps = [
    { step: "01", title: "Theory Instruction" },
    { step: "02", title: "Trainer Demonstration" },
    { step: "03", title: "Supervised Practice" },
    { step: "04", title: "Competency Assessment" },
    { step: "05", title: "Certification" },
];

const governanceItems = [
    "Centralized curriculum control",
    "Standardized competency assessments",
    "Hygiene and laboratory compliance protocols",
    "Fixed-centre practical delivery model",
];

export default function HomePage() {
    return (
        <>
            {/* ── Hero Section ── */}
            <section className="relative bg-brand-navy py-24 lg:py-32">
                <Image
                    src="/images/academy-hero.jpg"
                    alt="Professional cosmetic training environment"
                    fill
                    priority
                    className="object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-brand-navy/80" aria-hidden="true" />
                <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="max-w-2xl">
                        <h1 className="font-serif text-4xl font-bold tracking-tight text-white lg:text-5xl">
                            CAATA ACADEMY
                        </h1>
                        <p className="mt-2 font-serif text-lg text-brand-gold">
                            Cosmetic &amp; Aesthetic Arts Training Academy
                        </p>
                        <p className="mt-6 text-base leading-relaxed text-white/80">
                            Structured vocational training delivered under centralized
                            governance and competency-based assessment standards.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Button href="/courses" variant="primary">
                                View Programs
                            </Button>
                            <Button href="/apply" variant="secondary" className="border-white text-white hover:bg-white hover:text-brand-navy">
                                Apply for Admission
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Academy Overview ── */}
            <SectionContainer>
                <SectionHeader
                    title="Academy Overview"
                    subtitle="Professional vocational education in cosmetic and aesthetic arts."
                />
                <div className="max-w-3xl">
                    <p className="text-base leading-relaxed text-brand-navy/80">
                        CAATA Academy delivers competency-based vocational education
                        through a structured model of theory instruction and supervised
                        practical laboratory training. All programmes are administered
                        under the governance of the Colombo Campus, ensuring
                        standardized curriculum delivery and a consistent assessment
                        model across all training activities.
                    </p>
                </div>
            </SectionContainer>

            {/* ── Program Tracks ── */}
            <SectionContainer className="bg-surface-muted">
                <SectionHeader
                    title="Program Tracks"
                    subtitle="Structured training pathways in cosmetic and aesthetic disciplines."
                />
                <div className="grid gap-8 md:grid-cols-2">
                    {programTracks.map((program) => (
                        <div
                            key={program.title}
                            className="rounded border border-gray-200 bg-white p-6 lg:p-8"
                        >
                            <h3 className="font-serif text-xl font-bold">
                                {program.title}
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-brand-navy/70">
                                {program.description}
                            </p>
                            <ul className="mt-4 space-y-2">
                                {program.competencies.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-start gap-2 text-sm text-brand-navy/80"
                                    >
                                        <span
                                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold"
                                            aria-hidden="true"
                                        />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </SectionContainer>

            {/* ── Training Model ── */}
            <SectionContainer>
                <SectionHeader
                    title="Training Model"
                    subtitle="A sequential competency-based training methodology."
                />
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
                    {trainingSteps.map((item) => (
                        <div key={item.step} className="text-center lg:text-left">
                            <span className="font-serif text-3xl font-bold text-brand-gold">
                                {item.step}
                            </span>
                            <h3 className="mt-2 text-sm font-medium">{item.title}</h3>
                        </div>
                    ))}
                </div>
            </SectionContainer>

            {/* ── Governance & Quality Assurance ── */}
            <SectionContainer className="bg-surface-muted">
                <SectionHeader
                    title="Governance & Quality Assurance"
                    subtitle="Institutional controls ensuring consistent training standards."
                />
                <ul className="max-w-2xl space-y-3">
                    {governanceItems.map((item) => (
                        <li
                            key={item}
                            className="flex items-start gap-3 text-base text-brand-navy/80"
                        >
                            <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold"
                                aria-hidden="true"
                            />
                            {item}
                        </li>
                    ))}
                </ul>
            </SectionContainer>

            {/* ── Colombo Campus ── */}
            <SectionContainer>
                <SectionHeader
                    title="Colombo Campus"
                    subtitle="Governance & Primary Training Centre"
                />
                <div className="max-w-3xl">
                    <p className="text-base leading-relaxed text-brand-navy/80">
                        The Colombo Campus serves as the institutional authority for
                        curriculum development, assessment oversight, and certification
                        issuance. All programme standards and quality assurance
                        protocols are administered centrally from this location.
                    </p>
                </div>
            </SectionContainer>

            {/* ── Future Affiliated Centres ── */}
            <SectionContainer className="bg-surface-muted py-12 lg:py-16">
                <p className="text-center text-sm text-brand-navy/60">
                    Expansion to affiliated training centres is planned under the
                    institutional development roadmap.
                </p>
            </SectionContainer>

            {/* ── Final CTA ── */}
            <section className="bg-brand-navy py-16 lg:py-24">
                <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
                    <h2 className="font-serif text-3xl font-bold tracking-tight text-white lg:text-4xl">
                        Begin Your Professional Training
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-base text-white/70">
                        Submit your interest application to initiate the structured
                        admissions process.
                    </p>
                    <div className="mt-8">
                        <Button href="/apply" variant="primary">
                            Apply Now
                        </Button>
                    </div>
                </div>
            </section>
        </>
    );
}
