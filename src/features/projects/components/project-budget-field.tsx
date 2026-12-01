import { useLocale } from "@/lib/i18n/locale-provider";
import { Field as BaseField } from "@base-ui/react/field";
import { useId } from "react";
import { useSelector } from "@tanstack/react-form";
import { useFieldContext } from "@/components/form/form-context";
import { validationMessage } from "@/lib/form/validation-message";
import { Badge } from "@/components/ui/badge";
import { Field, FieldError } from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";
import { budgetError, budgetMax, budgetMin } from "../schemas/project-form.schema";

const presets = [250, 1000, 2500, 5000];

export function ProjectBudgetField() {
  const { t, formatNumber, errorText } = useLocale();
  const id = useId();
  const field = useFieldContext<number>();
  const value = useSelector(field.store, (state) => state.value);
  const meta = useSelector(field.store, (state) => state.meta);
  const isSubmitting = useSelector(field.form.store, (state) => state.isSubmitting);
  const error = meta.errors.map(validationMessage).find(Boolean);
  const localizedError =
    error === budgetError
      ? t("budgetRange", {
          min: formatNumber.format(budgetMin),
          max: formatNumber.format(budgetMax),
        })
      : error && errorText(error);
  const valueText = `${formatNumber.format(value)} ${t("budgetUnit")}`;

  return (
    <BaseField.Root
      invalid={Boolean(error)}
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
        value={value}
        onValueChange={field.handleChange}
        thumbProps={{
          onBlur: field.handleBlur,
          "aria-labelledby": id,
          "aria-valuetext": valueText,
        }}
      />
      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => (
          <Badge
            key={preset}
            render={
              <button
                type="button"
                onClick={() => field.handleChange(preset)}
                aria-pressed={value === preset}
                aria-label={t("budgetPreset", { number: formatNumber.format(preset) })}
              />
            }
            className="cursor-pointer px-3 py-1"
            variant={value === preset ? "default" : "outline"}
          >
            {formatNumber.format(preset)}
          </Badge>
        ))}
      </div>
      {error && (
        <BaseField.Error match render={<FieldError />}>
          {localizedError}
        </BaseField.Error>
      )}
    </BaseField.Root>
  );
}
