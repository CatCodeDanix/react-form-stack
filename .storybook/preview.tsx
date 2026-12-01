import { useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { Preview } from "@storybook/react-vite";
import { DirectionProvider } from "../src/components/ui/direction";
import "../src/index.css";

document.documentElement.dir = "rtl";
document.documentElement.lang = "fa";

function StoryProviders({ children }: { children: ReactNode }) {
  const [client] = useState(() => new QueryClient());

  return (
    <DirectionProvider direction="rtl">
      <QueryClientProvider client={client}>
        <div className="mx-auto max-w-2xl p-6">{children}</div>
      </QueryClientProvider>
    </DirectionProvider>
  );
}

const preview: Preview = {
  decorators: [
    (Story, context) => (
      <StoryProviders key={context.id}>
        <Story />
      </StoryProviders>
    ),
  ],
  parameters: { layout: "fullscreen" },
};

export default preview;
