import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SectionContainer from "@/components/ui/SectionContainer";
import ProgramSection from "@/components/program/ProgramSection";
import BulletList from "@/components/program/BulletList";
import ProgramTable from "@/components/program/ProgramTable";

interface CourseData {
    title: string;
    description: string;
    overview: string;
    entryRequirements: string[];
    learningOutcomes: string[];
    practicalCompetencies: string[];
    assessmentModel: string;
    careerPathways: string[];
    equipmentRequirements: string;
    certification: { label: string; value: string }[];
}

const courses: Record<string, CourseData> = {
    "nvq-beautician": {
        title: "NVQ Beautician Program",
        description:
            "Comprehensive training in professional beauty therapy structured according to defined vocational training standards.",
        overview:
            "This program provides structured vocational training in core beauty therapy disciplines. Candidates develop competencies through a combination of theoretical instruction and supervised practical training, assessed against defined performance criteria.",
        entryRequirements: [
            "Minimum age of 17 years at the time of enrolment",
            "Completion of secondary education or equivalent",
            "Basic literacy and numeracy proficiency",
            "No prior industry experience required",
        ],
        learningOutcomes: [
            "Demonstrate understanding of skin structure and function",
            "Apply professional consultation and client communication procedures",
            "Perform core beauty treatments to defined competency standards",
            "Maintain health, safety, and hygiene standards in a salon environment",
        ],
        practicalCompetencies: [
            "Skin analysis and consultation procedures",
            "Professional makeup application techniques",
            "Hair removal and waxing protocols",
            "Eyebrow shaping and tinting services",
            "Eyelash treatments and application",
        ],
        assessmentModel:
            "Candidates are assessed through a combination of written examinations, practical demonstrations, and portfolio submissions. Each competency unit is individually assessed against defined performance criteria before certification is awarded.",
        careerPathways: [
            "Salon beauty therapist",
            "Freelance beauty consultant",
            "Beauty counter adviser",
            "Spa treatment therapist",
        ],
        equipmentRequirements:
            "All training equipment and consumables are provided by the Academy during supervised practical sessions. Candidates are advised to acquire a personal professional kit for independent practice upon completion.",
        certification: [
            { label: "Awarding Authority", value: "CAATA Academy (Pvt) Ltd" },
            {
                label: "Assessment Type",
                value: "Written examination and practical demonstration",
            },
            {
                label: "Delivery Model",
                value: "Theory instruction with supervised practical training",
            },
        ],
    },
    "nail-technician": {
        title: "Nail Technician Training",
        description:
            "Structured instruction in nail care, enhancement techniques, and salon-level service delivery.",
        overview:
            "This training programme covers the fundamental and advanced techniques required for professional nail services. Candidates develop practical competencies in manicure, pedicure, nail art, and extension application through structured laboratory sessions.",
        entryRequirements: [
            "Minimum age of 17 years at the time of enrolment",
            "Completion of secondary education or equivalent",
            "Basic literacy proficiency",
            "No prior industry experience required",
        ],
        learningOutcomes: [
            "Demonstrate understanding of nail structure and common conditions",
            "Perform professional manicure and pedicure services",
            "Apply nail art and enhancement techniques to industry standards",
            "Maintain infection control and sterilisation protocols",
        ],
        practicalCompetencies: [
            "Manicure and pedicure procedures",
            "Nail art and design application",
            "Gel and acrylic extension application",
            "Nail repair and maintenance techniques",
            "Hygiene and sterilisation compliance",
        ],
        assessmentModel:
            "Assessment is conducted through practical examination and portfolio review. Each competency area is evaluated individually, with candidates required to meet defined performance standards before progression.",
        careerPathways: [
            "Salon nail technician",
            "Freelance nail artist",
            "Mobile nail service provider",
            "Salon management (with additional training)",
        ],
        equipmentRequirements:
            "All training equipment and consumables are provided during supervised sessions. Candidates are expected to maintain personal hygiene kits throughout the duration of the programme.",
        certification: [
            { label: "Awarding Authority", value: "CAATA Academy (Pvt) Ltd" },
            {
                label: "Assessment Type",
                value: "Practical examination and portfolio review",
            },
            {
                label: "Delivery Model",
                value: "Theory instruction with supervised practical training",
            },
        ],
    },
    "skincare-specialist": {
        title: "Skincare & Facial Specialist",
        description:
            "Focused training on facial treatment protocols and professional skincare product application.",
        overview:
            "This programme provides in-depth training on professional facial treatments and skincare product application. Candidates develop diagnostic assessment skills and treatment planning competencies through structured clinical practice.",
        entryRequirements: [
            "Minimum age of 18 years at the time of enrolment",
            "Completion of secondary education or equivalent",
            "Basic understanding of anatomy is advantageous but not required",
            "No prior industry experience required",
        ],
        learningOutcomes: [
            "Demonstrate understanding of facial skin anatomy and physiology",
            "Conduct structured skin analysis and condition assessment",
            "Develop and implement individualised treatment plans",
            "Apply professional skincare products according to manufacturer protocols",
        ],
        practicalCompetencies: [
            "Facial analysis and treatment planning",
            "Chemical peel and mask application",
            "Facial massage techniques",
            "Product selection and application protocols",
            "Post-treatment care and documentation",
        ],
        assessmentModel:
            "Assessment includes written theory examinations, supervised practical demonstrations, and case study submissions. Candidates must demonstrate competency across all treatment protocols before certification.",
        careerPathways: [
            "Skincare specialist in clinical settings",
            "Facial treatment therapist",
            "Skincare product consultant",
            "Dermatology clinic assistant (with additional qualifications)",
        ],
        equipmentRequirements:
            "Professional-grade facial treatment equipment and skincare products are provided during all supervised training sessions. Candidates are advised on appropriate products for independent practice.",
        certification: [
            { label: "Awarding Authority", value: "CAATA Academy (Pvt) Ltd" },
            {
                label: "Assessment Type",
                value: "Written examination, practical demonstration, and case study",
            },
            {
                label: "Delivery Model",
                value: "Theory instruction with clinical practical training",
            },
        ],
    },
    hydrodermabrasion: {
        title: "Advanced Hydrodermabrasion Training",
        description:
            "Specialised instruction in hydrodermabrasion equipment operation and treatment delivery.",
        overview:
            "This advanced programme provides specialised training in hydrodermabrasion technology and treatment delivery. Candidates develop competencies in equipment operation, skin assessment, and professional treatment protocols under direct supervision.",
        entryRequirements: [
            "Minimum age of 18 years at the time of enrolment",
            "Prior completion of a recognised skincare or beauty therapy qualification",
            "Demonstrated understanding of skin anatomy and physiology",
            "Evidence of professional practice experience is advantageous",
        ],
        learningOutcomes: [
            "Demonstrate understanding of hydrodermabrasion technology and mechanisms",
            "Conduct pre-treatment skin assessment and suitability evaluation",
            "Operate hydrodermabrasion equipment safely and effectively",
            "Manage contraindications and adverse treatment responses",
        ],
        practicalCompetencies: [
            "Equipment calibration and operation",
            "Skin assessment for treatment suitability",
            "Safety and contraindication management",
            "Treatment delivery and technique application",
            "Post-treatment evaluation and documentation",
        ],
        assessmentModel:
            "Assessment is conducted through supervised practical examination and written theory evaluation. Candidates must demonstrate full operational competency with hydrodermabrasion equipment before certification is issued.",
        careerPathways: [
            "Advanced skin treatment specialist",
            "Hydrodermabrasion treatment provider",
            "Clinical aesthetics practitioner (with additional qualifications)",
            "Training and assessment roles (with additional qualifications)",
        ],
        equipmentRequirements:
            "All hydrodermabrasion equipment and treatment consumables are provided during supervised training. Candidates must familiarise themselves with equipment specifications and manufacturer guidelines.",
        certification: [
            { label: "Awarding Authority", value: "CAATA Academy (Pvt) Ltd" },
            {
                label: "Assessment Type",
                value: "Practical examination and written evaluation",
            },
            {
                label: "Delivery Model",
                value: "Supervised equipment-based practical training",
            },
        ],
    },
};

