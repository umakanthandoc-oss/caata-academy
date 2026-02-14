"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/classnames";

const navLinks = [
    { label: "Programs", href: "/courses" },
    { label: "Centres", href: "/centres" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/apply" },
];

const languages = [
    { label: "EN", code: "en" },
    { label: "සි", code: "si" },
    { label: "த", code: "ta" },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
            <nav
                className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8"
                aria-label="Main navigation"
            >
                {/* Brand */}
                <Link href="/" className="flex flex-col">
                    <span className="font-serif text-xl font-bold leading-tight tracking-tight text-brand-navy">
                        CAATA ACADEMY
                    </span>
                    <span className="text-[11px] leading-tight tracking-wide text-brand-navy/60">
                        Cosmetic &amp; Aesthetic Arts Training Academy
                    </span>
                </Link>

                {/* Desktop navigation */}
                <div className="hidden items-center gap-8 lg:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-brand-navy/80 transition-colors duration-200 hover:text-brand-navy"
                        >
                            {link.label}
                        </Link>
                    ))}

                    <Button href="/apply" variant="primary">
                        Apply Now
                    </Button>

                    {/* Language toggle placeholder */}
                    <div
                        className="flex items-center gap-1.5 text-xs text-brand-navy/50"
                        aria-label="Language selector"
                    >
                        {languages.map((lang, i) => (
                            <span key={lang.code} className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    className={cn(
                                        "transition-colors duration-200 hover:text-brand-navy",
                                        i === 0 && "font-medium text-brand-navy"
                                    )}
                                >
                                    {lang.label}
                                </button>
                                {i < languages.length - 1 && (
                                    <span aria-hidden="true">|</span>
                                )}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Mobile toggle */}
                <button
                    type="button"
                    className="inline-flex items-center justify-center rounded p-2 text-brand-navy lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
                    aria-label={mobileOpen ? "Close menu" : "Open menu"}
                    aria-expanded={mobileOpen}
                    onClick={() => setMobileOpen(!mobileOpen)}
                >
                    <svg
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        aria-hidden="true"
                    >
                        {mobileOpen ? (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        ) : (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                            />
                        )}
                    </svg>
                </button>
            </nav>

            {/* Mobile menu */}
            {mobileOpen && (
                <div className="border-t border-gray-100 bg-white lg:hidden">
                    <div className="mx-auto max-w-7xl space-y-1 px-6 pb-4 pt-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="block rounded px-3 py-2 text-sm font-medium text-brand-navy/80 transition-colors duration-200 hover:bg-surface-muted hover:text-brand-navy"
                                onClick={() => setMobileOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}

                        <div className="pt-2">
                            <Button
                                href="/apply"
                                variant="primary"
                                className="w-full justify-center"
                            >
                                Apply Now
                            </Button>
                        </div>

                        {/* Mobile language toggle */}
                        <div className="flex items-center gap-2 px-3 pt-3 text-xs text-brand-navy/50">
                            {languages.map((lang, i) => (
                                <span key={lang.code} className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        className={cn(
                                            "transition-colors duration-200 hover:text-brand-navy",
                                            i === 0 && "font-medium text-brand-navy"
                                        )}
                                    >
                                        {lang.label}
                                    </button>
                                    {i < languages.length - 1 && (
                                        <span aria-hidden="true">|</span>
                                    )}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
