import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site, siteUrl } from "../lib/site";
import "./globals.css";

const title = `${site.name} | Oficina mecânica em Pederneiras, SP`;
const imageUrl = siteUrl && new URL("/og-dumont.jpg", siteUrl).href;

export const metadata: Metadata = {
  title,
  description: site.description,
  metadataBase: siteUrl,
  alternates: siteUrl && { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    title,
    description: site.description,
    url: siteUrl,
    images: imageUrl && [
      {
        url: imageUrl,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: imageUrl && [{ url: imageUrl, alt: site.name }],
  },
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": siteUrl && new URL("/#oficina", siteUrl).href,
  name: site.name,
  description: site.description,
  url: siteUrl?.href,
  image: imageUrl,
  telephone: site.phoneHref,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.street}, ${site.address.neighborhood}`,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  openingHoursSpecification: site.hours.map(({ opens, closes }) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens,
    closes,
  })),
  sameAs: [site.instagramUrl],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
