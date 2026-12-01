import { translator } from "@/lib/i18n/messages";
import { composeStories } from "@storybook/react-vite";
import { describe, expect, test } from "vite-plus/test";
import { page } from "vite-plus/test/browser";
import * as projectStories from "@/features/projects/components/project-form.stories";
import * as tagStories from "@/features/tags/components/tag-form.stories";
import * as inviteStories from "@/features/team-invites/components/team-invite-form.stories";

describe.each(["en", "fa"] as const)("form stories (%s)", (locale) => {
  const context = { globals: { locale } };
  const t = translator(locale);

  const tags = composeStories(tagStories);
  const projects = composeStories(projectStories);
  const invites = composeStories(inviteStories);

  describe("tag form", () => {
    test("validates, selects a category, and creates a tag", () => tags.CreateDefault.run(context));
    test("shows duplicate slug errors next to the input", () => tags.ServerFieldError.run(context));

    test("saves a tag after its duplicate slug is corrected", async () => {
      await tags.ServerFieldError.run(context);
      const slug = page.getByRole("textbox", { name: t("tagSlug") });

      await slug.fill("available");
      await expect.element(slug).toHaveAttribute("aria-invalid", "false");
      await page.getByRole("button", { name: t("tagSubmit") }).click();
      await expect.element(page.getByRole("status")).toHaveTextContent(t("tagSuccess"));
    });
  });

  describe("project form", () => {
    test("creates a project with a keyboard-adjustable budget", () =>
      projects.CreateMode.run(context));
    test("loads and updates an existing project", () => projects.EditHydrated.run(context));
    test("displays field errors and form alerts", () => projects.ServerErrors.run(context));
  });

  describe("team invite form", () => {
    test("adds and removes members, resets, and submits", () => invites.DefaultFlow.run(context));
    test("displays a nested error on the matching member", () =>
      invites.NestedArrayServerError.run(context));
  });
});
