import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { InquiryProvider } from "@/lib/inquiry-context";
import { SITE_URL } from "@/lib/utils";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Educatin — Premium Coaching for JEE, NEET, UPSC, SSC, Banking & More",
    template: "%s | Educatin",
  },
  description:
    "Transform your future with India's most trusted coaching institute. Expert faculty, proven results, personalized mentorship for JEE, NEET, UPSC, SSC, Banking, Railway and Computer Courses.",
  keywords: [
    "JEE coaching",
    "NEET coaching",
    "UPSC coaching",
    "SSC coaching",
    "Banking coaching",
    "Railway exam",
    "CUET preparation",
    "spoken English",
    "computer courses",
    "premium coaching institute",
  ],
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Educatin",
    title:
      "Educatin — Transform Your Future With Expert Coaching & Proven Results",
    description:
      "Join 25,000+ students cracking JEE, NEET, UPSC, SSC, Banking, Railway & more with India's trusted institute.",
    locale: "en_IN",
    images: [
      {
        url: "/image/og.svg",
        width: 1200,
        height: 630,
        alt: "Educatin — Premium Coaching Institute",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Educatin — Premium Coaching Institute",
    description:
      "Expert faculty, proven results, and personalized mentorship for every major exam.",
    images: ["/image/og.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: { icon: "/image/favicon.svg" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Educatin",
  url: SITE_URL,
  logo: `${SITE_URL}/image/og.svg`,
  description:
    "India's premium coaching institute for JEE, NEET, UPSC, SSC, Banking, Railway, CUET and computer courses.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Education Plaza, MG Road",
    addressLocality: "New Delhi",
    addressRegion: "DL",
    postalCode: "110001",
    addressCountry: "IN",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "12480",
  },
  sameAs: [
    "https://facebook.com",
    "https://instagram.com",
    "https://youtube.com",
    "https://linkedin.com",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="min-h-screen bg-white font-sans text-ink-900 antialiased">
        <InquiryProvider>{children}</InquiryProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
