import type { LocationDetail, Location } from "@/lib/types";

type Translatable = { en: string; es: string };

interface LocationSeed {
  id: number;
  slug: string;
  name: Translatable;
  address: string | null;
  phone: string | null;
  menuSlugs: string[]; // references menus in menus.ts by slug
}

const locationSeeds: LocationSeed[] = [
  {
    id: 1,
    slug: "chicago",
    name: { en: "Chicago", es: "Chicago" },
    address: "625 Joliet Road, Willowbrook, IL 60527",
    phone: null,
    menuSlugs: ["kuhinja", "bar"],
  },
  {
    id: 2,
    slug: "naples",
    name: { en: "Naples", es: "Nápoles" },
    address: "11515 Bonita Beach Road SE, Bonita Springs, FL 34135",
    phone: null,
    menuSlugs: ["kuhinja", "bar"],
  },
];

function t(field: Translatable, locale: string): string {
  return field[locale as keyof Translatable] ?? field.en;
}

export function listActiveLocations(locale = "en"): Location[] {
  return locationSeeds.map((l) => ({
    id: l.id,
    slug: l.slug,
    name: t(l.name, locale),
    address: l.address,
    phone: l.phone,
  }));
}

export function findLocation(slug: string, locale = "en"): LocationDetail | null {
  // Deferred import avoids circular dependency with menus.ts
  const { menus } = require("./menus") as typeof import("./menus");

  const seed = locationSeeds.find((l) => l.slug === slug);
  if (!seed) return null;

  const menuSummaries = seed.menuSlugs
    .map((ms) => menus.find((m: { menu: { slug: string } }) => m.menu.slug === ms))
    .filter((m): m is NonNullable<typeof m> => !!m)
    .map((m) => ({
      id: m.menu.id,
      slug: m.menu.slug,
      name: m.menu.name, // already translated when read via findMenu
    }));

  return {
    id: seed.id,
    slug: seed.slug,
    name: t(seed.name, locale),
    address: seed.address,
    phone: seed.phone,
    menus: menuSummaries,
  };
}
