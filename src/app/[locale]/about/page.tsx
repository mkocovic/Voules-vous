import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { PageShell } from "@/components/layout/page-shell";
import { JsonLd } from "@/components/layout/json-ld";
import AboutPageContent from "@/components/about-page";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata = pageMetadata({
  title: "About — Story, Mission & Vision",
  description:
    "The story, mission and vision behind Voulez-Vous — a cabaret lounge where glamour meets fantasy across two venues, Chicago and Naples.",
  path: "/about",
  image: "/images/chef.png",
  imageAlt: "Voulez-Vous — masked chef preparing prime cut",
});

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <PageShell locale={locale}>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
        id="ld-about"
      />

      <AboutPageContent />
    </PageShell>
  );
}
