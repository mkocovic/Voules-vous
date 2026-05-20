/**
 * SEO constants + JSON-LD schema builders for Voulez-Vous.
 *
 * All builders return plain objects ready to be JSON.stringify'd into a
 * <script type="application/ld+json"> tag (see <JsonLd> component).
 */

export const SITE = {
  url: "https://voulezvous.com",
  name: "Voulez-Vous Cabaret Lounge",
  shortName: "Voulez-Vous",
  description:
    "A contemporary cabaret lounge where glamour meets fantasy. Immersive dinner show, world-class hospitality, late-night celebration. Chicago · Naples.",
  defaultLocale: "en_US",
  logo: "/logo.png",
  ogImage: "/images/chihome.png",
  // Update these with real handles when available.
  social: {
    instagram: "https://www.instagram.com/voulezvous",
    facebook: "https://www.facebook.com/voulezvous",
  },
  emails: {
    reservations: "reserve@voulezvous.com",
    events: "events@voulezvous.com",
    gifts: "gifts@voulezvous.com",
    careers: "careers@voulezvous.com",
    info: "hello@voulezvous.com",
  },
} as const;

export const LOCATIONS = {
  chicago: {
    slug: "chicago",
    name: "Voulez-Vous Chicago",
    shortName: "Chicago",
    streetAddress: "625 Joliet Road",
    addressLocality: "Willowbrook",
    addressRegion: "IL",
    postalCode: "60527",
    addressCountry: "US",
    // Approximate coords for 625 Joliet Road, Willowbrook, IL.
    latitude: 41.7706,
    longitude: -87.9508,
    telephone: null as string | null,
    image: "/images/chihome.png",
    maximumAttendeeCapacity: 650,
    floors: 3,
  },
  naples: {
    slug: "naples",
    name: "Voulez-Vous Naples",
    shortName: "Naples",
    streetAddress: "11515 Bonita Beach Road SE",
    addressLocality: "Bonita Springs",
    addressRegion: "FL",
    postalCode: "34135",
    addressCountry: "US",
    // Approximate coords for 11515 Bonita Beach Road SE, Bonita Springs, FL.
    latitude: 26.3589,
    longitude: -81.7787,
    telephone: null as string | null,
    image: "/images/naphome.JPG",
    maximumAttendeeCapacity: 500,
    floors: 2,
  },
} as const;

export type LocationKey = keyof typeof LOCATIONS;

/** Absolute URL helper: turns "/chicago" into "https://voulezvous.com/chicago". */
export function abs(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Shared opening hours that apply to BOTH venues:
 * Mon–Wed 16:00–19:00 (à la carte)
 * Thu–Sat 20:00–02:00 (dinner show)
 * Sun closed.
 */
export const OPENING_HOURS_SPEC = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday"],
    opens: "16:00",
    closes: "19:00",
    description: "Restaurant — à la carte",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Thursday", "Friday", "Saturday"],
    opens: "20:00",
    closes: "02:00",
    description: "Dinner Show — Set Menu",
  },
];

// ──────────────────────────── Schema builders ────────────────────────────

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    alternateName: SITE.shortName,
    url: SITE.url,
    logo: {
      "@type": "ImageObject",
      url: abs(SITE.logo),
    },
    description: SITE.description,
    sameAs: [SITE.social.instagram, SITE.social.facebook],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "reservations",
        email: SITE.emails.reservations,
        areaServed: "US",
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "events",
        email: SITE.emails.events,
        areaServed: "US",
        availableLanguage: ["English"],
      },
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    publisher: { "@id": `${SITE.url}/#organization` },
    inLanguage: "en-US",
  };
}

export interface RestaurantSchemaOptions {
  /** Optional richer description override for this location's schema. */
  description?: string;
  /** Optional list of cuisine types served. */
  servesCuisine?: string[];
  /** Optional list of amenity feature names (e.g. "DJ booth"). */
  amenityFeatures?: string[];
}

export function restaurantSchema(
  locationKey: LocationKey,
  opts: RestaurantSchemaOptions = {}
) {
  const loc = LOCATIONS[locationKey];
  const url = abs(`/${loc.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${url}#restaurant`,
    name: loc.name,
    description:
      opts.description ??
      `${loc.name} — an immersive cabaret dinner show, lounge and private events venue.`,
    url,
    image: [abs(loc.image)],
    priceRange: "$$$",
    servesCuisine: opts.servesCuisine ?? [
      "Mediterranean",
      "Contemporary",
      "Dinner Show",
    ],
    acceptsReservations: true,
    address: {
      "@type": "PostalAddress",
      streetAddress: loc.streetAddress,
      addressLocality: loc.addressLocality,
      addressRegion: loc.addressRegion,
      postalCode: loc.postalCode,
      addressCountry: loc.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: loc.latitude,
      longitude: loc.longitude,
    },
    openingHoursSpecification: OPENING_HOURS_SPEC,
    hasMenu: abs("/meni"),
    telephone: loc.telephone ?? undefined,
    maximumAttendeeCapacity: loc.maximumAttendeeCapacity,
    parentOrganization: { "@id": `${SITE.url}/#organization` },
    ...(opts.amenityFeatures
      ? {
          amenityFeature: opts.amenityFeatures.map((name) => ({
            "@type": "LocationFeatureSpecification",
            name,
            value: true,
          })),
        }
      : {}),
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function faqPageSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export interface BreadcrumbItem {
  name: string;
  /** Path relative to site root, e.g. "/chicago". */
  path: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

// ──────────────────────────── Metadata builders ────────────────────────────

import type { Metadata } from "next";

export interface PageMetadataOptions {
  title: string;
  description: string;
  /** Path relative to site root, e.g. "/chicago". */
  path: string;
  /** Optional image to use for OG/Twitter. Falls back to global og image. */
  image?: string;
  imageAlt?: string;
  /** OG type — default "website"; locations can use "restaurant.restaurant". */
  ogType?: string;
}

/**
 * Build a Next Metadata object for a page with full OG, Twitter, canonical.
 * Merges with the layout-level defaults; only override what we need.
 */
export function pageMetadata(opts: PageMetadataOptions): Metadata {
  const image = opts.image ?? SITE.ogImage;
  const imageAlt = opts.imageAlt ?? opts.title;
  const url = abs(opts.path);

  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: opts.title,
      description: opts.description,
      siteName: SITE.name,
      images: [{ url: abs(image), alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [abs(image)],
    },
    ...(opts.ogType
      ? { other: { "og:type": opts.ogType } }
      : {}),
  };
}
