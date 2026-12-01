import { Input } from "@/components/ui/input";
import { numberFromInput } from "@/lib/form/zod-helpers";
import { ControlledField, type FieldProps } from "./controlled-field";

export function FormTextField({
  type = "text",
  placeholder,
  dir,
  required,
  ...props
}: FieldProps & {
  type?: "text" | "number" | "email" | "url";
  placeholder?: string;
  required?: boolean;
  dir?: "rtl" | "ltr";
}) {
  return (
    <ControlledField<string | number | undefined> {...props}>
      {(field, state) => (
        <Input
          name={field.name}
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
          value={field.state.value ?? ""}
          onChange={(event) =>
            field.handleChange(
              type === "number" ? numberFromInput(event.target.value) : event.target.value,
            )
          }
        />
      )}
    </ControlledField>
  );
}
