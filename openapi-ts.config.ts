import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig({
  input: "./openapi/spec.json",
  output: "src/api/generated",
  plugins: [
    {
      name: "@hey-api/client-axios",
      runtimeConfigPath: "./src/api/hey-api.ts",
      throwOnError: true,
    },
    "@hey-api/sdk",
    "zod",
    {
      name: "@tanstack/react-query",
      queryOptions: true,
      queryKeys: true,
      mutationKeys: true,
      mutationOptions: true,
    },
  ],
});
