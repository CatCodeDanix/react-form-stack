import { useLocale } from "@/lib/i18n/locale-provider";
import { useMutation } from "@tanstack/react-query";
import { useAppForm } from "@/components/form/use-app-form";
import { createTeamInviteMutation } from "@/api/generated/@tanstack/react-query.gen";
import { toServerError } from "@/lib/form/to-server-error";
import {
  teamInviteFormSchema,
  toTeamInviteDefaults,
  toTeamInvitePayload,
} from "../schemas/team-invite-form.schema";

export function useTeamInviteForm() {
  const { t } = useLocale();
  const mutation = useMutation(createTeamInviteMutation());

  const form = useAppForm({
    defaultValues: toTeamInviteDefaults(),
    validators: {
      onChange: teamInviteFormSchema,
      onSubmitAsync: async ({ value }) => {
        const body = toTeamInvitePayload(teamInviteFormSchema.parse(value));
        try {
          await mutation.mutateAsync({ body });
        } catch (error) {
          return toServerError(error, value);
        }
      },
    },
    onSubmit: ({ formApi }) => formApi.reset(),
  });

  return {
    form,
    reset: () => {
      form.reset();
      mutation.reset();
    },
    isPending: mutation.isPending,
    success: mutation.isSuccess ? t("inviteSuccess") : undefined,
  };
}
