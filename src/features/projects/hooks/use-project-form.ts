import { useLocale } from "@/lib/i18n/locale-provider";
import { useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useAppForm } from "@/components/form/use-app-form";
import {
  createProjectMutation,
  updateProjectMutation,
} from "@/api/generated/@tanstack/react-query.gen";
import type { ProjectDetail } from "@/api/generated/types.gen";
import { toServerError } from "@/lib/form/to-server-error";
import {
  projectFormSchema,
  toProjectFormDefaults,
  toProjectPayload,
} from "../schemas/project-form.schema";

export function useProjectForm(initialData?: ProjectDetail) {
  const { t } = useLocale();
  const create = useMutation(createProjectMutation());
  const update = useMutation(updateProjectMutation());
  const mutation = initialData ? update : create;
  const savedProject = useRef<ProjectDetail | undefined>(undefined);
  const [defaults, setDefaults] = useState(() => toProjectFormDefaults(initialData));

  const form = useAppForm({
    defaultValues: defaults,
    validators: {
      onChange: projectFormSchema,
      onSubmitAsync: async ({ value }) => {
        const body = toProjectPayload(projectFormSchema.parse(value));
        try {
          savedProject.current = initialData
            ? await update.mutateAsync({ path: { id: initialData.id }, body })
            : await create.mutateAsync({ body });
        } catch (error) {
          return toServerError(error, value);
        }
      },
    },
    onSubmit: ({ formApi }) => {
      const nextDefaults = toProjectFormDefaults(initialData ? savedProject.current : undefined);
      setDefaults(nextDefaults);
      formApi.reset(nextDefaults);
    },
  });

  return {
    form,
    isPending: mutation.isPending,
    success:
      mutation.isSuccess && (!initialData || mutation.data.id === initialData.id)
        ? t("projectSuccess")
        : undefined,
  };
}
