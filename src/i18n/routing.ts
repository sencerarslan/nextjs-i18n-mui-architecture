import { pathnames } from "@/i18n/pathnames";
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["tr", "en", "de"],
  defaultLocale: "tr",
  localePrefix: "as-needed",
  localeDetection: true,
  localeCookie: true,
  pathnames,
});
