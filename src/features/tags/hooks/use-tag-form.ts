import { useLocale } from "@/lib/i18n/locale-provider";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { createTagMutation } from "@/api/generated/@tanstack/react-query.gen";
import { applyServerErrors } from "@/lib/form/apply-server-errors";
import {
  tagFormSchema,
  toTagFormDefaults,
  toTagPayload,
  type TagFormValues,
} from "../schemas/tag-form.schema";

export function useTagForm() {
  const { t } = useLocale();
  const form = useForm({
    resolver: zodResolver(tagFormSchema),
    defaultValues: toTagFormDefaults(),
    mode: "onTouched",
  });
  const mutation = useMutation(createTagMutation());

  async function onSubmit(values: TagFormValues) {
    try {
      await mutation.mutateAsync({ body: toTagPayload(values) });
      form.reset(toTagFormDefaults());
    } catch (error) {
      applyServerErrors(error, form);
    }
  }

  return {
    form,
    onSubmit,
    isPending: mutation.isPending,
    success: mutation.isSuccess ? t("tagSuccess") : undefined,
  };
}
