import { numbers, toLocale, translator } from "@/lib/i18n/messages";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { ProjectForm } from "./project-form";

const meta = {
  title: "Forms/Projects",
  component: ProjectForm,
} satisfies Meta<typeof ProjectForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CreateMode: Story = {
  name: "Create project",
  play: async ({ canvas, userEvent, globals }) => {
    const locale = toLocale(globals.locale);
    const t = translator(locale);
    const slider = await canvas.findByRole("slider", { name: t("projectBudget") });
    const title = canvas.getByRole("textbox", { name: t("projectName") });
    const website = canvas.getByRole("textbox", { name: t("projectWebsite") });
    const submit = canvas.getByRole("button", { name: t("projectSubmit") });

    await expect(canvas.getByText(t("projectApproach"))).toBeVisible();
    await expect(submit).toBeDisabled();
    await userEvent.click(
      canvas.getByRole("button", {
        name: t("budgetPreset", { number: numbers[locale].format(1000) }),
      }),
    );
    await expect(slider).toHaveAttribute("aria-valuenow", "1000");
    await userEvent.tab({ shift: true });
    await userEvent.tab({ shift: true });
    await expect(slider).toHaveFocus();
    await userEvent.keyboard(locale === "fa" ? "{ArrowLeft}" : "{ArrowRight}");
    await expect(slider).toHaveAttribute("aria-valuenow", "1001");
    await userEvent.type(title, "بازطراحی وب‌سایت");
    await userEvent.type(website, "bad-url");
    await userEvent.click(submit);
    await expect(await canvas.findByText(t("projectUrlInvalid"))).toBeVisible();
    await userEvent.clear(website);
    await userEvent.click(submit);
    await expect(await canvas.findByText(t("projectSuccess"))).toBeVisible();
  },
};

export const EditHydrated: Story = {
  name: "Edit existing project",
  args: {
    initialData: {
      id: "design-project",
      title: "بازطراحی وب‌سایت",
      status: "active",
      budget: 1200,
      website: "https://example.com",
      description: "بهبود تجربه ثبت‌نام",
    },
  },
  play: async ({ canvas, userEvent, globals }) => {
    const locale = toLocale(globals.locale);
    const t = translator(locale);
    const title = canvas.getByRole("textbox", { name: t("projectName") });
    const submit = canvas.getByRole("button", { name: t("saveChanges") });

    await expect(title).toHaveValue("بازطراحی وب‌سایت");
    await expect(canvas.getByRole("combobox", { name: t("projectStatus") })).toHaveTextContent(
      t("statusActive"),
    );
    await expect(await canvas.findByRole("slider")).toHaveAttribute("aria-valuenow", "1200");
    await expect(submit).toBeDisabled();
    await userEvent.type(title, " فروشگاه");
    await expect(submit).toBeEnabled();
    await userEvent.click(submit);
    await expect(await canvas.findByText(t("projectSuccess"))).toBeVisible();
    await expect(submit).toBeDisabled();
    await expect(title).toHaveValue("بازطراحی وب‌سایت فروشگاه");
  },
};

export const ServerErrors: Story = {
  name: "Server validation errors",
  play: async ({ canvas, userEvent, globals }) => {
    const locale = toLocale(globals.locale);
    const t = translator(locale);
    const title = canvas.getByRole("textbox", { name: t("projectName") });
    const submit = canvas.getByRole("button", { name: t("projectSubmit") });

    await userEvent.type(title, locale === "fa" ? "پروژه تکراری" : "Duplicate project");
    await userEvent.click(submit);
    await expect(await canvas.findByText(t("duplicateProject"))).toBeVisible();
    await expect(title).toHaveAttribute("aria-invalid", "true");

    await userEvent.clear(title);
    await userEvent.type(title, locale === "fa" ? "پروژه خطا" : "Project error");
    await userEvent.click(submit);
    await expect(await canvas.findByText(t("projectUnavailable"))).toBeVisible();
    await expect(canvas.getByRole("alert")).toHaveTextContent(t("projectUnavailable"));
    await expect(title).toHaveAttribute("aria-invalid", "false");
  },
};
