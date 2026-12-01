import type { ComponentType, ReactNode } from "react";
import { z } from "zod";
import { cn } from "@/lib/utils";
import type { SelectOption } from "./fields/form-select-field";
import type { FormFieldComponents } from "./use-app-form";

type FieldType = "switch" | "select" | "textarea" | "text" | "number" | "email" | "url";

export type FieldUIConfig = {
  label?: string;
  placeholder?: string;
  description?: string;
  type?: FieldType;
  dir?: "rtl" | "ltr";
  options?: readonly SelectOption[];
  colSpan?: 1 | 2;
  hidden?: boolean;
  required?: boolean;
  render?: () => ReactNode;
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

export function AutoFormFields<Name extends string>({
  schema,
  Field,
  columns = 1,
  order,
  config,
}: {
  schema: z.ZodObject;
  columns?: 1 | 2;
  Field: ComponentType<{ name: Name; children: (field: FormFieldComponents) => ReactNode }>;
  order?: Name[];
  config?: Partial<Record<Name, FieldUIConfig>>;
}) {
  const schemaFields = Object.keys(schema.shape) as Name[];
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

        const control = render ? (
          render()
        ) : (
          <Field name={name}>
            {(field) => {
              if (type === "switch") return <field.Switch {...props} />;
              if (type === "select") return <field.Select {...props} options={options} />;
              if (type === "textarea") return <field.Textarea {...props} />;
              return <field.Text {...props} type={type} required={ui?.required} />;
            }}
          </Field>
        );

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
