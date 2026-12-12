import type { Metadata } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "@/theme/theme";
import "./globals.css";

// Update NEXT_PUBLIC_SITE_URL in env or replace fallback with your production domain
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://s4sengineering.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "S Four S Engineering — EOT & Industrial Crane Manufacturer in Coimbatore, India",
    template: "%s | S Four S Engineering",
  },
  description:
    "S Four S Engineering manufactures EOT cranes, overhead cranes, gantry cranes, jib cranes, wire rope hoists, and custom industrial lifting solutions with 25+ years of experience, serving Coimbatore, Tamil Nadu, and across India.",
  keywords: [
    "S Four S Engineering",
    "S Four S Engineering Coimbatore",
    "EOT crane manufacturer",
    "EOT crane manufacturer Coimbatore",
    "overhead crane manufacturer",
    "gantry crane manufacturer",
    "jib crane",
    "wire rope hoist",
    "crane manufacturer Coimbatore",
    "crane manufacturer Tamil Nadu",
    "industrial crane manufacturer India",
    "material handling equipment",
    "crane maintenance and AMC",
  ],
  authors: [{ name: "S Four S Engineering" }],
  creator: "S Four S Engineering",
  publisher: "S Four S Engineering",
  category: "Industrial Manufacturing",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "S Four S Engineering",
    title: "S Four S Engineering — EOT & Industrial Crane Manufacturer",
    description:
      "Precision-engineered EOT cranes, overhead cranes, gantry cranes, jib cranes, wire rope hoists, and 24x7 crane maintenance solutions across India.",
    images: [
      {
        url: "/assets/images/hero_section/hero_image_1.png",
        width: 1200,
        height: 630,
        alt: "S Four S Engineering — Industrial EOT Crane Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "S Four S Engineering — EOT & Industrial Crane Manufacturer",
    description:
      "EOT cranes, overhead cranes, gantry cranes, jib cranes, wire rope hoists, and AMC services in Coimbatore & across India.",
    images: ["/assets/images/hero_section/hero_image_1.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // icons: {
  //   icon: [
  //     { url: "/favicon.ico", sizes: "48x48" },
  //     { url: "/icon-48x48.png", sizes: "48x48", type: "image/png" },
  //     { url: "/icon-96x96.png", sizes: "96x96", type: "image/png" },
  //     { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
  //     { url: "/favicon.svg", type: "image/svg+xml" },
  //   ],
  //   shortcut: "/favicon.ico",
  //   apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  // },
  // Paste your Google Search Console verification token here if using HTML meta tag verification:
  // verification: { google: "YOUR_GOOGLE_VERIFICATION_CODE" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "S Four S Engineering",
  alternateName: "S4S Engineering",
  description:
    "Industrial crane manufacturer in Coimbatore offering EOT cranes, overhead cranes, gantry cranes, jib cranes, wire rope hoists, and crane maintenance & AMC services across India.",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/logo/logo.svg`,
  image: `${SITE_URL}/assets/images/hero_section/hero_image_1.png`,
  telephone: "+91-99448-24727",
  email: "info@s4sengineering.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "43/4, Vadugan Thottam, Donbosco Puram, Vellakinaru",
    addressLocality: "Coimbatore",
    addressRegion: "Tamil Nadu",
    postalCode: "641029",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 11.080289112530503,
    longitude: 76.9680787615023,
  },
  areaServed: "IN",
  knowsAbout: [
    "EOT Cranes",
    "Overhead Cranes",
    "Gantry Cranes",
    "Jib Cranes",
    "Wire Rope Hoists",
    "Crane Maintenance and AMC",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
