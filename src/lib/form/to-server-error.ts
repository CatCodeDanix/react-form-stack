import { persianMessage } from "@/lib/i18n/messages";
import { getBy } from "@tanstack/react-form";
import { isAxiosError } from "axios";

const fallback = persianMessage("serverFallback");
const rootKeys = new Set(["detail", "non_field_errors"]);

export function toServerError(error: unknown, values: unknown) {
  const response = isAxiosError(error) ? error.response : undefined;
  const fields: Record<string, string> = {};
  const rootMessages: string[] = [];

  function walk(value: unknown, path = "") {
    if (
      typeof value === "string" ||
      (Array.isArray(value) && value.every((item) => typeof item === "string"))
    ) {
      const message = (Array.isArray(value) ? value.join(" ") : value).trim();
      if (!message) return;

      const fieldPath = path.replace(/\.(\d+)(?=\.|$)/g, "[$1]");
      if (
        path &&
        !path.split(".").some((key) => rootKeys.has(key)) &&
        getBy(values, fieldPath) !== undefined
      ) {
        fields[fieldPath] = message;
      } else {
        rootMessages.push(message);
      }
    } else if (value && typeof value === "object") {
      for (const [key, child] of Object.entries(value)) {
        walk(child, path ? `${path}.${key}` : key);
      }
    }
  }

  if (response?.status === 400 || response?.status === 422) walk(response.data);

  return {
    form: rootMessages.join(" ") || (Object.keys(fields).length === 0 ? fallback : undefined),
    fields,
  };
}
