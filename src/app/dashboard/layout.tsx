import Link from "next/link";

const sidebarLinks = [
    { label: "Dashboard Home", href: "/dashboard" },
    { label: "Student Area", href: "/dashboard/student" },
    { label: "Instructor Area", href: "/dashboard/instructor" },
    { label: "Admin Area", href: "/dashboard/admin" },
];

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-dvh">
            {/* Sidebar */}
            <aside className="w-64 shrink-0 border-r border-gray-200 bg-white">
                <div className="px-6 py-6">
                    <Link href="/" className="font-serif text-lg font-bold text-brand-navy">
                        CAATA ACADEMY
                    </Link>
                    <p className="mt-0.5 text-[10px] tracking-wide text-brand-navy/50">
                        Learning Management
                    </p>
                </div>
                <nav className="px-3" aria-label="Dashboard navigation">
                    <ul className="space-y-1">
                        {sidebarLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className="block rounded px-3 py-2 text-sm font-medium text-brand-navy/70 transition-colors duration-200 hover:bg-surface-muted hover:text-brand-navy"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>

            {/* Main content */}
            <div className="flex flex-1 flex-col">
                <header className="flex h-14 items-center border-b border-gray-200 bg-white px-6">
                    <span className="text-sm font-medium text-brand-navy/60">
                        Dashboard
                    </span>
                </header>
                <main className="flex-1 bg-surface-muted p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
