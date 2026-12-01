import type { FieldValues } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { numberFromInput } from "@/lib/form/zod-helpers";
import { ControlledField, type FieldProps } from "./controlled-field";

export function FormTextField<T extends FieldValues>({
  type = "text",
  placeholder,
  dir,
  required,
  ...props
}: FieldProps<T> & {
  type?: "text" | "number" | "email" | "url";
  placeholder?: string;
  required?: boolean;
  dir?: "rtl" | "ltr";
}) {
  return (
    <ControlledField {...props}>
      {(field, state) => (
        <Input
          {...field}
          {...state}
          type={type}
          required={required}
          dir={dir}
          placeholder={placeholder}
          autoComplete={type === "email" || type === "url" ? type : undefined}
          autoCapitalize={dir === "ltr" ? "none" : undefined}
          autoCorrect={dir === "ltr" ? "off" : undefined}
          spellCheck={dir === "ltr" ? false : undefined}
          className={dir === "ltr" ? "text-left" : undefined}
          value={field.value ?? ""}
          onChange={(event) =>
            field.onChange(
              type === "number" ? numberFromInput(event.target.value) : event.target.value,
            )
          }
        />
      )}
    </ControlledField>
  );
}
