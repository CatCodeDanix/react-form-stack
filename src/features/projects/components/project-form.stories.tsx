import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { ProjectForm } from "./project-form";

const meta = {
  title: "فرم‌ها/پروژه‌ها",
  component: ProjectForm,
} satisfies Meta<typeof ProjectForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CreateMode: Story = {
  name: "ایجاد پروژه",
  play: async ({ canvas, userEvent }) => {
    const slider = await canvas.findByRole("slider", { name: "بودجه پروژه" });
    const title = canvas.getByRole("textbox", { name: "نام پروژه" });
    const website = canvas.getByRole("textbox", { name: "وب‌سایت (اختیاری)" });
    const submit = canvas.getByRole("button", { name: "ثبت پروژه" });

    await expect(canvas.getByText("سطح ۲ · رندر ترکیبی")).toBeVisible();
    await expect(submit).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: "بودجه ۱٬۰۰۰ میلیون تومان" }));
    await expect(slider).toHaveAttribute("aria-valuenow", "1000");
    await userEvent.tab({ shift: true });
    await userEvent.tab({ shift: true });
    await expect(slider).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(slider).toHaveAttribute("aria-valuenow", "1001");
    await userEvent.type(title, "بازطراحی وب‌سایت");
    await userEvent.type(website, "bad-url");
    await userEvent.click(submit);
    await expect(await canvas.findByText(/نشانی وب را کامل وارد کنید/)).toBeVisible();
    await userEvent.clear(website);
    await userEvent.click(submit);
    await expect(await canvas.findByText("پروژه با موفقیت ذخیره شد.")).toBeVisible();
  },
};

export const EditHydrated: Story = {
  name: "ویرایش پروژه موجود",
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
  play: async ({ canvas, userEvent }) => {
    const title = canvas.getByRole("textbox", { name: "نام پروژه" });
    const submit = canvas.getByRole("button", { name: "ذخیره تغییرات" });

    await expect(title).toHaveValue("بازطراحی وب‌سایت");
    await expect(canvas.getByRole("combobox", { name: "وضعیت" })).toHaveTextContent("فعال");
    await expect(await canvas.findByRole("slider")).toHaveAttribute("aria-valuenow", "1200");
    await expect(submit).toBeDisabled();
    await userEvent.type(title, " فروشگاه");
    await expect(submit).toBeEnabled();
    await userEvent.click(submit);
    await expect(await canvas.findByText("پروژه با موفقیت ذخیره شد.")).toBeVisible();
    await expect(submit).toBeDisabled();
    await expect(title).toHaveValue("بازطراحی وب‌سایت فروشگاه");
  },
};

export const ServerErrors: Story = {
  name: "خطاهای نام و ثبت پروژه",
  play: async ({ canvas, userEvent }) => {
    const title = canvas.getByRole("textbox", { name: "نام پروژه" });
    const submit = canvas.getByRole("button", { name: "ثبت پروژه" });

    await userEvent.type(title, "پروژه تکراری");
    await userEvent.click(submit);
    await expect(await canvas.findByText("پروژه‌ای با این نام از قبل وجود دارد.")).toBeVisible();
    await expect(title).toHaveAttribute("aria-invalid", "true");

    await userEvent.clear(title);
    await userEvent.type(title, "پروژه خطا");
    await userEvent.click(submit);
    await expect(
      await canvas.findByText("در حال حاضر امکان ثبت پروژه جدید وجود ندارد."),
    ).toBeVisible();
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "در حال حاضر امکان ثبت پروژه جدید وجود ندارد.",
    );
    await expect(title).toHaveAttribute("aria-invalid", "false");
  },
};
