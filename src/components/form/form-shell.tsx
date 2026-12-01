import { useLocale } from "@/lib/i18n/locale-provider";
import { useId, useRef, type ReactNode } from "react";
import { useSelector, type AnyFormApi } from "@tanstack/react-form";
import { CircleAlert, CircleCheck } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function FormShell({
  form,
  isPending,
  title,
  approach,
  submitLabel,
  success,
  footer,
  children,
}: {
  form: Pick<AnyFormApi, "store" | "state" | "handleSubmit">;
  isPending: boolean;
  title: string;
  approach?: { label: string; description: string };
  submitLabel: string;
  success?: string;
  footer?: ReactNode;
  children: ReactNode;
}) {
  const { t, errorText } = useLocale();
  const headingId = useId();
  const approachId = approach ? `${headingId}-approach` : undefined;
  const locked = useRef(false);
  const isDirty = useSelector(form.store, (state) => !state.isDefaultValue);
  const isSubmitting = useSelector(form.store, (state) => state.isSubmitting);
  const serverError = useSelector(form.store, (state): unknown => state.errorMap.onSubmit);
  const serverMessage = typeof serverError === "string" ? serverError : undefined;
  const busy = isPending || isSubmitting;

  return (
    <form
      noValidate
      method="post"
      aria-labelledby={headingId}
      aria-describedby={approachId}
      aria-busy={busy}
      className="grid gap-6 rounded-2xl border bg-card p-5 shadow-sm sm:p-8"
      onSubmit={async (event) => {
        event.preventDefault();
        if (locked.current || busy || !isDirty) return;
        const element = event.currentTarget;
        locked.current = true;
        try {
          await form.handleSubmit();
          if (!form.state.isFieldsValid) {
            requestAnimationFrame(() => {
              element
                .querySelector<HTMLElement>(
                  'input[aria-invalid="true"], button[aria-invalid="true"], textarea[aria-invalid="true"]',
                )
                ?.focus();
            });
          }
        } finally {
          locked.current = false;
        }
      }}
    >
      <div className="grid gap-3">
        <h2 id={headingId} className="text-xl font-bold tracking-tight">
          {title}
        </h2>
        {approach && (
          <div id={approachId} className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <Badge variant="secondary" className="px-2.5 py-1 text-primary">
              {approach.label}
            </Badge>
            <p className="text-sm text-muted-foreground">{approach.description}</p>
          </div>
        )}
      </div>
      {serverMessage && (
        <Alert variant="destructive">
          <CircleAlert />
          <AlertDescription>{errorText(serverMessage)}</AlertDescription>
        </Alert>
      )}
      {success && !isDirty && (
        <Alert role="status" className="border-teal-200 bg-teal-50 text-teal-950">
          <CircleCheck />
          <AlertDescription className="text-inherit">{success}</AlertDescription>
        </Alert>
      )}
      <fieldset disabled={isPending} className="min-w-0">
        {children}
      </fieldset>
      <Separator />
      {footer ?? (
        <div className="flex justify-end">
          <Button type="submit" disabled={busy || !isDirty}>
            {busy ? t("submitting") : submitLabel}
          </Button>
        </div>
      )}
    </form>
  );
}
