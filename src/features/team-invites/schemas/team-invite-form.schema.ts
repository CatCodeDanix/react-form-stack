import { persianMessage } from "@/lib/i18n/messages";
import { z } from "zod";
import type { TeamInviteRequest, TeamRole } from "@/api/generated/types.gen";
import { zTeamInviteMember, zTeamInviteRequest, zTeamRole } from "@/api/generated/zod.gen";
import { emptyToUndefined, requiredText, withPersianError } from "@/lib/form/zod-helpers";

const fields = zTeamInviteRequest.shape;
const role = withPersianError(zTeamRole, persianMessage("roleRequired"));
const member = zTeamInviteMember.extend({
  email: z
    .string()
    .trim()
    .pipe(withPersianError(zTeamInviteMember.shape.email, persianMessage("emailInvalid"))),
  role,
});

export const teamInviteFormSchema = zTeamInviteRequest.extend({
  teamName: requiredText(fields.teamName, persianMessage("teamNameRequired")),
  defaultRole: role,
  members: z.array(member).min(1, persianMessage("memberRequired")).pipe(fields.members),
});

export type TeamInviteFormValues = z.output<typeof teamInviteFormSchema>;

export function toTeamInviteDefaults(): TeamInviteFormValues {
  return {
    teamName: "",
    defaultRole: "viewer",
    sendWelcomeEmail: false,
    welcomeNote: "",
    members: [{ email: "", role: "viewer" }],
  };
}

export function toTeamInvitePayload(values: TeamInviteFormValues): TeamInviteRequest {
  return {
    ...values,
    welcomeNote: values.sendWelcomeEmail ? emptyToUndefined(values.welcomeNote) : undefined,
  };
}

export const teamRoles = ["viewer", "editor", "admin"] as const satisfies readonly TeamRole[];
