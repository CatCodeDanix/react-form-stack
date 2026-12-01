import { z } from "zod";
import type { ProjectDetail, ProjectUpsertRequest } from "@/api/generated/types.gen";
import { zProjectUpsertRequest } from "@/api/generated/zod.gen";
import { emptyToUndefined, requiredText, withPersianError } from "@/lib/form/zod-helpers";

const fields = zProjectUpsertRequest.shape;
export const budgetMin = fields.budget.minValue!;
export const budgetMax = fields.budget.maxValue!;
const numberFormat = new Intl.NumberFormat("fa-IR");
const budgetError = `بودجه باید بین ${numberFormat.format(budgetMin)} و ${numberFormat.format(budgetMax)} میلیون تومان باشد.`;

export const projectFormSchema = zProjectUpsertRequest.extend({
  title: requiredText(fields.title, "نام پروژه را وارد کنید."),
  status: withPersianError(fields.status, "وضعیت پروژه را انتخاب کنید."),
  budget: z
    .number({ error: budgetError })
    .min(budgetMin, budgetError)
    .max(budgetMax, budgetError)
    .pipe(fields.budget),
  website: z
    .string()
    .transform(emptyToUndefined)
    .pipe(
      withPersianError(
        fields.website.unwrap(),
        "نشانی وب را کامل وارد کنید، مانند https://example.com.",
      ).optional(),
    ),
});

export type ProjectFormInput = z.input<typeof projectFormSchema>;
export type ProjectFormValues = z.output<typeof projectFormSchema>;

export function toProjectFormDefaults(initialData?: ProjectDetail): ProjectFormInput {
  return {
    title: initialData?.title ?? "",
    status: initialData?.status ?? "draft",
    budget: initialData?.budget ?? 250,
    website: initialData?.website ?? "",
    description: initialData?.description ?? "",
  };
}

export function toProjectPayload(values: ProjectFormValues): ProjectUpsertRequest {
  return {
    ...values,
    website: emptyToUndefined(values.website),
    description: emptyToUndefined(values.description),
  };
}
