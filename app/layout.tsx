import type { Metadata, Viewport } from "next";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/kaushan-script";
import "@fontsource/noto-nastaliq-urdu";
import "@fontsource/noto-sans-gurmukhi";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { site } from "@/lib/site";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { ScrollWaveform } from "@/components/layout/ScrollWaveform";
import { JsonLd } from "@/components/JsonLd";

// Site-level social preview image. Reuses your existing /api/og route with
// no params, so it renders the default "Nausherwan Nasir" card.
const ogImage = { url: "/api/og", width: 1200, height: 630 };

// Twitter/X handle, derived from your profile URL in site.ts.
const twitterHandle = "@" + site.socials.twitter.split("/").pop();

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.shortName}`,
  },
  description: site.description,
  keywords: [
    "Nausherwan Nasir",
    "software engineer",
    "frontend developer",
    "React",
    "TypeScript",
    "portfolio",
    "Toronto",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: site.url,
    title: `${site.name} — ${site.role}`,
    description: site.description,
    siteName: site.name,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
    creator: twitterHandle,
    images: [ogImage],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: site.url },
  // NOTE: the favicon + apple touch icon are handled automatically by
  // app/icon.tsx and app/apple-icon.tsx — no `icons` field needed here.
};

export const viewport: Viewport = {
  themeColor: "#e9557f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <JsonLd />
      </head>
      <body className="font-sans antialiased">
        <Nav />
        <ScrollWaveform />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
