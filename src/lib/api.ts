import { notFound } from "next/navigation";
import type { Location, LocationDetail, MenuTree, Locale } from "./types";
import { findLocation, listActiveLocations } from "@/data/locations";
import { findMenu } from "@/data/menus";

// Locations and menus are served from the local hardcoded data layer.
// To re-introduce a remote admin API, swap these implementations to fetch from BASE.

export async function getLocations(locale: Locale): Promise<Location[]> {
  return listActiveLocations(locale);
}

export async function getLocation(slug: string, locale: Locale): Promise<LocationDetail> {
  const loc = findLocation(slug, locale);
  if (!loc) notFound();
  return loc;
}

export async function getMenu(
  _locationSlug: string,
  menuSlug: string,
  locale: Locale
): Promise<MenuTree> {
  const menu = findMenu(menuSlug, locale);
  if (!menu) notFound();
  return menu;
}
