import type { FieldValues } from "react-hook-form";
import { Switch } from "@/components/ui/switch";
import { ControlledField, type FieldProps } from "./controlled-field";

export function FormSwitchField<T extends FieldValues>({
  dir,
  expanded,
  controls,
  ...props
}: FieldProps<T> & { dir?: "rtl" | "ltr"; expanded?: boolean; controls?: string }) {
  return (
    <ControlledField {...props} inline>
      {(field, state) => (
        <Switch
          {...state}
          nativeButton
          render={<button type="button" />}
          dir={dir}
          name={field.name}
          ref={field.ref}
          checked={Boolean(field.value)}
          onCheckedChange={field.onChange}
          onBlur={field.onBlur}
          aria-expanded={expanded}
          aria-controls={controls}
        />
      )}
    </ControlledField>
  );
}
