import { useLocale } from "@/lib/i18n/locale-provider";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import {
  createProjectMutation,
  updateProjectMutation,
} from "@/api/generated/@tanstack/react-query.gen";
import type { ProjectDetail } from "@/api/generated/types.gen";
import { applyServerErrors } from "@/lib/form/apply-server-errors";
import {
  projectFormSchema,
  toProjectFormDefaults,
  toProjectPayload,
  type ProjectFormValues,
} from "../schemas/project-form.schema";

export function useProjectForm(initialData?: ProjectDetail) {
  const { t } = useLocale();
  const form = useForm({
    resolver: zodResolver(projectFormSchema),
    defaultValues: toProjectFormDefaults(initialData),
    mode: "onTouched",
  });
  const { reset } = form;
  const create = useMutation(createProjectMutation());
  const update = useMutation(updateProjectMutation());
  const mutation = initialData ? update : create;

  async function onSubmit(values: ProjectFormValues) {
    const body = toProjectPayload(values);
    try {
      const saved = initialData
        ? await update.mutateAsync({ path: { id: initialData.id }, body })
        : await create.mutateAsync({ body });
      reset(toProjectFormDefaults(initialData ? saved : undefined));
    } catch (error) {
      applyServerErrors(error, form);
    }
  }

  return {
    form,
    onSubmit,
    isPending: mutation.isPending,
    success:
      mutation.isSuccess && (!initialData || mutation.data.id === initialData.id)
        ? t("projectSuccess")
        : undefined,
  };
}
