import Link from "next/link";

const quickLinks = [
    { label: "Programs", href: "/programs" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Apply Now", href: "/apply" },
];

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-brand-navy text-white">
            <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
                <div className="grid gap-12 md:grid-cols-3">
                    {/* Column 1: About */}
                    <div>
                        <h3 className="font-serif text-lg font-bold">CAATA ACADEMY</h3>
                        <p className="mt-4 text-sm leading-relaxed text-white/70">
                            CAATA Academy (Pvt) Ltd is a professional vocational training
                            institution specialising in cosmetic and aesthetic arts education.
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="font-serif text-lg font-bold">Quick Links</h3>
                        <ul className="mt-4 space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/70 transition-colors duration-200 hover:text-brand-gold"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Contact */}
                    <div>
                        <h3 className="font-serif text-lg font-bold">Contact</h3>
                        <p className="mt-4 text-sm leading-relaxed text-white/70">
                            Contact details will be updated soon.
                        </p>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/10">
                <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
                    <p className="text-center text-xs text-white/50">
                        &copy; {year} CAATA ACADEMY. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
