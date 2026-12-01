import type { CreateClientConfig } from "./generated/client";
import { apiAxios } from "./axios";

export const createClientConfig: CreateClientConfig = (config) => ({
  ...config,
  axios: apiAxios,
});
