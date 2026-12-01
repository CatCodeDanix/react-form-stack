import { createContext, useContext, useLayoutEffect, type ReactNode } from "react";
import { DirectionProvider } from "@/components/ui/direction";
import { directionFor, localizeError, numbers, translator, type Locale } from "./messages";

const LocaleContext = createContext<Locale>("en");

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const direction = directionFor(locale);

  useLayoutEffect(() => {
    const html = document.documentElement;
    const { lang, dir } = html;
    html.lang = locale;
    html.dir = direction;
    return () => {
      html.lang = lang;
      html.dir = dir;
    };
  }, [locale, direction]);

  return (
    <LocaleContext.Provider value={locale}>
      <DirectionProvider direction={direction}>{children}</DirectionProvider>
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const locale = useContext(LocaleContext);
  return {
    t: translator(locale),
    formatNumber: numbers[locale],
    errorText: (message: string) => localizeError(locale, message),
  };
}
