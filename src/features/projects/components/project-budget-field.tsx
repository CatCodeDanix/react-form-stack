import { Field as BaseField } from "@base-ui/react/field";
import { useId } from "react";
import { useSelector } from "@tanstack/react-form";
import { useFieldContext } from "@/components/form/form-context";
import { validationMessage } from "@/lib/form/validation-message";
import { Badge } from "@/components/ui/badge";
import { Field, FieldError } from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";
import { budgetMax, budgetMin } from "../schemas/project-form.schema";

const presets = [250, 1000, 2500, 5000];
const format = new Intl.NumberFormat("fa-IR");

export function ProjectBudgetField() {
  const id = useId();
  const field = useFieldContext<number>();
  const value = useSelector(field.store, (state) => state.value);
  const meta = useSelector(field.store, (state) => state.meta);
  const isSubmitting = useSelector(field.form.store, (state) => state.isSubmitting);
  const error = meta.errors.map(validationMessage).find(Boolean);
  const valueText = `${format.format(value)} میلیون تومان`;

  return (
    <BaseField.Root
      invalid={Boolean(error)}
      render={<Field className="gap-4 rounded-xl border bg-muted/40 p-4" />}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span id={id} className="text-sm font-medium">
          بودجه پروژه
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
                aria-label={`بودجه ${format.format(preset)} میلیون تومان`}
              />
            }
            className="cursor-pointer px-3 py-1"
            variant={value === preset ? "default" : "outline"}
          >
            {format.format(preset)}
          </Badge>
        ))}
      </div>
      {error && (
        <BaseField.Error match render={<FieldError />}>
          {error}
        </BaseField.Error>
      )}
    </BaseField.Root>
  );
}
