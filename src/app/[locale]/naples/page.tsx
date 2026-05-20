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

const NAPLES_DESCRIPTION =
  "Voulez-Vous Naples — a 500+ guest cabaret dinner show with the Glamour Room and an intimate celebrity-booth Lounge. 11515 Bonita Beach Road SE, Bonita Springs, FL.";

export const metadata = pageMetadata({
  title: "Naples — Cabaret Dinner Show in Bonita Springs, FL",
  description: NAPLES_DESCRIPTION,
  path: "/naples",
  image: "/images/naphome.JPG",
  imageAlt: "Voulez-Vous Naples — Glamour Room",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Gallery: leg2 left, dining-room hero center, glas2 right
const naplesImages = [
  { src: "/images/leg2.jpg", alt: "Cabaret leg detail" },
  { src: "/images/locations/naples_main1.webp", alt: "Naples — Glamour Room" },
  { src: "/images/glas2.JPG", alt: "Champagne pour" },
];

const naplesOverview = {
  eyebrow: "Voulez-Vous Naples",
  title: "Two rooms, one continuous night",
  stats: [
    { value: "2", label: "Distinct Rooms" },
    { value: "500+", label: "Total Capacity" },
  ],
  description:
    "Voulez-Vous Naples carries the night across two distinct spaces. The Glamour Room welcomes up to 350 guests for a three-hour cabaret performance where exceptional dining meets world-class entertainment. As the show ends, the energy carries over into the Lounge — an intimate room of 150 anchored by a celebrity booth, four LED screens and a dedicated stage for live DJ sets and curated performances.",
  features: [
    "Two rooms",
    "350-guest dinner show",
    "150-guest lounge",
    "International DJ",
    "Celebrity booth",
    "LED screens",
    "Smoking & non-smoking areas",
  ],
};

const naplesSpaces = [
  {
    title: "Glamour Room",
    features: [
      "350 Guests",
      "4 digital screens available for events",
      "DJ booth",
      "Smoking and non-smoking areas",
    ],
    description: [
      "Experience an immersive Dinner Show designed to captivate from beginning to end. Welcoming up to 350 guests, the evening unfolds through a three-hour cabaret performance where exceptional dining meets world-class entertainment.",
      "As the show concludes, the atmosphere transitions seamlessly into a vibrant nightlife experience, with an international DJ elevating the energy while full food and beverage service continues in an elegant, high-energy setting.",
    ],
    images: [
      "/images/locations/naples_main1.jpg",
      "/images/locations/naples_main2.jpg",
      "/images/locations/naples_main3.jpg",
      "/images/locations/naples_main4.jpg",
      "/images/locations/naples_main5.jpg",
    ],
  },
  {
    title: "Lounge",
    features: [
      "150 guests",
      "LED screens",
      "Celebrity booth with live entertainment",
    ],
    description: [
      "Designed to balance scale with intimacy, the space accommodates 150 guests and is enhanced by four LED screens that elevate the immersive ambiance.",
      "At its center, an exclusive celebrity booth for up to 10 guests sits directly in front of a dedicated stage for live DJ sets and curated performances. A refined bar offers bespoke cocktails and elevated food service, completing a seamless and sophisticated experience.",
    ],
    images: [
      "/images/locations/naples_lounge1.jpg",
      "/images/locations/naples_lounge2.jpg",
      "/images/locations/naples_lounge3.jpg",
      "/images/locations/naples_lounge4.jpg",
      "/images/locations/naples_lounge5.jpg",
    ],
  },
];

export default async function NaplesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const loc = await getLocation("naples", locale);

  return (
    <PageShell locale={locale}>
      <JsonLd
        data={[
          restaurantSchema("naples", {
            description: NAPLES_DESCRIPTION,
            servesCuisine: [
              "Mediterranean",
              "Contemporary American",
              "Steakhouse",
              "Cabaret Dinner Show",
            ],
            amenityFeatures: [
              "Live cabaret show",
              "International DJ",
              "Celebrity booth",
              "LED screens",
              "Curated live performances",
            ],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Naples", path: "/naples" },
          ]),
        ]}
        id="ld-naples"
      />

      <LocationPageLayout
        city="Naples"
        images={naplesImages}
        overview={naplesOverview}
        spaces={naplesSpaces}
        locale={locale}
        locationSlug="naples"
        menus={loc.menus}
      />
    </PageShell>
  );
}
