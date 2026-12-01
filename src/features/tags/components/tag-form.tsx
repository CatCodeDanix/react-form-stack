import { AutoFormFields, FormShell } from "@/components/form";
import { useTagForm } from "../hooks/use-tag-form";
import { tagFormSchema, type TagFormInput } from "../schemas/tag-form.schema";

export function TagForm() {
  const submission = useTagForm();

  return (
    <FormShell
      {...submission}
      title="افزودن برچسب جدید"
      approach={{
        label: "سطح ۱ · رندر خودکار",
        description: "همه فیلدها از روی طرح‌واره Zod ساخته می‌شوند.",
      }}
      submitLabel="ثبت برچسب"
    >
      <AutoFormFields<keyof TagFormInput>
        Field={submission.form.AppField}
        schema={tagFormSchema}
        config={{
          name: { label: "نام برچسب", required: true, placeholder: "مثلاً پیگیری" },
          slug: {
            label: "شناسه برچسب",
            required: true,
            placeholder: "follow-up",
            dir: "ltr",
            description: "شناسه‌ای کوتاه برای استفاده در نشانی‌ها.",
          },
          category: {
            label: "دسته‌بندی",
            options: [
              { value: "general", label: "عمومی" },
              { value: "priority", label: "اولویت" },
              { value: "location", label: "موقعیت" },
            ],
          },
          isActive: {
            label: "برچسب فعال",
            description: "برچسب فعال هنگام دسته‌بندی قابل انتخاب است.",
          },
        }}
      />
    </FormShell>
  );
}
