import type { Metadata } from "next";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionHeader from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
    title: "Admissions & Enquiries",
    description:
        "Submit your interest to begin professional training at CAATA Academy. Admissions enquiries and programme guidance.",
};

const courseOptions = [
    "NVQ Beautician Program",
    "Nail Technician Training",
    "Skincare & Facial Specialist",
    "Advanced Hydrodermabrasion Training",
];

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "947XXXXXXXX";

export default function ApplyPage() {
    return (
        <>
            {/* ── Header ── */}
            <SectionContainer>
                <SectionHeader
                    title="Admissions & Enquiries"
                    subtitle="Begin your training journey with CAATA Academy."
                />
                <div className="max-w-3xl">
                    <p className="text-base leading-relaxed text-brand-navy/80">
                        Applicants may submit their interest through the form below. Our
                        admissions team will review your details and provide guidance on
                        programme selection and next steps.
                    </p>
                </div>
            </SectionContainer>

            {/* ── Interest Form ── */}
            <SectionContainer className="bg-surface-muted">
                <div className="mx-auto max-w-2xl">
                    <form method="post" action="/api/apply" className="space-y-6">
                        {/* Full Name */}
                        <div>
                            <label
                                htmlFor="fullName"
                                className="block text-sm font-medium text-brand-navy"
                            >
                                Full Name <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="text"
                                id="fullName"
                                name="fullName"
                                required
                                className="mt-1 block w-full rounded border border-gray-300 bg-white px-4 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/20"
                            />
                        </div>

                        {/* Phone Number */}
                        <div>
                            <label
                                htmlFor="phone"
                                className="block text-sm font-medium text-brand-navy"
                            >
                                Phone Number <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                required
                                className="mt-1 block w-full rounded border border-gray-300 bg-white px-4 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/20"
                            />
                        </div>

                        {/* WhatsApp Number */}
                        <div>
                            <label
                                htmlFor="whatsapp"
                                className="block text-sm font-medium text-brand-navy"
                            >
                                WhatsApp Number <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="tel"
                                id="whatsapp"
                                name="whatsapp"
                                required
                                className="mt-1 block w-full rounded border border-gray-300 bg-white px-4 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/20"
                            />
                            <p className="mt-1 text-xs text-brand-navy/50">
                                Used for admissions communication and updates.
                            </p>
                        </div>

                        {/* Email Address */}
                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-medium text-brand-navy"
                            >
                                Email Address <span className="text-red-600">*</span>
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                className="mt-1 block w-full rounded border border-gray-300 bg-white px-4 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/20"
                            />
                        </div>

                        {/* Course of Interest */}
                        <div>
                            <label
                                htmlFor="course"
                                className="block text-sm font-medium text-brand-navy"
                            >
                                Course of Interest <span className="text-red-600">*</span>
                            </label>
                            <select
                                id="course"
                                name="course"
                                required
                                defaultValue=""
                                className="mt-1 block w-full rounded border border-gray-300 bg-white px-4 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/20"
                            >
                                <option value="" disabled>
                                    Select a programme
                                </option>
                                {courseOptions.map((course) => (
                                    <option key={course} value={course}>
                                        {course}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Preferred Training Centre */}
                        <div>
                            <label
                                htmlFor="centre"
                                className="block text-sm font-medium text-brand-navy"
                            >
                                Preferred Training Centre{" "}
                                <span className="text-red-600">*</span>
                            </label>
                            <select
                                id="centre"
                                name="centre"
                                required
                                defaultValue="Colombo Campus"
                                className="mt-1 block w-full rounded border border-gray-300 bg-white px-4 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/20"
                            >
                                <option value="Colombo Campus">Colombo Campus</option>
                            </select>
                        </div>

                        {/* Message */}
                        <div>
                            <label
                                htmlFor="message"
                                className="block text-sm font-medium text-brand-navy"
                            >
                                Message{" "}
                                <span className="text-xs font-normal text-brand-navy/50">
                                    (optional)
                                </span>
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                rows={4}
                                className="mt-1 block w-full resize-y rounded border border-gray-300 bg-white px-4 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/20"
                            />
                        </div>

                        {/* Submit */}
                        <div>
                            <Button type="submit" variant="primary">
                                Submit Interest
                            </Button>
                        </div>
                    </form>
                </div>
            </SectionContainer>

            {/* ── WhatsApp Direct CTA ── */}
            <SectionContainer>
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="font-serif text-2xl font-bold tracking-tight">
                        Prefer to speak directly?
                    </h2>
                    <p className="mt-4 text-base text-brand-navy/70">
                        Applicants may contact the admissions team via WhatsApp for
                        preliminary guidance before formal enrolment.
                    </p>
                    <div className="mt-6">
                        <Button
                            href={`https://wa.me/${whatsappNumber}`}
                            variant="secondary"
                        >
                            Contact via WhatsApp
                        </Button>
                    </div>
                </div>
            </SectionContainer>

            {/* ── Institutional Note ── */}
            <div className="border-t border-gray-200 bg-surface-muted px-6 py-8 lg:px-8">
                <div className="mx-auto max-w-2xl">
                    <ul className="space-y-1 text-center text-xs text-brand-navy/50">
                        <li>
                            Submission of interest does not guarantee enrolment.
                        </li>
                        <li>
                            Admission is subject to eligibility review.
                        </li>
                        <li>
                            Programme availability may vary.
                        </li>
                    </ul>
                </div>
            </div>
        </>
    );
}
