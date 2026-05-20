import { defineRouting } from "next-intl/routing";

const raw = process.env.NEXT_PUBLIC_LOCALES ?? "en";
const defaultFromEnv = process.env.NEXT_PUBLIC_DEFAULT_LOCALE ?? "en";
const parsed = raw
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const locales = parsed.length > 0 ? parsed : ["en"];
const defaultLocale = locales.includes(defaultFromEnv)
  ? defaultFromEnv
  : locales[0];

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: locales.length > 1 ? "as-needed" : "never",
});
