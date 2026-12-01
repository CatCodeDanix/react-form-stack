import { createRoot } from "react-dom/client";
import { expect, test } from "vite-plus/test";
import { page, userEvent } from "vite-plus/test/browser";
import App from "@/App";
import "@/index.css";

test("starts in English and switches language without losing the current form draft", async () => {
  const storageKey = "react-form-stack:locale";
  localStorage.removeItem(storageKey);
  const container = document.body.appendChild(document.createElement("div"));
  let root = createRoot(container);
  root.render(<App />);

  try {
    await expect.element(page.getByRole("heading", { name: "Add a tag" })).toBeVisible();
    expect(document.documentElement.lang).toBe("en");
    expect(document.documentElement.dir).toBe("ltr");

    await page.getByRole("textbox", { name: "Tag name" }).fill("Follow-up");
    await page.getByRole("button", { name: "Create tag" }).click();
    await expect.element(page.getByText("Enter a slug.")).toBeVisible();

    await page.getByRole("button", { name: "فارسی", exact: true }).click();
    await expect.element(page.getByRole("heading", { name: "افزودن برچسب جدید" })).toBeVisible();
    expect(document.documentElement.lang).toBe("fa");
    expect(document.documentElement.dir).toBe("rtl");
    await expect.element(page.getByRole("textbox", { name: "نام برچسب" })).toHaveValue("Follow-up");
    await expect.element(page.getByText("شناسه برچسب را وارد کنید.")).toBeVisible();

    root.unmount();
    root = createRoot(container);
    root.render(<App />);
    await expect.element(page.getByRole("heading", { name: "افزودن برچسب جدید" })).toBeVisible();

    await page.getByRole("button", { name: "English", exact: true }).click();
    await expect.element(page.getByRole("heading", { name: "Add a tag" })).toBeVisible();
    expect(document.documentElement.dir).toBe("ltr");
  } finally {
    root.unmount();
    container.remove();
    localStorage.removeItem(storageKey);
  }
});

test.each([
  {
    locale: "en",
    direction: "ltr",
    project: "Projects",
    title: "Create a project",
    status: "Status",
    invites: "Team invites",
    inviteTitle: "Invite team members",
  },
  {
    locale: "fa",
    direction: "rtl",
    project: "پروژه",
    title: "ایجاد پروژه",
    status: "وضعیت",
    invites: "دعوت اعضا",
    inviteTitle: "دعوت اعضای جدید تیم",
  },
])("keeps the Select layout stable in $direction", async (copy) => {
  localStorage.setItem("react-form-stack:locale", copy.locale);
  await page.viewport(1050, 620);
  const scrollbarStyle = document.createElement("style");
  scrollbarStyle.textContent = "html::-webkit-scrollbar { width: 15px; }";
  document.head.append(scrollbarStyle);
  const container = document.body.appendChild(document.createElement("div"));
  container.id = "root";
  const root = createRoot(container);
  root.render(<App />);

  try {
    await page.getByRole("button", { name: copy.project, exact: true }).click();
    await expect.element(page.getByRole("heading", { name: copy.title })).toBeVisible();

    const form = page.getByRole("form");
    const select = page.getByRole("combobox", { name: copy.status });
    expect(document.documentElement.scrollHeight).toBeGreaterThan(window.innerHeight);
    const position = form.element().getBoundingClientRect().x;
    const viewportWidth = document.documentElement.clientWidth;
    expect(viewportWidth).toBeLessThan(window.innerWidth);

    await select.click();
    const list = page.getByRole("listbox");
    await expect.element(list).toBeVisible();
    expect(getComputedStyle(list.element()).direction).toBe(copy.direction);
    expect(document.documentElement.clientWidth).toBe(viewportWidth);
    expect(form.element().getBoundingClientRect().x).toBeCloseTo(position);

    await userEvent.keyboard("{Escape}");
    await expect.element(select).toHaveFocus();
    await expect.element(select).toHaveAttribute("aria-expanded", "false");

    await page.getByRole("button", { name: copy.invites, exact: true }).click();
    await expect.element(page.getByRole("heading", { name: copy.inviteTitle })).toBeVisible();
  } finally {
    root.unmount();
    container.remove();
    scrollbarStyle.remove();
    localStorage.removeItem("react-form-stack:locale");
  }
});
