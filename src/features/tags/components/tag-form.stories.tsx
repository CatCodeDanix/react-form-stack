import { toLocale, translator } from "@/lib/i18n/messages";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";
import { TagForm } from "./tag-form";

const meta = {
  title: "Forms/Tags",
  component: TagForm,
} satisfies Meta<typeof TagForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CreateDefault: Story = {
  name: "Create tag",
  play: async ({ canvas, userEvent, globals }) => {
    const locale = toLocale(globals.locale);
    const t = translator(locale);
    const submit = canvas.getByRole("button", { name: t("tagSubmit") });
    const name = canvas.getByRole("textbox", { name: t("tagName") });
    const slug = canvas.getByRole("textbox", { name: t("tagSlug") });
    const category = canvas.getByRole("combobox", { name: t("tagCategory") });

    await expect(canvas.getByText(t("tagApproach"))).toBeVisible();
    await expect(submit).toBeDisabled();
    await expect(name).toHaveAttribute("aria-invalid", "false");
    await userEvent.click(name);
    await userEvent.tab();
    await expect(await canvas.findByText(t("tagNameRequired"))).toBeVisible();
    await userEvent.type(name, "پیگیری");
    await userEvent.click(submit);
    await expect(await canvas.findByText(t("tagSlugRequired"))).toBeVisible();
    await expect(slug).toHaveFocus();
    await userEvent.type(slug, "follow-up");

    await userEvent.click(category);
    await waitFor(() => expect(screen.getByRole("listbox")).toBeVisible());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(category).toHaveFocus());
    await expect(category).toHaveAttribute("aria-expanded", "false");

    await userEvent.keyboard("{ArrowDown}");
    await userEvent.click(await screen.findByRole("option", { name: t("categoryLocation") }));
    await expect(category).toHaveTextContent(t("categoryLocation"));
    await userEvent.click(submit);
    await expect(canvas.getByRole("button", { name: t("submitting") })).toBeDisabled();
    await expect(await canvas.findByRole("status")).toHaveTextContent(t("tagSuccess"));
    await expect(name).toHaveValue("");
    await waitFor(() => expect(submit).toBeDisabled());
  },
};

export const ServerFieldError: Story = {
  name: "Duplicate slug",
  play: async ({ canvas, userEvent, globals }) => {
    const locale = toLocale(globals.locale);
    const t = translator(locale);
    const slug = canvas.getByRole("textbox", { name: t("tagSlug") });
    await userEvent.type(canvas.getByRole("textbox", { name: t("tagName") }), "پیگیری");
    await userEvent.type(slug, "duplicate");
    await userEvent.click(canvas.getByRole("button", { name: t("tagSubmit") }));
    await expect(await canvas.findByText(t("duplicateSlug"))).toBeVisible();
    await expect(slug).toHaveAttribute("aria-invalid", "true");
    await expect(slug).toHaveAccessibleDescription(
      `${t("tagSlugDescription")} ${t("duplicateSlug")}`,
    );
  },
};
