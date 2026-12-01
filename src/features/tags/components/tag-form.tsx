import { useLocale } from "@/lib/i18n/locale-provider";
import { AutoFormFields, FormShell } from "@/components/form";
import { useTagForm } from "../hooks/use-tag-form";
import { tagFormSchema, type TagFormInput } from "../schemas/tag-form.schema";

export function TagForm() {
  const { t } = useLocale();
  const submission = useTagForm();

  return (
    <FormShell
      {...submission}
      title={t("tagTitle")}
      approach={{
        label: t("tagApproach"),
        description: t("tagApproachDescription"),
      }}
      submitLabel={t("tagSubmit")}
    >
      <AutoFormFields<keyof TagFormInput>
        Field={submission.form.AppField}
        schema={tagFormSchema}
        config={{
          name: { label: t("tagName"), required: true, placeholder: t("tagNamePlaceholder") },
          slug: {
            label: t("tagSlug"),
            required: true,
            placeholder: "follow-up",
            dir: "ltr",
            description: t("tagSlugDescription"),
          },
          category: {
            label: t("tagCategory"),
            options: [
              { value: "general", label: t("categoryGeneral") },
              { value: "priority", label: t("categoryPriority") },
              { value: "location", label: t("categoryLocation") },
            ],
          },
          isActive: {
            label: t("tagActive"),
            description: t("tagActiveDescription"),
          },
        }}
      />
    </FormShell>
  );
}
