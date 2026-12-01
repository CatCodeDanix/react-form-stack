import type { ProjectDetail } from "@/api/generated/types.gen";
import { AutoFormFields, FormShell } from "@/components/form";
import { useProjectForm } from "../hooks/use-project-form";
import { projectFormSchema, type ProjectFormInput } from "../schemas/project-form.schema";
import { ProjectBudgetField } from "./project-budget-field";

export function ProjectForm({ initialData }: { initialData?: ProjectDetail }) {
  return <ProjectFormContent key={initialData?.id} initialData={initialData} />;
}

function ProjectFormContent({ initialData }: { initialData?: ProjectDetail }) {
  const submission = useProjectForm(initialData);

  return (
    <FormShell
      {...submission}
      title={initialData ? "ویرایش پروژه" : "ایجاد پروژه"}
      approach={{
        label: "سطح ۲ · رندر ترکیبی",
        description: "فیلدها خودکار ساخته می‌شوند و کنترل بودجه سفارشی است.",
      }}
      submitLabel={initialData ? "ذخیره تغییرات" : "ثبت پروژه"}
    >
      <AutoFormFields<keyof ProjectFormInput>
        Field={submission.form.AppField}
        schema={projectFormSchema}
        columns={2}
        order={["title", "status", "budget", "website", "description"]}
        config={{
          title: { label: "نام پروژه", required: true, placeholder: "مثلاً بازطراحی وب‌سایت" },
          status: {
            label: "وضعیت",
            options: [
              { value: "draft", label: "پیش‌نویس" },
              { value: "active", label: "فعال" },
              { value: "archived", label: "بایگانی‌شده" },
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
            label: "وب‌سایت (اختیاری)",
            type: "url",
            placeholder: "https://example.com",
            dir: "ltr",
            colSpan: 2,
          },
          description: {
            label: "توضیحات (اختیاری)",
            type: "textarea",
            placeholder: "خلاصه‌ای از هدف پروژه",
            colSpan: 2,
          },
        }}
      />
    </FormShell>
  );
}
