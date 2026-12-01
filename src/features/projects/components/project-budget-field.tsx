import { Field as BaseField } from "@base-ui/react/field";
import { useId } from "react";
import { useController, useFormContext } from "react-hook-form";
import { Badge } from "@/components/ui/badge";
import { Field, FieldError } from "@/components/ui/field";
import { Slider } from "@/components/ui/slider";
import { budgetMax, budgetMin, type ProjectFormInput } from "../schemas/project-form.schema";

const presets = [250, 1000, 2500, 5000];
const format = new Intl.NumberFormat("fa-IR");

export function ProjectBudgetField() {
  const id = useId();
  const {
    control,
    formState: { isSubmitting },
  } = useFormContext<ProjectFormInput>();
  const { field, fieldState } = useController({ control, name: "budget" });
  const valueText = `${format.format(field.value)} میلیون تومان`;

  return (
    <BaseField.Root
      invalid={fieldState.invalid}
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
                aria-label={`بودجه ${format.format(value)} میلیون تومان`}
              />
            }
            className="cursor-pointer px-3 py-1"
            variant={field.value === value ? "default" : "outline"}
          >
            {format.format(value)}
          </Badge>
        ))}
      </div>
      {fieldState.error && (
        <BaseField.Error match render={<FieldError />}>
          {fieldState.error.message}
        </BaseField.Error>
      )}
    </BaseField.Root>
  );
}
