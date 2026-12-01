import { persianMessage } from "@/lib/i18n/messages";
import { isAxiosError } from "axios";
import { get, type FieldPath, type FieldValues, type UseFormReturn } from "react-hook-form";

const fallback = persianMessage("serverFallback");
const rootKeys = new Set(["detail", "non_field_errors"]);

export function applyServerErrors<T extends FieldValues>(
  error: unknown,
  { getValues, setError }: Pick<UseFormReturn<T>, "getValues" | "setError">,
) {
  const response = isAxiosError(error) ? error.response : undefined;
  const values = getValues();
  const rootMessages: string[] = [];
  let mapped = false;

  function walk(value: unknown, path = "") {
    if (
      typeof value === "string" ||
      (Array.isArray(value) && value.every((item) => typeof item === "string"))
    ) {
      const message = (Array.isArray(value) ? value.join(" ") : value).trim();
      if (!message) return;

      if (
        path &&
        !path.split(".").some((key) => rootKeys.has(key)) &&
        get(values, path) !== undefined
      ) {
        setError(path as FieldPath<T>, { type: "server", message });
        mapped = true;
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

  if (rootMessages.length || !mapped) {
    setError("root.serverError", { type: "server", message: rootMessages.join(" ") || fallback });
  }
}
