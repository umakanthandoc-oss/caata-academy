import type { Metadata } from "next";
import Image from "next/image";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionHeader from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
    title: "Training Centres",
    description:
        "CAATA Academy training centres — centralized institutional governance and structured vocational delivery.",
};

const deliverySteps = [
    "Theory Instruction",
    "Trainer Demonstration",
    "Supervised Practical Training",
    "Competency-Based Assessment",
    "Certification Issuance",
];

export default function CentresPage() {
    return (
        <>
            {/* ── Introduction ── */}
            <SectionContainer>
                <SectionHeader
                    title="Training Centres"
                    subtitle="Structured delivery under centralized institutional governance."
                />
                <div className="max-w-3xl">
                    <p className="text-base leading-relaxed text-brand-navy/80">
                        The Academy operates under centralized curriculum control, with
                        all training administered through the Colombo Campus. Future
                        affiliated centres will operate under defined institutional
                        standards, ensuring consistent programme delivery and quality
                        assurance across all locations.
                    </p>
                </div>
            </SectionContainer>

            {/* ── Colombo Campus ── */}
            <SectionContainer className="bg-surface-muted">
                <div className="grid items-start gap-12 lg:grid-cols-2">
                    <div className="relative aspect-[4/3] overflow-hidden rounded">
                        <Image
                            src="/images/colombo-campus.jpg"
                            alt="CAATA Academy Colombo Campus training environment"
                            fill
                            className="object-cover rounded"
                        />
                    </div>
                    <div>
                        <SectionHeader
                            title="Colombo Campus"
                            subtitle="Governance & Primary Training Centre"
                        />
                        <p className="text-base leading-relaxed text-brand-navy/80">
                            The Colombo Campus serves as the institutional authority
                            responsible for curriculum development, assessment oversight,
                            certification issuance, and quality assurance supervision.
                            All programme standards, training protocols, and academic
                            policies are administered centrally from this location.
                        </p>
                    </div>
                </div>
            </SectionContainer>

            {/* ── Delivery Model ── */}
            <SectionContainer>
                <SectionHeader
                    title="Delivery Model"
                    subtitle="Standardized training methodology across all centres."
                />
                <div className="max-w-2xl space-y-4">
                    {deliverySteps.map((step, index) => (
                        <div key={step} className="flex items-center gap-4">
                            <span className="font-serif text-2xl font-bold text-brand-gold">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="text-base font-medium text-brand-navy">
                                {step}
                            </span>
                        </div>
                    ))}
                </div>
                <p className="mt-8 max-w-3xl text-sm text-brand-navy/60">
                    All training delivery follows standardized institutional protocols
                    governed by the Academy.
                </p>
            </SectionContainer>

            {/* ── Future Affiliated Centres ── */}
            <SectionContainer className="bg-surface-muted">
                <SectionHeader
                    title="Affiliated Training Centres (Planned)"
                    subtitle="Institutional expansion under centralized governance."
                />
                <div className="max-w-3xl">
                    <p className="text-base leading-relaxed text-brand-navy/80">
                        Expansion to additional affiliated centres will occur under
                        centralized governance and standardized curriculum control. Each
                        affiliated centre will operate in compliance with institutional
                        academic and quality assurance policies.
                    </p>
                </div>
            </SectionContainer>
        </>
    );
}
