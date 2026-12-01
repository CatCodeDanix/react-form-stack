import { composeStories } from "@storybook/react-vite";
import { describe, test } from "vite-plus/test";
import * as projectStories from "@/features/projects/components/project-form.stories";
import * as tagStories from "@/features/tags/components/tag-form.stories";
import * as inviteStories from "@/features/team-invites/components/team-invite-form.stories";

describe.each(["en", "fa"] as const)("form stories (%s)", (locale) => {
  const context = { globals: { locale } };

  const tags = composeStories(tagStories);
  const projects = composeStories(projectStories);
  const invites = composeStories(inviteStories);

  describe("tag form", () => {
    test("validates, selects a category, and creates a tag", () => tags.CreateDefault.run(context));
    test("shows duplicate slug errors next to the input", () => tags.ServerFieldError.run(context));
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
