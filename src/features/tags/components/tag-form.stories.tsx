import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";
import { TagForm } from "./tag-form";

const meta = {
  title: "فرم‌ها/برچسب‌ها",
  component: TagForm,
} satisfies Meta<typeof TagForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CreateDefault: Story = {
  name: "ایجاد برچسب",
  play: async ({ canvas, userEvent }) => {
    const submit = canvas.getByRole("button", { name: "ثبت برچسب" });
    const name = canvas.getByRole("textbox", { name: "نام برچسب" });
    const slug = canvas.getByRole("textbox", { name: "شناسه برچسب" });
    const category = canvas.getByRole("combobox", { name: "دسته‌بندی" });

    await expect(canvas.getByText("سطح ۱ · رندر خودکار")).toBeVisible();
    await expect(submit).toBeDisabled();
    await expect(name).toHaveAttribute("aria-invalid", "false");
    await userEvent.click(name);
    await userEvent.tab();
    await expect(await canvas.findByText("نام برچسب را وارد کنید.")).toBeVisible();
    await userEvent.type(name, "پیگیری");
    await userEvent.click(submit);
    await expect(await canvas.findByText("شناسه برچسب را وارد کنید.")).toBeVisible();
    await expect(slug).toHaveFocus();
    await userEvent.type(slug, "follow-up");

    await userEvent.click(category);
    await waitFor(() => expect(screen.getByRole("listbox")).toBeVisible());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(category).toHaveFocus());
    await expect(category).toHaveAttribute("aria-expanded", "false");

    await userEvent.keyboard("{ArrowDown}");
    await userEvent.click(await screen.findByRole("option", { name: "موقعیت" }));
    await expect(category).toHaveTextContent("موقعیت");
    await userEvent.click(submit);
    await expect(canvas.getByRole("button", { name: "در حال ارسال…" })).toBeDisabled();
    await expect(await canvas.findByRole("status")).toHaveTextContent("برچسب با موفقیت ثبت شد.");
    await expect(name).toHaveValue("");
    await waitFor(() => expect(submit).toBeDisabled());
  },
};

export const ServerFieldError: Story = {
  name: "خطای شناسه تکراری",
  play: async ({ canvas, userEvent }) => {
    const slug = canvas.getByRole("textbox", { name: "شناسه برچسب" });
    await userEvent.type(canvas.getByRole("textbox", { name: "نام برچسب" }), "پیگیری");
    await userEvent.type(slug, "duplicate");
    await userEvent.click(canvas.getByRole("button", { name: "ثبت برچسب" }));
    await expect(await canvas.findByText("این شناسه قبلاً ثبت شده است.")).toBeVisible();
    await expect(slug).toHaveAttribute("aria-invalid", "true");
    await expect(slug).toHaveAccessibleDescription(/این شناسه قبلاً ثبت شده است/);
  },
};
