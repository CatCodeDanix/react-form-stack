import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { TeamInviteForm } from "./team-invite-form";

const meta = {
  title: "فرم‌ها/دعوت اعضا",
  component: TeamInviteForm,
} satisfies Meta<typeof TeamInviteForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultFlow: Story = {
  name: "افزودن اعضا و ارسال دعوت‌نامه",
  play: async ({ canvas, userEvent }) => {
    const name = canvas.getByRole("textbox", { name: "نام تیم" });
    const add = canvas.getByRole("button", { name: "افزودن عضو" });
    const welcome = canvas.getByRole("switch", { name: "ارسال ایمیل خوشامدگویی" });
    const reset = canvas.getByRole("button", { name: "بازنشانی" });
    const submit = canvas.getByRole("button", { name: "ارسال دعوت‌نامه‌ها" });

    await expect(canvas.getByText("سطح ۳ · رندر کاملاً سفارشی")).toBeVisible();
    await expect(reset).toBeDisabled();
    await expect(submit).toBeDisabled();
    await userEvent.click(add);
    await expect(canvas.getAllByRole("textbox", { name: "ایمیل" })).toHaveLength(2);
    await userEvent.click(canvas.getByRole("button", { name: "حذف عضو ۲" }));
    await expect(canvas.getAllByRole("textbox", { name: "ایمیل" })).toHaveLength(1);
    await userEvent.click(welcome);
    await userEvent.type(
      canvas.getByRole("textbox", { name: "پیام خوشامدگویی (اختیاری)" }),
      "به تیم خوش آمدید.",
    );
    await expect(canvas.getByText("تغییرات ذخیره‌نشده")).toBeVisible();
    await userEvent.click(reset);
    await expect(
      canvas.queryByRole("textbox", { name: "پیام خوشامدگویی (اختیاری)" }),
    ).not.toBeInTheDocument();
    await expect(canvas.getByText("بدون تغییر")).toBeVisible();

    await userEvent.type(name, "تیم طراحی");
    await userEvent.type(canvas.getByRole("textbox", { name: "ایمیل" }), "new@example.com");
    await userEvent.click(submit);
    await expect(await canvas.findByText("دعوت‌نامه‌ها با موفقیت ارسال شدند.")).toBeVisible();
    await expect(name).toHaveValue("");
    await expect(submit).toBeDisabled();
  },
};

export const NestedArrayServerError: Story = {
  name: "خطای ایمیل عضو دوم",
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("textbox", { name: "نام تیم" }), "تیم طراحی");
    await userEvent.click(canvas.getByRole("button", { name: "افزودن عضو" }));

    const first = within(canvas.getByRole("group", { name: "عضو ۱" })).getByRole("textbox", {
      name: "ایمیل",
    });
    const secondRow = within(canvas.getByRole("group", { name: "عضو ۲" }));
    const second = secondRow.getByRole("textbox", { name: "ایمیل" });
    await userEvent.type(first, "new@example.com");
    await userEvent.type(second, "taken@example.com");
    await userEvent.click(canvas.getByRole("button", { name: "ارسال دعوت‌نامه‌ها" }));

    await expect(await secondRow.findByText("این کاربر قبلاً عضو تیم است.")).toBeVisible();
    await expect(second).toHaveAttribute("aria-invalid", "true");
    await expect(first).toHaveAttribute("aria-invalid", "false");
  },
};
