import type { Metadata, Viewport } from "next";
import { Lato, Nunito_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE_URL, absoluteUrl, site } from "@/lib/site";

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito-sans",
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
  preload: true,
});
const lato = Lato({ subsets: ["latin"], variable: "--font-lato-face", weight: ["900"], display: "swap", preload: true });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Automatic Doors & Shutters in Lahore, Pakistan | Automatica",
    template: "%s",
  },
  description: site.description,
  applicationName: "Automatica",
  keywords: [
    "automatic doors Lahore",
    "automatic sliding doors Pakistan",
    "roller shutters Lahore",
    "automatic boom barriers",
    "parking barriers Pakistan",
    "industrial shutter doors",
    "security shutters",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: "Automatica",
    title: "Automatic Doors & Shutters in Lahore, Pakistan | Automatica",
    description: site.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Automatica | Automatic Doors & Shutters Pakistan",
    description: site.description,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#123b5d",
  width: "device-width",
  initialScale: 1,
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: site.name,
  description: site.description,
  url: SITE_URL,
  image: absoluteUrl("/opengraph-image.jpg"),
  logo: absoluteUrl("/images/brand/automatica-logo-navy.png"),
  telephone: site.phone.international.replace(/\s/g, ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: site.address.countryCode,
  },
  areaServed: [
    { "@type": "City", name: "Lahore" },
    { "@type": "Country", name: "Pakistan" },
  ],
  sameAs: [site.social.instagram.url, site.social.facebook.url],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-PK" data-scroll-behavior="smooth" className={`${nunitoSans.variable} ${lato.variable}`}>
      <body className="flex min-h-svh flex-col overflow-x-clip">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[100] -translate-y-20 rounded-full bg-navy px-5 py-3 font-display text-sm font-semibold text-white transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <JsonLd data={localBusiness} />
        <MotionProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingContact />
        </MotionProvider>
      </body>
    </html>
  );
}
