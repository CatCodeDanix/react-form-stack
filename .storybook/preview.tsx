import { useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { Preview } from "@storybook/react-vite";
import { LocaleProvider } from "../src/lib/i18n/locale-provider";
import { toLocale, type Locale } from "../src/lib/i18n/messages";
import "../src/index.css";

function StoryProviders({ children, locale }: { children: ReactNode; locale: Locale }) {
  const [client] = useState(() => new QueryClient());

  return (
    <LocaleProvider locale={locale}>
      <QueryClientProvider client={client}>
        <div className="mx-auto max-w-2xl p-6">{children}</div>
      </QueryClientProvider>
    </LocaleProvider>
  );
}

const preview: Preview = {
  initialGlobals: { locale: "en" },
  globalTypes: {
    locale: {
      description: "Form language and direction",
      toolbar: {
        title: "Language",
        dynamicTitle: true,
        items: [
          { value: "en", title: "English", right: "LTR" },
          { value: "fa", title: "فارسی", right: "RTL" },
        ],
      },
    },
  },
  decorators: [
    (Story, context) => (
      <StoryProviders key={context.id} locale={toLocale(context.globals.locale)}>
        <Story />
      </StoryProviders>
    ),
  ],
  parameters: { layout: "fullscreen" },
};

export default preview;
