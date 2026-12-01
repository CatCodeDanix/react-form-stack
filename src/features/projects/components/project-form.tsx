import { useLocale } from "@/lib/i18n/locale-provider";
import type { ProjectDetail } from "@/api/generated/types.gen";
import { AutoFormFields, FormShell } from "@/components/form";
import { useProjectForm } from "../hooks/use-project-form";
import { projectFormSchema, type ProjectFormInput } from "../schemas/project-form.schema";
import { ProjectBudgetField } from "./project-budget-field";

export function ProjectForm({ initialData }: { initialData?: ProjectDetail }) {
  return <ProjectFormContent key={initialData?.id} initialData={initialData} />;
}

function ProjectFormContent({ initialData }: { initialData?: ProjectDetail }) {
  const { t } = useLocale();
  const submission = useProjectForm(initialData);

  return (
    <FormShell
      {...submission}
      title={initialData ? t("editProject") : t("createProject")}
      approach={{
        label: t("projectApproach"),
        description: t("projectApproachDescription"),
      }}
      submitLabel={initialData ? t("saveChanges") : t("projectSubmit")}
    >
      <AutoFormFields<keyof ProjectFormInput>
        Field={submission.form.AppField}
        schema={projectFormSchema}
        columns={2}
        order={["title", "status", "budget", "website", "description"]}
        config={{
          title: {
            label: t("projectName"),
            required: true,
            placeholder: t("projectNamePlaceholder"),
          },
          status: {
            label: t("projectStatus"),
            options: [
              { value: "draft", label: t("statusDraft") },
              { value: "active", label: t("statusActive") },
              { value: "archived", label: t("statusArchived") },
            ],
          },
          budget: {
            render: () => (
              <submission.form.AppField name="budget">
                {() => <ProjectBudgetField />}
              </submission.form.AppField>
            ),
            colSpan: 2,
          },
          website: {
            label: t("projectWebsite"),
            type: "url",
            placeholder: "https://example.com",
            dir: "ltr",
            colSpan: 2,
          },
          description: {
            label: t("projectDescription"),
            type: "textarea",
            placeholder: t("projectDescriptionPlaceholder"),
            colSpan: 2,
          },
        }}
      />
    </FormShell>
  );
}
