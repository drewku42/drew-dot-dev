import type { Metadata, Viewport } from "next";
import { CityBackdrop } from "@/components/CityBackdrop";
import { GlassShell } from "@/components/GlassShell";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import "./globals.css";

const ogImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: `${site.name} — 2x AI startup engineer · Breaking down AI & tech`,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: site.name,
    description: site.description,
    url: "/",
    siteName: site.domain,
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: [ogImage],
  },
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/rss.xml" },
  },
};

export const viewport: Viewport = {
  themeColor: "#0e131b",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const firstScene = site.scenes[0];

  return (
    <html lang="en">
      <head>
        {/* High-priority preload for the hero backdrop (1280w mobile AVIF -> 4K UHD) */}
        <link
          rel="preload"
          as="image"
          type="image/avif"
          imageSrcSet={`${asset(`/scenes/${firstScene.slug}-1280.avif`)} 1280w, ${asset(`/scenes/${firstScene.slug}-1920.avif`)} 1920w, ${asset(`/scenes/${firstScene.slug}-3840.avif`)} 3840w`}
          imageSizes="100vw"
          fetchPriority="high"
        />
      </head>
      <body>
        <CityBackdrop />
        <ServiceWorkerRegister />
        <main className="stage">
          <GlassShell>{children}</GlassShell>
        </main>
      </body>
    </html>
  );
}
