import type { Metadata } from "next";
import { Cormorant_Garamond, Marcellus, Spectral } from "next/font/google";
import Script from "next/script";
import AskLimra from "@/components/AskLimra";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import GoogleTagManager from "@/components/GoogleTagManager";
import JsonLd from "@/components/JsonLd";
import MetaPixel from "@/components/MetaPixel";
import { SITE_URL } from "@/lib/site";
import {
  CONTACT,
  GEO,
  GOOGLE_MAPS_URL,
  HOURS,
  ORDER_URL,
  SOCIALS,
} from "@/data/contact";
import { OPENING_DAY_ISO } from "@/data/opening";
import "./globals.css";

// Every page reads opening-day state (footer hours, hero line, copy), so the
// static pages re-render at most hourly and flip to the open state on the
// morning of opening day (src/data/opening.ts) without a redeploy.
export const revalidate = 3600;

// Pre-paint gate for the home-page entrance: hold the page (CSS does the
// hiding) before first paint so the medallion can build alone. Skipped on
// repeat visits this session and for reduced-motion users.
const INTRO_GATE = `try{var d=document.documentElement;if(location.pathname==="/"&&!sessionStorage.getItem("limra-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("intro-pending");setTimeout(function(){d.classList.remove("intro-pending")},4500)}}catch(e){}`;

// Display headlines — refined, high-contrast serif standing in for the brand's Fiona.
const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

// Roman inscriptional caps — for the wordmark and eyebrow labels (ties to the ancient city).
const roman = Marcellus({
  variable: "--font-roman",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

// Body / subheads — a calm text serif standing in for the brand's Kepler.
const body = Spectral({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Limra Mediterranean Restaurant · Holly Springs, NC",
    template: "%s · Limra",
  },
  description:
    "Mediterranean and Turkish kitchen in Holly Springs, NC. Döner from the spit, wraps, bowls and falafel, all 100% halal. Dine in, take out, or order delivery.",
  alternates: { canonical: "/" },
  // Search Console ownership for https://limramedi.com/ (gokhankelebek@gmail.com).
  verification: { google: "h8WSOXXqjfJVp6TGczrtNfBuoA3nJransejsEPpxB84" },
  openGraph: {
    title: "Limra Mediterranean Restaurant · Holly Springs, NC",
    description: "A modern Mediterranean table, named for an ancient city.",
    type: "website",
    siteName: "Limra Mediterranean Restaurant",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Limra Mediterranean Restaurant · Holly Springs, NC",
    description: "A modern Mediterranean table, named for an ancient city.",
  },
};

// Site-wide Restaurant schema. Hours, address and coordinates match the
// Google Business Profile (GOOGLE_MAPS_URL).
const RESTAURANT_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Limra Mediterranean Restaurant",
  alternateName: "Limra",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  image: [
    `${SITE_URL}/menu/limra-platter.jpg`,
    `${SITE_URL}/chefs-photo.jpg`,
    `${SITE_URL}/opengraph-image`,
  ],
  servesCuisine: ["Mediterranean", "Turkish", "Desserts"],
  slogan: "A modern Mediterranean table, named for an ancient city.",
  acceptsReservations: "False",
  hasMenu: `${SITE_URL}/menu`,
  telephone: CONTACT.phoneSchema,
  email: CONTACT.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "3109 McChesney Hill Loop",
    addressLocality: "Holly Springs",
    addressRegion: "NC",
    postalCode: "27540",
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", ...GEO },
  hasMap: GOOGLE_MAPS_URL,
  openingHoursSpecification: HOURS.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [...h.schemaDays],
    opens: h.opens,
    closes: h.closes,
    validFrom: OPENING_DAY_ISO,
  })),
  sameAs: [GOOGLE_MAPS_URL, ...SOCIALS.map((s) => s.href)],
  potentialAction: {
    "@type": "OrderAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: ORDER_URL,
      actionPlatform: [
        "https://schema.org/DesktopWebPlatform",
        "https://schema.org/MobileWebPlatform",
      ],
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${roman.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink font-body">
        <Script
          id="limra-intro-gate"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: INTRO_GATE }}
        />
        <JsonLd data={RESTAURANT_SCHEMA} />
        {children}
        <AskLimra />
        {/* Production builds only, so local development never pollutes the pixel. */}
        {process.env.NODE_ENV === "production" && <MetaPixel />}
        {process.env.NODE_ENV === "production" && <GoogleAnalytics />}
        {process.env.NODE_ENV === "production" && <GoogleTagManager />}
      </body>
    </html>
  );
}
