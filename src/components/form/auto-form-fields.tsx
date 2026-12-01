import type { ReactNode } from "react";
import { useFormContext, type FieldValues, type Path, type UseFormReturn } from "react-hook-form";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { FormSelectField, type SelectOption } from "./fields/form-select-field";
import { FormSwitchField } from "./fields/form-switch-field";
import { FormTextField } from "./fields/form-text-field";
import { FormTextareaField } from "./fields/form-textarea-field";

type FieldType = "switch" | "select" | "textarea" | "text" | "number" | "email" | "url";

export type FieldUIConfig<T extends FieldValues, Output extends FieldValues = T> = {
  label?: string;
  placeholder?: string;
  description?: string;
  type?: FieldType;
  dir?: "rtl" | "ltr";
  options?: readonly SelectOption[];
  colSpan?: 1 | 2;
  hidden?: boolean;
  required?: boolean;
  render?: (form: UseFormReturn<T, unknown, Output>) => ReactNode;
};

function unwrap(schema: z.core.$ZodType): z.ZodType {
  if (!(schema instanceof z.ZodType)) throw new TypeError("Expected a Zod v4 schema.");
  if (
    schema instanceof z.ZodOptional ||
    schema instanceof z.ZodNullable ||
    schema instanceof z.ZodDefault
  ) {
    return unwrap(schema.unwrap());
  }
  if (schema instanceof z.ZodPipe) {
    const input = unwrap(schema.in);
    return input.def.type === "transform" ? unwrap(schema.out) : input;
  }
  return schema;
}

export function AutoFormFields<T extends FieldValues, Output extends FieldValues = T>({
  schema,
  columns = 1,
  order,
  config,
}: {
  schema: z.ZodObject;
  columns?: 1 | 2;
  order?: Path<T>[];
  config?: Partial<Record<Path<T>, FieldUIConfig<T, Output>>>;
}) {
  const form = useFormContext<T, unknown, Output>();
  const schemaFields = Object.keys(schema.shape) as Path<T>[];
  const names = [...new Set([...(order ?? []), ...schemaFields])];

  return (
    <div className={cn("grid gap-5", columns === 2 && "sm:grid-cols-2")}>
      {names.map((name) => {
        const base = schema.shape[name];
        const ui = config?.[name];
        if (!base || ui?.hidden) return null;

        const field = unwrap(base);
        const type =
          ui?.type ??
          (field.def.type === "boolean"
            ? "switch"
            : field.def.type === "number"
              ? "number"
              : field.def.type === "enum"
                ? "select"
                : "text");
        const props = {
          name,
          label: ui?.label ?? name,
          placeholder: ui?.placeholder,
          description: ui?.description,
          dir: ui?.dir,
        };
        const options =
          ui?.options ??
          (field instanceof z.ZodEnum
            ? field.options.map((value) => ({ value: String(value), label: String(value) }))
            : []);
        const render = ui?.render;

        let control: ReactNode;
        if (render) control = render(form);
        else if (type === "switch") control = <FormSwitchField<T> {...props} />;
        else if (type === "select") control = <FormSelectField<T> {...props} options={options} />;
        else if (type === "textarea") control = <FormTextareaField<T> {...props} />;
        else control = <FormTextField<T> {...props} type={type} required={ui?.required} />;

        return (
          <div
            key={name}
            className={cn("min-w-0", columns === 2 && ui?.colSpan === 2 && "sm:col-span-2")}
          >
            {control}
          </div>
        );
      })}
    </div>
  );
}
