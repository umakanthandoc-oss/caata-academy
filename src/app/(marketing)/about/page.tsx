import type { Metadata } from "next";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionHeader from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
    title: "About",
    description:
        "Learn about CAATA Academy — our governance model, academic structure, and commitment to professional vocational training standards.",
};

const governanceItems = [
    "Centralized curriculum development",
    "Standardized competency-based assessment",
    "Academic oversight from Colombo Campus",
    "Controlled expansion to affiliated centres",
];

const qualityItems = [
    "Standardized assessment criteria",
    "Hygiene and laboratory compliance protocols",
    "Instructor supervision standards",
    "Documented performance records",
];

const roadmapItems = [
    "Curriculum expansion across cosmetic and aesthetic disciplines",
    "Digital learning system development",
    "Affiliated centre expansion under institutional governance",
    "Institutional accreditation pursuit",
];

export default function AboutPage() {
    return (
        <>
            {/* ── Introduction ── */}
            <SectionContainer>
                <SectionHeader
                    title="About CAATA ACADEMY"
                    subtitle="Cosmetic & Aesthetic Arts Training Academy"
                />
                <div className="max-w-3xl">
                    <p className="text-base leading-relaxed text-brand-navy/80">
                        CAATA Academy (Pvt) Ltd was established to provide structured
                        vocational pathways in cosmetic and aesthetic arts. The Academy
                        operates under a competency-based training model, with all
                        programmes governed centrally through the Colombo Campus. Our
                        commitment is to maintain professional standards across
                        curriculum delivery, practical training, and candidate
                        assessment.
                    </p>
                </div>
            </SectionContainer>

            {/* ── Vision & Mission ── */}
            <SectionContainer className="bg-surface-muted">
                <SectionHeader title="Vision & Mission" />
                <div className="grid gap-12 md:grid-cols-2">
                    <div>
                        <h3 className="font-serif text-xl font-bold">Vision</h3>
                        <p className="mt-4 text-base leading-relaxed text-brand-navy/80">
                            To establish a nationally recognised institution for
                            structured vocational excellence in cosmetic and aesthetic
                            arts, ensuring accessible professional training through
                            responsible institutional growth and consistent academic
                            standards.
                        </p>
                    </div>
                    <div>
                        <h3 className="font-serif text-xl font-bold">Mission</h3>
                        <p className="mt-4 text-base leading-relaxed text-brand-navy/80">
                            To deliver structured vocational training under centralized
                            quality control, providing supervised practical education in
                            cosmetic and aesthetic disciplines while upholding hygiene,
                            safety, and professional conduct standards across all
                            training activities.
                        </p>
                    </div>
                </div>
            </SectionContainer>

            {/* ── Governance Model ── */}
            <SectionContainer>
                <SectionHeader
                    title="Governance Model"
                    subtitle="Institutional controls ensuring structured academic delivery."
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

            {/* ── Academic Structure ── */}
            <SectionContainer className="bg-surface-muted">
                <SectionHeader
                    title="Academic Structure"
                    subtitle="A sequential methodology from theory to certification."
                />
                <div className="max-w-3xl">
                    <p className="text-base leading-relaxed text-brand-navy/80">
                        All programmes follow a structured academic progression beginning
                        with theory instruction, followed by trainer-led demonstration
                        and supervised practical training. Candidates are evaluated
                        through performance-based assessment against defined competency
                        criteria. Upon successful completion, candidates proceed through
                        a structured certification process administered by the Academy.
                    </p>
                </div>
            </SectionContainer>

            {/* ── Quality Control ── */}
            <SectionContainer>
                <SectionHeader
                    title="Quality Control"
                    subtitle="Standards maintained across all training operations."
                />
                <ul className="max-w-2xl space-y-3">
                    {qualityItems.map((item) => (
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

            {/* ── Hygiene & Safety ── */}
            <SectionContainer className="bg-surface-muted">
                <SectionHeader
                    title="Hygiene & Safety Commitment"
                    subtitle="Professional standards for candidate and client protection."
                />
                <div className="max-w-3xl">
                    <p className="text-base leading-relaxed text-brand-navy/80">
                        The Academy maintains professional sanitation protocols and
                        equipment handling standards across all training facilities.
                        Candidates are trained in proper sterilisation procedures,
                        personal protective equipment usage, and client safety awareness.
                        Responsibility for maintaining hygiene compliance is instilled as
                        a core professional competency throughout all programmes.
                    </p>
                </div>
            </SectionContainer>

            {/* ── Future Development Roadmap ── */}
            <SectionContainer>
                <SectionHeader
                    title="Future Development Roadmap"
                    subtitle="Planned institutional development initiatives."
                />
                <ul className="max-w-2xl space-y-3">
                    {roadmapItems.map((item) => (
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
        </>
    );
}
