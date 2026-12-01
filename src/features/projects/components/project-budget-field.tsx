import { useLocale } from "@/lib/i18n/locale-provider";
import { Field as BaseField } from "@base-ui/react/field";
import { useId } from "react";
import { useController, useFormContext } from "react-hook-form";
import { Badge } from "@/components/ui/badge";
import { Field, FieldError } from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";
import {
  budgetError,
  budgetMax,
  budgetMin,
  type ProjectFormInput,
} from "../schemas/project-form.schema";

const presets = [250, 1000, 2500, 5000];

export function ProjectBudgetField() {
  const { t, formatNumber, errorText } = useLocale();
  const id = useId();
  const {
    control,
    formState: { isSubmitting },
  } = useFormContext<ProjectFormInput>();
  const { field, fieldState } = useController({ control, name: "budget" });
  const error = fieldState.error?.message;
  const localizedError =
    error === budgetError
      ? t("budgetRange", {
          min: formatNumber.format(budgetMin),
          max: formatNumber.format(budgetMax),
        })
      : error && errorText(error);
  const valueText = `${formatNumber.format(field.value)} ${t("budgetUnit")}`;

  return (
    <BaseField.Root
      invalid={fieldState.invalid}
      render={<Field className="gap-4 rounded-xl border bg-muted/40 p-4" />}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span id={id} className="text-sm font-medium">
          {t("projectBudget")}
        </span>
        <output className="text-sm font-bold text-primary">{valueText}</output>
      </div>
      <Slider
        name={field.name}
        min={budgetMin}
        max={budgetMax}
        step={1}
        disabled={isSubmitting}
        value={field.value}
        onValueChange={field.onChange}
        thumbProps={{
          inputRef: field.ref,
          onBlur: field.onBlur,
          "aria-labelledby": id,
          "aria-valuetext": valueText,
        }}
      />
      <div className="flex flex-wrap gap-2">
        {presets.map((value) => (
          <Badge
            key={value}
            render={
              <button
                type="button"
                onClick={() => field.onChange(value)}
                aria-pressed={field.value === value}
                aria-label={t("budgetPreset", { number: formatNumber.format(value) })}
              />
            }
            className="cursor-pointer px-3 py-1"
            variant={field.value === value ? "default" : "outline"}
          >
            {formatNumber.format(value)}
          </Badge>
        ))}
      </div>
      {fieldState.error && (
        <BaseField.Error match render={<FieldError />}>
          {localizedError}
        </BaseField.Error>
      )}
    </BaseField.Root>
  );
}
