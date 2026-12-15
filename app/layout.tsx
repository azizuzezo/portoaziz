import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { person, summary } from "@/lib/content/profile";
import { ServiceWorkerRegistrar } from "@/components/chrome/service-worker-registrar";
import { Footer } from "@/components/chrome/footer";
import { RailBackdrop } from "@/components/chrome/rail-backdrop";
import { Navbar } from "@/components/chrome/navbar";
import { LightboxProvider } from "@/components/motion/lightbox";
import { MotionProvider, ScrollProgress } from "@/components/motion/motion";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const description = `${person.headline}. ${summary.lead}`;

export const metadata: Metadata = {
  metadataBase: new URL(person.siteUrl),
  title: { default: `${person.name} | ${person.headline}`, template: `%s | ${person.name}` },
  description,
  keywords: [
    "Abdul Aziz Setiawan",
    "Customer Experience",
    "CRM",
    "Systems Analyst",
    "Forward Deployed Engineer",
    "Skor Technologies",
    "Teman Kereta",
  ],
  authors: [{ name: person.name }],
  openGraph: {
    title: person.name,
    description,
    url: person.siteUrl,
    siteName: person.name,
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: person.name,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#08090d" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.headline,
  worksFor: { "@type": "Organization", name: "Skor Technologies" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bogor",
    addressCountry: "ID",
  },
  email: person.email,
  url: person.siteUrl,
  sameAs: [person.linkedin],
};

// The site is light-only; clear a dark class a previous version may have left behind.
const lightScript = `(function(){try{document.documentElement.classList.remove("dark");}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={poppins.variable}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: lightScript }} />
        {/* Without JavaScript the scroll reveals never run, so show everything as-is. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body id="top" className="min-h-screen font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ServiceWorkerRegistrar />
        <MotionProvider>
          <LightboxProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
            >
              Skip to content
            </a>
            {/* One moving backdrop for the whole site, behind every page, top to bottom. */}
            <RailBackdrop />
            <ScrollProgress />
          <Navbar />
            <main id="main">{children}</main>
            <Footer />
          </LightboxProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
