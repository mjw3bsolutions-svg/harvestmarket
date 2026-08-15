import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { site } from "@/data/site-content";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.shopharvestmarket.com"),
  title: {
    default: "Harvest Market | Butcher, Produce, Deli & Smoothies in Titusville, FL",
    template: "%s | Harvest Market",
  },
  description: site.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.shopharvestmarket.com/",
    siteName: site.name,
    title: "Harvest Market | Titusville’s Neighborhood Market",
    description: site.description,
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 800,
        alt: "Harvest Market fresh displays",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harvest Market | Titusville, FL",
    description: site.description,
    images: ["/images/hero.jpg"],
  },
  icons: {
    icon: "/images/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.shopharvestmarket.com/#localbusiness",
  name: site.name,
  description: site.description,
  url: "https://www.shopharvestmarket.com/",
  telephone: site.phoneTel,
  email: site.email,
  image: "https://www.shopharvestmarket.com/images/hero.jpg",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 28.608108,
    longitude: -80.818005,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "10:00",
      closes: "15:00",
    },
  ],
  areaServed: {
    "@type": "City",
    name: "Titusville",
  },
  sameAs: [site.facebookUrl],
  slogan: site.pitch,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-green focus:shadow"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        {children}
        <span className="sr-only">{fullAddress}</span>
      </body>
    </html>
  );
}
