import { useLocale } from "@/lib/i18n/locale-provider";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { createTeamInviteMutation } from "@/api/generated/@tanstack/react-query.gen";
import { applyServerErrors } from "@/lib/form/apply-server-errors";
import {
  teamInviteFormSchema,
  toTeamInviteDefaults,
  toTeamInvitePayload,
  type TeamInviteFormValues,
} from "../schemas/team-invite-form.schema";

export function useTeamInviteForm() {
  const { t } = useLocale();
  const form = useForm({
    resolver: zodResolver(teamInviteFormSchema),
    defaultValues: toTeamInviteDefaults(),
    mode: "onTouched",
  });
  const mutation = useMutation(createTeamInviteMutation());

  function reset() {
    form.reset(toTeamInviteDefaults());
    mutation.reset();
  }

  async function onSubmit(values: TeamInviteFormValues) {
    try {
      await mutation.mutateAsync({ body: toTeamInvitePayload(values) });
      form.reset(toTeamInviteDefaults());
    } catch (error) {
      applyServerErrors(error, form);
    }
  }

  return {
    form,
    onSubmit,
    reset,
    isPending: mutation.isPending,
    success: mutation.isSuccess ? t("inviteSuccess") : undefined,
  };
}
