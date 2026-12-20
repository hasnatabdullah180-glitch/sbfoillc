import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "SBFOI LLC | E-commerce, Wholesale & Business Consulting",
    template: "%s | SBFOI LLC",
  },
  description: SITE.description,
  openGraph: {
    title: "SBFOI LLC",
    description: SITE.description,
    siteName: "SBFOI LLC",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    legalName: SITE.name,
    email: SITE.email,
    url: SITE.url,
    description: SITE.description,
    foundingDate: "2026-11-10",
    address: { "@type": "PostalAddress", addressRegion: "NM", addressCountry: "US" },
  };

  return (
    <html lang="en">
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
