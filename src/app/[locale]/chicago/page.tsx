import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import LocationPageLayout from "@/components/location-page-layout";
import { PageShell } from "@/components/layout/page-shell";
import { JsonLd } from "@/components/layout/json-ld";
import { getLocation } from "@/lib/api";
import {
  breadcrumbSchema,
  pageMetadata,
  restaurantSchema,
} from "@/lib/seo";

const CHICAGO_DESCRIPTION =
  "Voulez-Vous Chicago — an immersive cabaret dinner show across three floors. Fantasy Room, Lounge with terrace, Private Room. 625 Joliet Road, Willowbrook, IL.";

export const metadata = pageMetadata({
  title: "Chicago — Cabaret Dinner Show in Willowbrook, IL",
  description: CHICAGO_DESCRIPTION,
  path: "/chicago",
  image: "/images/chihome.png",
  imageAlt: "Voulez-Vous Chicago — cabaret dinner show",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Gallery: leg left, dining-room hero center, glas right
const chicagoImages = [
  { src: "/images/leg.jpg", alt: "Cabaret leg detail" },
  { src: "/images/locations/chicago_main_dinner1.jpg", alt: "Chicago — main dining room" },
  { src: "/images/glas.JPG", alt: "Champagne pour" },
];

// Whole-location overview shown right under the gallery, ABOVE the 3 venue cards.
const chicagoOverview = {
  eyebrow: "Voulez-Vous Chicago",
  title: "An evening across three rooms",
  stats: [
    { value: "3", label: "Floors" },
    { value: "650+", label: "Total Capacity" },
  ],
  description:
    "Located in the Chicago suburbs, Voulez-Vous Chicago unfolds across three distinct spaces designed to carry you through the night. Begin with the Fantasy Room — a grand two-level room of cabaret, candlelight and crystal. Climb to the Lounge, where the music takes over and the room becomes its own world. Slip away into the Private Room for a closer kind of evening. Three floors, one night, one address: 625 Joliet Road, Willowbrook.",
  features: [
    "3 floors",
    "Multiple bars",
    "Lounge with Terrace",
    "Live cabaret show",
    "DJ booth",
    "Private room",
  ],
};

const chicagoSpaces = [
  {
    title: "Fantasy Room",
    features: ["380 guests", "3h long cabaret show", "Live DJ performance"],
    description: [
      "Enter a night designed to awaken every sense. Spanning two levels, Voulez Vous accommodates up to 380 guests — featuring a vibrant lower floor for 250 and a refined upper level for 120, each offering its own unique perspective of the immersive dinner show experience.",
      "At the heart of the evening is a world-class culinary journey, where Mediterranean-inspired cuisine, premium seasonal ingredients, and refined presentation come together alongside signature cocktails, fine wines, and exceptional spirits. Each level features its own dedicated bar and full food & beverage service, ensuring guests can indulge in elevated dining and hospitality throughout the entire night.",
    ],
    images: [
      "/images/locations/chicago_main_dinner1.jpg",
      "/images/locations/chicago_main_dinner2.jpg",
      "/images/locations/chicago_main_dinner3.jpg",
      "/images/locations/chicago_main_dinner4.jpg",
      "/images/locations/chicago_main_dinner5.jpg",
    ],
  },
  {
    title: "Lounge",
    features: ["250 guests", "Live DJ performance", "Live bands"],
    description: [
      "A hidden gem within your journey through the night, this space is located on the third floor of Voulez Vous and opens into an entirely distinct world of its own. With a dedicated DJ lineup and occasional live band performances, it delivers a unique atmosphere where music, energy, and immersive nightlife come together in a more intimate setting.",
      "Accommodating up to 250 guests, the level features an intimate stage, premium bottle service, curated finger foods, expertly crafted cocktails, and live bands designed to keep the atmosphere evolving throughout the evening. The result is a space that blends comfort, exclusivity, and high-energy celebration in perfect balance.",
    ],
    images: [
      "/images/locations/chicago_lounge1.jpg",
      "/images/locations/chicago_lounge2.jpg",
      "/images/locations/chicago_lounge3.jpg",
      "/images/locations/chicago_lounge4.jpg",
      "/images/locations/chicago_lounge5.jpg",
    ],
  },
  {
    title: "Private Room",
    features: ["30 guests", "LED screens", "Contact bar zone"],
    description: [
      "With a total capacity of up to 30 guests, this private space is perfectly suited for intimate corporate meetings and exclusive gatherings. Equipped with LED screens and a state-of-the-art sound system, it offers a professional yet refined environment designed for both productivity and presentation.",
      "The room also provides direct access to the terrace, allowing guests to step outside at their convenience.",
    ],
    images: [
      "/images/locations/Private room 1.jpg",
      "/images/locations/Private room 2.jpg",
      "/images/locations/Private room 3.jpg",
    ],
  },
];

export default async function ChicagoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const loc = await getLocation("chicago", locale);

  return (
    <PageShell locale={locale}>
      <JsonLd
        data={[
          restaurantSchema("chicago", {
            description: CHICAGO_DESCRIPTION,
            servesCuisine: [
              "Mediterranean",
              "Contemporary American",
              "Steakhouse",
              "Cabaret Dinner Show",
            ],
            amenityFeatures: [
              "Live cabaret show",
              "DJ booth",
              "Multiple bars",
              "Lounge with terrace",
              "Private room",
              "Aerial performance",
            ],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Chicago", path: "/chicago" },
          ]),
        ]}
        id="ld-chicago"
      />

      <LocationPageLayout
        city="Chicago"
        images={chicagoImages}
        overview={chicagoOverview}
        spaces={chicagoSpaces}
        locale={locale}
        locationSlug="chicago"
        menus={loc.menus}
      />
    </PageShell>
  );
}
