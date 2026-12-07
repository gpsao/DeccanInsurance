import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { COMPANY_CONFIG } from "@/config/company";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieConsentBanner } from "@/components/compliance/CookieConsentBanner";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_CONFIG.websiteUrl),
  title: {
    default: `${COMPANY_CONFIG.legalName} | 360° Insurance & Reinsurance Advisory`,
    template: `%s | ${COMPANY_CONFIG.shortName}`,
  },
  description:
    "IRDAI-licensed Composite Insurance & Reinsurance Broker (Reg. No. 178) since 2002. Corporate risk, Employee Benefits, Personal Insurance, Reinsurance Placements & 24x7 Claims Advocacy across Pune, Mumbai & Bengaluru.",
  keywords: [
    "Deccan Insurance Brokers",
    "Composite Insurance Broker India",
    "IRDAI Reg 178",
    "Corporate Insurance Pune Mumbai Bengaluru",
    "Reinsurance Broker India",
    "Group Mediclaim GMC Broker",
    "Claims Advocacy India",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: COMPANY_CONFIG.websiteUrl,
    siteName: COMPANY_CONFIG.legalName,
    title: `${COMPANY_CONFIG.legalName} | 360° Insurance Coverage`,
    description:
      "Strategic corporate, personal, and reinsurance risk solutions backed by swift, fair claims advocacy since 2002.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    name: COMPANY_CONFIG.legalName,
    url: COMPANY_CONFIG.websiteUrl,
    foundingDate: "2002-01",
    description:
      "Composite Insurance and Reinsurance Broker licensed by IRDAI (Reg. No. 178), serving corporate, personal, and reinsurance clients across India.",
    address: COMPANY_CONFIG.offices.map((office) => ({
      "@type": "PostalAddress",
      streetAddress: office.addressLines.join(", "),
      addressLocality: office.city,
      addressRegion: office.state,
      postalCode: office.pinCode,
      addressCountry: "IN",
    })),
    telephone: COMPANY_CONFIG.offices[0].phone,
    sameAs: [COMPANY_CONFIG.social.linkedin],
  };

  return (
    <html
      lang="en-IN"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white text-[#0F172A] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#0B1F3A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <Header />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
