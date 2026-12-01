import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, lazyPlugins } from "vite-plus";
import { playwright } from "vite-plus/test/browser-playwright";

export default defineConfig({
  base: "/react-form-stack/",
  plugins: lazyPlugins(() => [react(), tailwindcss()]),
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  fmt: { ignorePatterns: ["src/api/generated/**"] },
  lint: {
    ignorePatterns: ["src/api/generated/**"],
    options: { typeAware: true, typeCheck: true },
  },
  staged: { "*": "vp check --fix" },
  test: {
    projects: [
      {
        test: {
          name: "unit",
          include: ["src/**/*.test.ts"],
        },
      },
      {
        test: {
          name: "browser",
          include: ["src/**/*.browser.test.tsx"],
          setupFiles: ["./src/tests/browser-setup.ts"],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({ launchOptions: { ignoreDefaultArgs: ["--hide-scrollbars"] } }),
            instances: [{ browser: "chromium" }],
            screenshotDirectory: "./test-results",
          },
        },
      },
    ],
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: [
        "src/api/generated/**",
        "src/**/*.stories.tsx",
        "src/**/*.test.{ts,tsx}",
        "src/tests/**",
      ],
      reporter: ["text", "html"],
      thresholds: {
        statements: 90,
        branches: 85,
        functions: 85,
        lines: 90,
      },
    },
  },
});
