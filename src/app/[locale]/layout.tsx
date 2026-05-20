import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Inter, Playfair_Display } from "next/font/google";
import { routing } from "@/i18n/routing";
import { SITE, organizationSchema, websiteSchema } from "@/lib/seo";
import { JsonLd } from "@/components/layout/json-ld";
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const HOMEPAGE_TITLE = `${SITE.name} | Chicago & Naples`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: HOMEPAGE_TITLE,
    template: "%s | Voulez-Vous",
  },
  description: SITE.description,
  keywords: [
    "cabaret",
    "cabaret lounge",
    "dinner show",
    "nightlife",
    "Chicago",
    "Naples",
    "Bonita Springs",
    "Willowbrook",
    "private events",
    "live performance",
    "fine dining",
    "Mediterranean cuisine",
    "luxury venue",
    "DJ",
  ],
  applicationName: SITE.name,
  authors: [{ name: SITE.shortName, url: SITE.url }],
  creator: SITE.shortName,
  publisher: SITE.shortName,
  category: "Restaurant",
  alternates: { canonical: SITE.url },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: HOMEPAGE_TITLE,
    description: SITE.description,
    url: SITE.url,
    locale: SITE.defaultLocale,
    images: [
      {
        url: SITE.ogImage,
        width: 2816,
        height: 1536,
        alt: SITE.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOMEPAGE_TITLE,
    description: SITE.description,
    images: [SITE.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
  // Site verification — add provider IDs when registering Search Console / Bing.
  // verification: { google: "...", other: { "msvalidate.01": "..." } },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-noir text-cream`}
      >
        {/* Global structured data — appears on every page so search engines
            can link the brand entity across the site graph. */}
        <JsonLd
          data={[organizationSchema(), websiteSchema()]}
          mode="graph"
          id="ld-global"
        />

        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
