import type { FieldValues } from "react-hook-form";
import { Textarea } from "@/components/ui/textarea";
import { ControlledField, type FieldProps } from "./controlled-field";

export function FormTextareaField<T extends FieldValues>({
  placeholder,
  dir,
  ...props
}: FieldProps<T> & { placeholder?: string; dir?: "rtl" | "ltr" }) {
  return (
    <ControlledField {...props}>
      {(field, state) => (
        <Textarea
          {...field}
          {...state}
          dir={dir}
          placeholder={placeholder}
          value={field.value ?? ""}
        />
      )}
    </ControlledField>
  );
}
