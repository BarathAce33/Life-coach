import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Loader } from "@/components/shared/loader";
import { siteConfig } from "@/lib/data";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — Premium Executive & Personal Growth Mentorship`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "life coach",
    "executive coaching",
    "personal growth mentor",
    "confidence coaching",
    "career clarity",
    "leadership development",
    "premium coaching india",
    "sapriyan",
  ],
  openGraph: {
    title: `${siteConfig.name} — Premium Executive Mentorship`,
    description: siteConfig.description,
    url: "https://sapriyan.com",
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Premium Executive Mentorship`,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  description: siteConfig.description,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  url: "https://sapriyan.com",
  jobTitle: "Executive Coach & Personal Growth Mentor",
  knowsAbout: ["Executive Coaching", "Personal Development", "Leadership", "Confidence Building"],
  areaServed: "Worldwide",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="manifest" href="/site.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-cream text-charcoal font-body antialiased min-h-screen flex flex-col overflow-x-hidden">
        <Loader />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
