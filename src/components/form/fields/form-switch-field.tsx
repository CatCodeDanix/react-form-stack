import { Switch } from "@/components/ui/switch";
import { ControlledField, type FieldProps } from "./controlled-field";

export function FormSwitchField({
  dir,
  expanded,
  controls,
  ...props
}: FieldProps & { dir?: "rtl" | "ltr"; expanded?: boolean; controls?: string }) {
  return (
    <ControlledField<boolean> {...props} inline>
      {(field, state) => (
        <Switch
          {...state}
          nativeButton
          render={<button type="button" />}
          dir={dir}
          name={field.name}
          checked={Boolean(field.state.value)}
          onCheckedChange={field.handleChange}
          aria-expanded={expanded}
          aria-controls={controls}
        />
      )}
    </ControlledField>
  );
}
