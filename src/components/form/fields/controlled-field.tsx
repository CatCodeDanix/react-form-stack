import { useLocale } from "@/lib/i18n/locale-provider";
import { useId, type ReactNode } from "react";
import {
  Controller,
  useFormContext,
  type ControllerRenderProps,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";

export type FieldProps<T extends FieldValues> = {
  name: Path<T>;
  label: string;
  description?: string;
};

type ControlProps = {
  id: string;
  "aria-invalid": boolean;
  "aria-describedby"?: string;
};

export function ControlledField<T extends FieldValues>({
  name,
  label,
  description,
  inline,
  children,
}: FieldProps<T> & {
  inline?: boolean;
  children: (field: ControllerRenderProps<T, Path<T>>, props: ControlProps) => ReactNode;
}) {
  const { errorText } = useLocale();
  const id = useId();
  const { control } = useFormContext<T>();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { invalid, error } }) => {
        const descriptionId = description ? `${id}-description` : undefined;
        const errorId = error ? `${id}-error` : undefined;
        const props = {
          id,
          "aria-invalid": invalid,
          "aria-describedby": [descriptionId, errorId].filter(Boolean).join(" ") || undefined,
        };

        const labelAndDetails = (
          <>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            {description && <FieldDescription id={descriptionId}>{description}</FieldDescription>}
          </>
        );

        return (
          <Field data-invalid={invalid} className="gap-2">
            {inline ? (
              <div className="flex items-center justify-between gap-4 rounded-lg border bg-muted/40 px-4 py-3">
                <div className="grid gap-1">{labelAndDetails}</div>
                {children(field, props)}
              </div>
            ) : (
              <>
                <FieldLabel htmlFor={id}>{label}</FieldLabel>
                {children(field, props)}
                {description && (
                  <FieldDescription id={descriptionId}>{description}</FieldDescription>
                )}
              </>
            )}
            {error && (
              <FieldError id={errorId}>{error.message && errorText(error.message)}</FieldError>
            )}
          </Field>
        );
      }}
    />
  );
}
