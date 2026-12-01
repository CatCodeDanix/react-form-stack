import { useLocale } from "@/lib/i18n/locale-provider";
import { useId } from "react";
import { useSelector } from "@tanstack/react-form";
import { Plus, Trash2 } from "lucide-react";
import { FormShell } from "@/components/form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { validationMessage } from "@/lib/form/validation-message";
import { teamRoles } from "../schemas/team-invite-form.schema";
import { useTeamInviteForm } from "../hooks/use-team-invite-form";

export function TeamInviteForm() {
  const { t, formatNumber, errorText } = useLocale();
  const roleOptions = teamRoles.map((value) => ({ value, label: t(value) }));
  const { form, reset, ...submission } = useTeamInviteForm();
  const isDirty = useSelector(form.store, (state) => !state.isDefaultValue);
  const isSubmitting = useSelector(form.store, (state) => state.isSubmitting);
  const sendWelcomeEmail = useSelector(form.store, (state) => state.values.sendWelcomeEmail);
  const noteId = useId();
  const busy = isSubmitting || submission.isPending;

  const footer = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Badge variant={isDirty ? "secondary" : "outline"}>
        {isDirty ? t("changesPending") : t("noChanges")}
      </Badge>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={reset} disabled={busy || !isDirty}>
          {t("reset")}
        </Button>
        <Button type="submit" disabled={busy || !isDirty}>
          {busy ? t("submitting") : t("inviteSubmit")}
        </Button>
      </div>
    </div>
  );

  return (
    <FormShell
      {...submission}
      form={form}
      title={t("inviteTitle")}
      approach={{
        label: t("inviteApproach"),
        description: t("inviteApproachDescription"),
      }}
      submitLabel={t("inviteSubmit")}
      footer={footer}
    >
      <div className="grid gap-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <form.AppField name="teamName">
            {(field) => (
              <field.Text required label={t("teamName")} placeholder={t("teamNamePlaceholder")} />
            )}
          </form.AppField>
          <form.AppField name="defaultRole">
            {(field) => <field.Select label={t("defaultRole")} options={roleOptions} />}
          </form.AppField>
        </div>
        <form.Field name="members" mode="array">
          {(members) => {
            const membersError = members.state.meta.errors.map(validationMessage).find(Boolean);

            return (
              <fieldset className="min-w-0 space-y-3">
                <legend className="text-sm font-semibold">{t("members")}</legend>
                {members.state.value.map((_, index) => {
                  const row = formatNumber.format(index + 1);
                  return (
                    <fieldset
                      key={index}
                      className="grid min-w-0 items-start gap-3 rounded-xl border bg-muted/40 px-4 pb-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto]"
                    >
                      <legend className="px-1 text-xs font-semibold text-muted-foreground">
                        {t("member", { number: row })}
                      </legend>
                      <form.AppField name={`members[${index}].email`}>
                        {(field) => (
                          <field.Text
                            label={t("email")}
                            required
                            type="email"
                            dir="ltr"
                            placeholder="name@example.com"
                          />
                        )}
                      </form.AppField>
                      <form.AppField name={`members[${index}].role`}>
                        {(field) => <field.Select label={t("role")} options={roleOptions} />}
                      </form.AppField>
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="justify-self-end sm:mt-7"
                        aria-label={t("removeMember", { number: row })}
                        disabled={members.state.value.length === 1}
                        onClick={() => members.removeValue(index)}
                      >
                        <Trash2 />
                      </Button>
                    </fieldset>
                  );
                })}
                {membersError && <FieldError>{errorText(membersError)}</FieldError>}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    members.pushValue({ email: "", role: form.getFieldValue("defaultRole") })
                  }
                >
                  <Plus /> {t("addMember")}
                </Button>
              </fieldset>
            );
          }}
        </form.Field>
        <div className="grid gap-4">
          <form.AppField name="sendWelcomeEmail">
            {(field) => (
              <field.Switch
                label={t("sendWelcome")}
                expanded={sendWelcomeEmail}
                controls={noteId}
              />
            )}
          </form.AppField>
          <div id={noteId} hidden={!sendWelcomeEmail}>
            {sendWelcomeEmail && (
              <form.AppField name="welcomeNote">
                {(field) => (
                  <field.Textarea label={t("welcomeNote")} placeholder={t("welcomePlaceholder")} />
                )}
              </form.AppField>
            )}
          </div>
        </div>
      </div>
    </FormShell>
  );
}
