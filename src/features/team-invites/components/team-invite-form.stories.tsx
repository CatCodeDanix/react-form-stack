import { numbers, toLocale, translator } from "@/lib/i18n/messages";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { TeamInviteForm } from "./team-invite-form";

const meta = {
  title: "Forms/Team invites",
  component: TeamInviteForm,
} satisfies Meta<typeof TeamInviteForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultFlow: Story = {
  name: "Add members and send invites",
  play: async ({ canvas, userEvent, globals }) => {
    const locale = toLocale(globals.locale);
    const t = translator(locale);
    const name = canvas.getByRole("textbox", { name: t("teamName") });
    const add = canvas.getByRole("button", { name: t("addMember") });
    const welcome = canvas.getByRole("switch", { name: t("sendWelcome") });
    const reset = canvas.getByRole("button", { name: t("reset") });
    const submit = canvas.getByRole("button", { name: t("inviteSubmit") });

    await expect(canvas.getByText(t("inviteApproach"))).toBeVisible();
    await expect(reset).toBeDisabled();
    await expect(submit).toBeDisabled();
    await userEvent.click(add);
    await expect(canvas.getAllByRole("textbox", { name: t("email") })).toHaveLength(2);
    await userEvent.click(
      canvas.getByRole("button", {
        name: t("removeMember", { number: numbers[locale].format(2) }),
      }),
    );
    await expect(canvas.getAllByRole("textbox", { name: t("email") })).toHaveLength(1);
    await userEvent.click(welcome);
    await userEvent.type(
      canvas.getByRole("textbox", { name: t("welcomeNote") }),
      "به تیم خوش آمدید.",
    );
    await expect(canvas.getByText(t("changesPending"))).toBeVisible();
    await userEvent.click(reset);
    await expect(canvas.queryByRole("textbox", { name: t("welcomeNote") })).not.toBeInTheDocument();
    await expect(canvas.getByText(t("noChanges"))).toBeVisible();

    await userEvent.type(name, "تیم طراحی");
    await userEvent.type(canvas.getByRole("textbox", { name: t("email") }), "new@example.com");
    await userEvent.click(submit);
    await expect(await canvas.findByText(t("inviteSuccess"))).toBeVisible();
    await expect(name).toHaveValue("");
    await expect(submit).toBeDisabled();
  },
};

export const NestedArrayServerError: Story = {
  name: "Duplicate email in the second row",
  play: async ({ canvas, userEvent, globals }) => {
    const locale = toLocale(globals.locale);
    const t = translator(locale);
    await userEvent.type(canvas.getByRole("textbox", { name: t("teamName") }), "تیم طراحی");
    await userEvent.click(canvas.getByRole("button", { name: t("addMember") }));

    const first = within(
      canvas.getByRole("group", { name: t("member", { number: numbers[locale].format(1) }) }),
    ).getByRole("textbox", {
      name: t("email"),
    });
    const secondRow = within(
      canvas.getByRole("group", { name: t("member", { number: numbers[locale].format(2) }) }),
    );
    const second = secondRow.getByRole("textbox", { name: t("email") });
    await userEvent.type(first, "new@example.com");
    await userEvent.type(second, "taken@example.com");
    await userEvent.click(canvas.getByRole("button", { name: t("inviteSubmit") }));

    await expect(await secondRow.findByText(t("memberAlreadyExists"))).toBeVisible();
    await expect(second).toHaveAttribute("aria-invalid", "true");
    await expect(first).toHaveAttribute("aria-invalid", "false");
  },
};
