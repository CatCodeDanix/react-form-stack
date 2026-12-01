import { Textarea } from "@/components/ui/textarea";
import { ControlledField, type FieldProps } from "./controlled-field";

export function FormTextareaField({
  placeholder,
  dir,
  ...props
}: FieldProps & { placeholder?: string; dir?: "rtl" | "ltr" }) {
  return (
    <ControlledField<string | undefined> {...props}>
      {(field, state) => (
        <Textarea
          name={field.name}
          {...state}
          dir={dir}
          placeholder={placeholder}
          value={field.state.value ?? ""}
          onChange={(event) => field.handleChange(event.target.value)}
        />
      )}
    </ControlledField>
  );
}
