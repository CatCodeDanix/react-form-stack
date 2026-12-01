import { useId } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useFieldArray, useWatch } from "react-hook-form";
import {
  FormShell,
  FormSelectField,
  FormSwitchField,
  FormTextField,
  FormTextareaField,
} from "@/components/form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { roleOptions, type TeamInviteFormValues } from "../schemas/team-invite-form.schema";
import { useTeamInviteForm } from "../hooks/use-team-invite-form";

const formatNumber = new Intl.NumberFormat("fa-IR");

export function TeamInviteForm() {
  const { form, reset, ...submission } = useTeamInviteForm();
  const {
    control,
    getValues,
    formState: { isDirty, isSubmitting, errors },
  } = form;
  const { fields, append, remove } = useFieldArray({ control, name: "members" });
  const sendWelcomeEmail = useWatch({ control, name: "sendWelcomeEmail" });
  const noteId = useId();
  const busy = isSubmitting || submission.isPending;
  const membersError = errors.members?.root?.message ?? errors.members?.message;

  const footer = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Badge variant={isDirty ? "secondary" : "outline"}>
        {isDirty ? "تغییرات ذخیره‌نشده" : "بدون تغییر"}
      </Badge>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={reset} disabled={busy || !isDirty}>
          بازنشانی
        </Button>
        <Button type="submit" disabled={busy || !isDirty}>
          {busy ? "در حال ارسال…" : "ارسال دعوت‌نامه‌ها"}
        </Button>
      </div>
    </div>
  );

  return (
    <FormShell
      {...submission}
      form={form}
      title="دعوت اعضای جدید تیم"
      approach={{
        label: "سطح ۳ · رندر کاملاً سفارشی",
        description: "فیلدها، فهرست اعضا و پیام شرطی با JSX تعریف شده‌اند.",
      }}
      submitLabel="ارسال دعوت‌نامه‌ها"
      footer={footer}
    >
      <div className="grid gap-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormTextField<TeamInviteFormValues>
            name="teamName"
            required
            label="نام تیم"
            placeholder="مثلاً تیم طراحی"
          />
          <FormSelectField<TeamInviteFormValues>
            name="defaultRole"
            label="نقش پیش‌فرض"
            options={roleOptions}
          />
        </div>
        <fieldset className="min-w-0 space-y-3">
          <legend className="text-sm font-semibold">اعضای تیم</legend>
          {fields.map((field, index) => {
            const row = formatNumber.format(index + 1);
            return (
              <fieldset
                key={field.id}
                className="grid min-w-0 items-start gap-3 rounded-xl border bg-muted/40 px-4 pb-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto]"
              >
                <legend className="px-1 text-xs font-semibold text-muted-foreground">
                  عضو {row}
                </legend>
                <FormTextField<TeamInviteFormValues>
                  name={`members.${index}.email`}
                  label="ایمیل"
                  required
                  type="email"
                  dir="ltr"
                  placeholder="name@example.com"
                />
                <FormSelectField<TeamInviteFormValues>
                  name={`members.${index}.role`}
                  label="نقش"
                  options={roleOptions}
                />
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="justify-self-end sm:mt-7"
                  aria-label={`حذف عضو ${row}`}
                  disabled={fields.length === 1}
                  onClick={() => remove(index)}
                >
                  <Trash2 />
                </Button>
              </fieldset>
            );
          })}
          {membersError && <FieldError>{membersError}</FieldError>}
          <Button
            type="button"
            variant="outline"
            onClick={() => append({ email: "", role: getValues("defaultRole") })}
          >
            <Plus /> افزودن عضو
          </Button>
        </fieldset>
        <div className="grid gap-4">
          <FormSwitchField<TeamInviteFormValues>
            name="sendWelcomeEmail"
            label="ارسال ایمیل خوشامدگویی"
            expanded={sendWelcomeEmail}
            controls={noteId}
          />
          <div id={noteId} hidden={!sendWelcomeEmail}>
            {sendWelcomeEmail && (
              <FormTextareaField<TeamInviteFormValues>
                name="welcomeNote"
                label="پیام خوشامدگویی (اختیاری)"
                placeholder="پیامی برای اعضای جدید بنویسید"
              />
            )}
          </div>
        </div>
      </div>
    </FormShell>
  );
}
