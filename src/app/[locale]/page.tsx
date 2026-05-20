import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Hero from "@/components/hero";
import AboutSection from "@/components/about-section";
import LocationsSection from "@/components/locations-section";
import ExperienceSection from "@/components/experience-section";
import PrivateEventsSection from "@/components/private-events-section";
import FaqSection from "@/components/faq-section";
import ReserveSection from "@/components/reserve-section";
import { PageShell } from "@/components/layout/page-shell";
import { JsonLd } from "@/components/layout/json-ld";
import { HOMEPAGE_FAQS } from "@/data/faqs";
import {
  faqPageSchema,
  restaurantSchema,
} from "@/lib/seo";

export const metadata = {
  title: "Where Glamour Meets Fantasy",
  description:
    "Voulez-Vous is a contemporary cabaret lounge where every evening unfolds in acts — dinner show, lounge, late-night celebration. Chicago & Naples.",
  alternates: { canonical: "/" },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <PageShell locale={locale}>
      {/* Both venues are linked from the homepage; surface them as Restaurant
          entities so they show up in Google Knowledge Panel / Maps results
          even when users land on the brand page first. */}
      <JsonLd
        data={[
          restaurantSchema("chicago"),
          restaurantSchema("naples"),
          faqPageSchema(HOMEPAGE_FAQS),
        ]}
        id="ld-home"
      />

      <Hero />
      <AboutSection />
      <LocationsSection />
      <ExperienceSection />
      <PrivateEventsSection />
      <FaqSection />
      <ReserveSection />
    </PageShell>
  );
}
