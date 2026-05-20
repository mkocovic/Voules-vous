import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { PageShell } from "@/components/layout/page-shell";
import { JsonLd } from "@/components/layout/json-ld";
import GiftCardsPageContent from "@/components/gift-cards-page";
import { GIFT_CARD_FAQS } from "@/data/faqs";
import {
  breadcrumbSchema,
  faqPageSchema,
  pageMetadata,
} from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata = pageMetadata({
  title: "Gift Cards — Voulez-Vous",
  description:
    "Give the gift of an unforgettable evening. Voulez-Vous gift cards — digital or physical, $300 minimum — redeemable at our Chicago and Naples venues.",
  path: "/gift-cards",
  imageAlt: "Voulez-Vous Gift Cards",
});

export default async function GiftCardsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <PageShell locale={locale}>
      <JsonLd
        data={[
          faqPageSchema(GIFT_CARD_FAQS),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Gift Cards", path: "/gift-cards" },
          ]),
        ]}
        id="ld-gift-cards"
      />

      <GiftCardsPageContent />
    </PageShell>
  );
}
