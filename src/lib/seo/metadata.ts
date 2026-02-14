import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";

export function buildSiteMetadata(): Metadata {
    return {
        title: {
            default: siteConfig.name,
            template: `%s | ${siteConfig.name}`,
        },
        description: siteConfig.description,
        metadataBase: new URL(siteConfig.url),
        robots: {
            index: true,
            follow: true,
        },
        openGraph: {
            type: "website",
            locale: siteConfig.locale,
            url: siteConfig.url,
            siteName: siteConfig.name,
            title: siteConfig.name,
            description: siteConfig.description,
        },
        twitter: {
            card: "summary_large_image",
            title: siteConfig.name,
            description: siteConfig.description,
        },
    };
}

export function buildSiteViewport(): Viewport {
    return {
        themeColor: siteConfig.themeColor,
    };
}
