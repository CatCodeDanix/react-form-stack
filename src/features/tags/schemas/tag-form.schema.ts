import type { z } from "zod";
import type { CreateTagRequest } from "@/api/generated/types.gen";
import { zCreateTagRequest } from "@/api/generated/zod.gen";
import { requiredText, withPersianError } from "@/lib/form/zod-helpers";

const fields = zCreateTagRequest.shape;

export const tagFormSchema = zCreateTagRequest.extend({
  name: requiredText(fields.name, "نام برچسب را وارد کنید."),
  slug: requiredText(fields.slug, "شناسه برچسب را وارد کنید."),
  category: withPersianError(fields.category, "یک دسته‌بندی انتخاب کنید."),
  isActive: withPersianError(fields.isActive, "وضعیت برچسب را مشخص کنید."),
});

export type TagFormInput = z.input<typeof tagFormSchema>;
export type TagFormValues = z.output<typeof tagFormSchema>;

export function toTagFormDefaults(): TagFormInput {
  return { name: "", slug: "", category: "general", isActive: fields.isActive.parse(undefined) };
}

export function toTagPayload(values: TagFormValues): CreateTagRequest {
  return {
    name: values.name,
    slug: values.slug,
    category: values.category,
    isActive: values.isActive,
  };
}
