import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { buildSiteMetadata, buildSiteViewport } from "@/lib/seo/metadata";
import "./globals.css";

const fontSans = Inter({
    subsets: ["latin"],
    variable: "--font-sans",
    display: "swap",
});

const fontSerif = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-serif",
    display: "swap",
});

export const metadata: Metadata = buildSiteMetadata();
export const viewport: Viewport = buildSiteViewport();

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${fontSans.variable} ${fontSerif.variable}`}>
            <body className="min-h-dvh bg-surface text-brand-navy antialiased font-sans">
                {children}
            </body>
        </html>
    );
}
