import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = await requestLocale;

  // Ensure that the incoming `locale` is valid
  const targetLocale =
    locale &&
    routing.locales.includes(locale as (typeof routing.locales)[number])
      ? (locale as string)
      : routing.defaultLocale;

  return {
    locale: targetLocale,
    messages: (await import(`../../messages/${targetLocale}.json`)).default,
  };
});
