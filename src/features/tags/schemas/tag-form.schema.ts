import { persianMessage } from "@/lib/i18n/messages";
import type { z } from "zod";
import type { CreateTagRequest } from "@/api/generated/types.gen";
import { zCreateTagRequest } from "@/api/generated/zod.gen";
import { requiredText, withPersianError } from "@/lib/form/zod-helpers";

const fields = zCreateTagRequest.shape;

export const tagFormSchema = zCreateTagRequest.extend({
  name: requiredText(fields.name, persianMessage("tagNameRequired")),
  slug: requiredText(fields.slug, persianMessage("tagSlugRequired")),
  category: withPersianError(fields.category, persianMessage("tagCategoryRequired")),
  isActive: withPersianError(fields.isActive, persianMessage("tagStateRequired")),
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
