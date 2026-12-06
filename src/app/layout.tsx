import type { Metadata } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "@/theme/theme";
import "./globals.css";

// Update NEXT_PUBLIC_SITE_URL in env or replace fallback with your production domain
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sfoursengineering.in";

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
    "EOT crane manufacturer",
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
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "S Four S Engineering",
  description:
    "Industrial crane manufacturer offering EOT cranes, overhead cranes, gantry cranes, jib cranes, wire rope hoists, and crane maintenance & AMC services across India.",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/logo/logo.svg`,
  image: `${SITE_URL}/assets/images/hero_section/hero_image_1.png`,
  telephone: "+91-99448-24727",
  email: "s4sengineeringsolution@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "43/4, Vadugan Thottam, Donbosco Puram, Vellakinaru",
    addressLocality: "Coimbatore",
    addressRegion: "Tamil Nadu",
    postalCode: "641029",
    addressCountry: "IN",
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
