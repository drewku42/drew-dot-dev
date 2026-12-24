import type { Metadata, Viewport } from "next";
import { CityBackdrop } from "@/components/CityBackdrop";
import { GlassShell } from "@/components/GlassShell";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.description,
    url: site.url,
    siteName: site.domain,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
  },
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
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
        {/* High-priority preload for the hero 4K/Retina backdrop + avatar so first paint is instant */}
        <link
          rel="preload"
          as="image"
          type="image/avif"
          imageSrcSet={`${asset(`/scenes/${firstScene.slug}-1920.avif`)} 1920w, ${asset(`/scenes/${firstScene.slug}-3840.avif`)} 3840w`}
          imageSizes="100vw"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href={asset(site.avatarWebp)}
          type="image/webp"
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
