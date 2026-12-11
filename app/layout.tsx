import type { Metadata, Viewport } from "next";
import "./globals.css";
import { PortfolioGuide } from "@/components/ui/portfolio-guide";
import { Nav } from "@/components/ui/nav";
import { Footer } from "@/components/ui/footer";
import { RevealRoot } from "@/components/ui/reveal-root";
import { PERSON, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/constants/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${PERSON.name}` },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: PERSON.name,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION },
  authors: [{ name: PERSON.name, url: PERSON.github }],
};

export const viewport: Viewport = { themeColor: "#101113", colorScheme: "dark" };

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSON.name,
  jobTitle: PERSON.role,
  url: SITE_URL,
  email: `mailto:${PERSON.email}`,
  sameAs: [PERSON.github, PERSON.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Nav />
        <main id="main" className="relative z-10">{children}</main>
        <Footer />
        <PortfolioGuide />
        <RevealRoot />
      </body>
    </html>
  );
}
