import { useLocale } from "@/lib/i18n/locale-provider";
import { DirectionProvider, useDirection } from "@/components/ui/direction";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ControlledField, type FieldProps } from "./controlled-field";

export type SelectOption = { value: string; label: string };

export function FormSelectField({
  options,
  placeholder,
  dir,
  ...props
}: FieldProps & {
  options: readonly SelectOption[];
  placeholder?: string;
  dir?: "rtl" | "ltr";
}) {
  const inheritedDirection = useDirection();
  const direction = dir ?? inheritedDirection;

  const { t } = useLocale();

  return (
    <DirectionProvider direction={direction}>
      <ControlledField<string | null> {...props}>
        {(field, state) => (
          <Select<string>
            items={options}
            modal={false}
            name={field.name}
            value={field.state.value ?? null}
            onValueChange={field.handleChange}
          >
            <SelectTrigger {...state} dir={direction} className="w-full">
              <SelectValue placeholder={placeholder ?? t("select")} />
            </SelectTrigger>
            <SelectContent dir={direction} alignItemWithTrigger={false}>
              {options.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </ControlledField>
    </DirectionProvider>
  );
}
