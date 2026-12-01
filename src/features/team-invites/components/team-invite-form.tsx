import { useId } from "react";
import { useSelector } from "@tanstack/react-form";
import { Plus, Trash2 } from "lucide-react";
import { FormShell } from "@/components/form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { validationMessage } from "@/lib/form/validation-message";
import { roleOptions } from "../schemas/team-invite-form.schema";
import { useTeamInviteForm } from "../hooks/use-team-invite-form";

const formatNumber = new Intl.NumberFormat("fa-IR");

export function TeamInviteForm() {
  const { form, reset, ...submission } = useTeamInviteForm();
  const isDirty = useSelector(form.store, (state) => !state.isDefaultValue);
  const isSubmitting = useSelector(form.store, (state) => state.isSubmitting);
  const sendWelcomeEmail = useSelector(form.store, (state) => state.values.sendWelcomeEmail);
  const noteId = useId();
  const busy = isSubmitting || submission.isPending;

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
          <form.AppField name="teamName">
            {(field) => <field.Text required label="نام تیم" placeholder="مثلاً تیم طراحی" />}
          </form.AppField>
          <form.AppField name="defaultRole">
            {(field) => <field.Select label="نقش پیش‌فرض" options={roleOptions} />}
          </form.AppField>
        </div>
        <form.Field name="members" mode="array">
          {(members) => {
            const membersError = members.state.meta.errors.map(validationMessage).find(Boolean);

            return (
              <fieldset className="min-w-0 space-y-3">
                <legend className="text-sm font-semibold">اعضای تیم</legend>
                {members.state.value.map((_, index) => {
                  const row = formatNumber.format(index + 1);
                  return (
                    <fieldset
                      key={index}
                      className="grid min-w-0 items-start gap-3 rounded-xl border bg-muted/40 px-4 pb-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto]"
                    >
                      <legend className="px-1 text-xs font-semibold text-muted-foreground">
                        عضو {row}
                      </legend>
                      <form.AppField name={`members[${index}].email`}>
                        {(field) => (
                          <field.Text
                            label="ایمیل"
                            required
                            type="email"
                            dir="ltr"
                            placeholder="name@example.com"
                          />
                        )}
                      </form.AppField>
                      <form.AppField name={`members[${index}].role`}>
                        {(field) => <field.Select label="نقش" options={roleOptions} />}
                      </form.AppField>
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="justify-self-end sm:mt-7"
                        aria-label={`حذف عضو ${row}`}
                        disabled={members.state.value.length === 1}
                        onClick={() => members.removeValue(index)}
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
                  onClick={() =>
                    members.pushValue({ email: "", role: form.getFieldValue("defaultRole") })
                  }
                >
                  <Plus /> افزودن عضو
                </Button>
              </fieldset>
            );
          }}
        </form.Field>
        <div className="grid gap-4">
          <form.AppField name="sendWelcomeEmail">
            {(field) => (
              <field.Switch
                label="ارسال ایمیل خوشامدگویی"
                expanded={sendWelcomeEmail}
                controls={noteId}
              />
            )}
          </form.AppField>
          <div id={noteId} hidden={!sendWelcomeEmail}>
            {sendWelcomeEmail && (
              <form.AppField name="welcomeNote">
                {(field) => (
                  <field.Textarea
                    label="پیام خوشامدگویی (اختیاری)"
                    placeholder="پیامی برای اعضای جدید بنویسید"
                  />
                )}
              </form.AppField>
            )}
          </div>
        </div>
      </div>
    </FormShell>
  );
}
