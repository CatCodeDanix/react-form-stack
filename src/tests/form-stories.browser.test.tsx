import { composeStories } from "@storybook/react-vite";
import { describe, expect, test } from "vite-plus/test";
import { page } from "vite-plus/test/browser";
import * as projectStories from "@/features/projects/components/project-form.stories";
import * as tagStories from "@/features/tags/components/tag-form.stories";
import * as inviteStories from "@/features/team-invites/components/team-invite-form.stories";

const tags = composeStories(tagStories);
const projects = composeStories(projectStories);
const invites = composeStories(inviteStories);

describe("tag form", () => {
  test("validates, selects a category, and creates a tag", () => tags.CreateDefault.run());
  test("shows duplicate slug errors next to the input", () => tags.ServerFieldError.run());

  test("saves a tag after its duplicate slug is corrected", async () => {
    await tags.ServerFieldError.run();
    const slug = page.getByRole("textbox", { name: "شناسه برچسب" });

    await slug.fill("available");
    await expect.element(slug).toHaveAttribute("aria-invalid", "false");
    await page.getByRole("button", { name: "ثبت برچسب" }).click();
    await expect.element(page.getByRole("status")).toHaveTextContent("برچسب با موفقیت ثبت شد.");
  });
});

describe("project form", () => {
  test("creates a project with a keyboard-adjustable budget", () => projects.CreateMode.run());
  test("loads and updates an existing project", () => projects.EditHydrated.run());
  test("displays field errors and form alerts", () => projects.ServerErrors.run());
});

describe("team invite form", () => {
  test("adds and removes members, resets, and submits", () => invites.DefaultFlow.run());
  test("displays a nested error on the matching member", () =>
    invites.NestedArrayServerError.run());
});
