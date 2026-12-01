import { z } from "zod";

export function emptyToUndefined(value?: string) {
  return value?.trim() || undefined;
}

export function numberFromInput(value: string) {
  return value === "" ? "" : Number(value);
}

export function withPersianError<T extends z.ZodType>(schema: T, message: string): T {
  return schema.clone({ ...schema.def, error: () => message });
}

export function requiredText(schema: z.ZodString, message: string) {
  return z
    .string({ error: message })
    .trim()
    .min(schema.minLength ?? 1, message)
    .pipe(schema);
}
