import { useLocale } from "@/lib/i18n/locale-provider";
import { useMutation } from "@tanstack/react-query";
import { useAppForm } from "@/components/form/use-app-form";
import { createTagMutation } from "@/api/generated/@tanstack/react-query.gen";
import { toServerError } from "@/lib/form/to-server-error";
import { tagFormSchema, toTagFormDefaults, toTagPayload } from "../schemas/tag-form.schema";

export function useTagForm() {
  const { t } = useLocale();
  const mutation = useMutation(createTagMutation());

  const form = useAppForm({
    defaultValues: toTagFormDefaults(),
    validators: {
      onChange: tagFormSchema,
      onSubmitAsync: async ({ value }) => {
        const body = toTagPayload(tagFormSchema.parse(value));
        try {
          await mutation.mutateAsync({ body });
        } catch (error) {
          return toServerError(error, value);
        }
      },
    },
    onSubmit: ({ formApi }) => formApi.reset(),
  });

  return {
    form,
    isPending: mutation.isPending,
    success: mutation.isSuccess ? t("tagSuccess") : undefined,
  };
}
