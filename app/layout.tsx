import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { site } from "@/lib/site";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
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
    images: [ogImage], // ADDED: was missing, so home-page shares had no preview image.
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
    creator: twitterHandle, // ADDED
    images: [ogImage], // ADDED
  },
  robots: { index: true, follow: true },
  alternates: { canonical: site.url },
  // NOTE: the favicon + apple touch icon are handled automatically by
  // app/icon.tsx and app/apple-icon.tsx — no `icons` field needed here.
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

// Set theme before paint to avoid a flash of the wrong theme.
const themeScript = `
  try {
    var t = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd />
      </head>
      <body className="grain font-sans antialiased">
        <CustomCursor />
        <Nav />
        <main className="relative z-10 pt-16 sm:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
