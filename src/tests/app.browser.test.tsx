import { createRoot } from "react-dom/client";
import { expect, test } from "vite-plus/test";
import { page, userEvent } from "vite-plus/test/browser";
import App from "@/App";
import "@/index.css";

test("switches between all three forms and preserves layout when opening a select", async () => {
  await page.viewport(1050, 620);
  const scrollbarStyle = document.createElement("style");
  scrollbarStyle.textContent = "html::-webkit-scrollbar { width: 15px; }";
  document.head.append(scrollbarStyle);
  const container = document.body.appendChild(document.createElement("div"));
  container.id = "root";
  const root = createRoot(container);
  root.render(<App />);

  try {
    await expect.element(page.getByRole("heading", { name: "افزودن برچسب جدید" })).toBeVisible();
    await page.getByRole("button", { name: "پروژه", exact: true }).click();
    await expect.element(page.getByRole("heading", { name: "ایجاد پروژه" })).toBeVisible();

    const form = page.getByRole("form");
    const select = page.getByRole("combobox", { name: "وضعیت" });
    expect(document.documentElement.scrollHeight).toBeGreaterThan(window.innerHeight);
    const position = form.element().getBoundingClientRect().x;
    const viewportWidth = document.documentElement.clientWidth;
    expect(viewportWidth).toBeLessThan(window.innerWidth);

    await select.click();
    await expect.element(page.getByRole("listbox")).toBeVisible();
    expect(document.documentElement.clientWidth).toBe(viewportWidth);
    expect(form.element().getBoundingClientRect().x).toBeCloseTo(position);

    await userEvent.keyboard("{Escape}");
    await expect.element(select).toHaveFocus();
    await expect.element(select).toHaveAttribute("aria-expanded", "false");

    await page.getByRole("button", { name: "دعوت اعضا", exact: true }).click();
    await expect.element(page.getByRole("heading", { name: "دعوت اعضای جدید تیم" })).toBeVisible();
  } finally {
    root.unmount();
    container.remove();
    scrollbarStyle.remove();
  }
});
