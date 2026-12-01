import { z } from "zod";
import type { TeamInviteRequest, TeamRole } from "@/api/generated/types.gen";
import { zTeamInviteMember, zTeamInviteRequest, zTeamRole } from "@/api/generated/zod.gen";
import { emptyToUndefined, requiredText, withPersianError } from "@/lib/form/zod-helpers";

const fields = zTeamInviteRequest.shape;
const role = withPersianError(zTeamRole, "یک نقش انتخاب کنید.");
const member = zTeamInviteMember.extend({
  email: z
    .string()
    .trim()
    .pipe(withPersianError(zTeamInviteMember.shape.email, "یک نشانی ایمیل معتبر وارد کنید.")),
  role,
});

export const teamInviteFormSchema = zTeamInviteRequest.extend({
  teamName: requiredText(fields.teamName, "نام تیم را وارد کنید."),
  defaultRole: role,
  members: z.array(member).min(1, "حداقل یک عضو اضافه کنید.").pipe(fields.members),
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

export const roleOptions: readonly { value: TeamRole; label: string }[] = [
  { value: "viewer", label: "بیننده" },
  { value: "editor", label: "ویرایشگر" },
  { value: "admin", label: "مدیر" },
];
