import { useLocale } from "@/lib/i18n/locale-provider";
import { useId, type ReactNode } from "react";
import { useSelector } from "@tanstack/react-form";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { validationMessage } from "@/lib/form/validation-message";
import { useFieldContext } from "../form-context";

export type FieldProps = {
  label: string;
  description?: string;
};

type ControlProps = {
  id: string;
  "aria-invalid": boolean;
  "aria-describedby"?: string;
  onBlur: () => void;
};

export function ControlledField<T>({
  label,
  description,
  inline,
  children,
}: FieldProps & {
  inline?: boolean;
  children: (field: ReturnType<typeof useFieldContext<T>>, props: ControlProps) => ReactNode;
}) {
  const { errorText } = useLocale();
  const id = useId();
  const field = useFieldContext<T>();
  const meta = useSelector(field.store, (state) => state.meta);
  const submissionAttempts = useSelector(field.form.store, (state) => state.submissionAttempts);
  const error =
    validationMessage(meta.errorMap.onSubmit) ??
    (meta.isBlurred || submissionAttempts > 0
      ? meta.errors.map(validationMessage).find(Boolean)
      : undefined);
  const invalid = Boolean(error);
  const descriptionId = description ? `${id}-description` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const props = {
    id,
    "aria-invalid": invalid,
    "aria-describedby": [descriptionId, errorId].filter(Boolean).join(" ") || undefined,
    onBlur: () => {
      field.handleBlur();
      if (!submissionAttempts) void field.form.validate("change");
    },
  };
  const labelElement = <FieldLabel htmlFor={id}>{label}</FieldLabel>;
  const descriptionElement = description && (
    <FieldDescription id={descriptionId}>{description}</FieldDescription>
  );

  return (
    <Field data-invalid={invalid} className="gap-2">
      {inline ? (
        <div className="flex items-center justify-between gap-4 rounded-lg border bg-muted/40 px-4 py-3">
          <div className="grid gap-1">
            {labelElement}
            {descriptionElement}
          </div>
          {children(field, props)}
        </div>
      ) : (
        <>
          {labelElement}
          {children(field, props)}
          {descriptionElement}
        </>
      )}
      {error && <FieldError id={errorId}>{errorText(error)}</FieldError>}
    </Field>
  );
}