const validSlugs = Object.keys(courses);

export function generateStaticParams() {
    return validSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({
    params,
}: {
    params: { slug: string };
}): Metadata {
    const course = courses[params.slug];
    if (!course) return {};

    return {
        title: course.title,
        description: course.description,
    };
}

export default function CoursePage({
    params,
}: {
    params: { slug: string };
}) {
    const course = courses[params.slug];

    if (!course) {
        notFound();
    }

    return (
        <SectionContainer>
            <h1 className="font-serif text-3xl font-bold tracking-tight lg:text-4xl">
                {course.title}
            </h1>
            <div className="mt-4 h-1 w-12 bg-brand-gold" aria-hidden="true" />

            <div className="mt-12 space-y-12">
                <ProgramSection title="Program Overview">
                    <p className="text-base leading-relaxed text-brand-navy/80">
                        {course.overview}
                    </p>
                </ProgramSection>

                <ProgramSection title="Entry Requirements">
                    <BulletList items={course.entryRequirements} />
                </ProgramSection>

                <ProgramSection title="Learning Outcomes">
                    <BulletList items={course.learningOutcomes} />
                </ProgramSection>

                <ProgramSection title="Practical Competencies">
                    <BulletList items={course.practicalCompetencies} />
                </ProgramSection>

                <ProgramSection title="Assessment Model">
                    <p className="text-base leading-relaxed text-brand-navy/80">
                        {course.assessmentModel}
                    </p>
                </ProgramSection>

                <ProgramSection title="Career Pathways">
                    <BulletList items={course.careerPathways} />
                </ProgramSection>

                <ProgramSection title="Equipment Requirements">
                    <p className="text-base leading-relaxed text-brand-navy/80">
                        {course.equipmentRequirements}
                    </p>
                </ProgramSection>

                <ProgramSection title="Certification">
                    <ProgramTable rows={course.certification} />
                </ProgramSection>
            </div>
        </SectionContainer>
    );
}
