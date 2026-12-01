import { describe, expect, test } from "vite-plus/test";
import {
  budgetMax,
  budgetMin,
  projectFormSchema,
  toProjectFormDefaults,
  toProjectPayload,
} from "@/features/projects/schemas/project-form.schema";
import {
  tagFormSchema,
  toTagFormDefaults,
  toTagPayload,
} from "@/features/tags/schemas/tag-form.schema";
import {
  teamInviteFormSchema,
  toTeamInviteDefaults,
  toTeamInvitePayload,
} from "@/features/team-invites/schemas/team-invite-form.schema";

describe("tag contract", () => {
  test("trims required text and serializes the selected category and active state", () => {
    expect(toTagFormDefaults().isActive).toBe(true);
    const values = tagFormSchema.parse({
      name: "  اولویت  ",
      slug: "  priority  ",
      category: "priority",
      isActive: false,
    });

    expect(toTagPayload(values)).toEqual({
      name: "اولویت",
      slug: "priority",
      category: "priority",
      isActive: false,
    });
  });

  test("rejects whitespace-only values with Persian field errors", () => {
    const result = tagFormSchema.safeParse({ ...toTagFormDefaults(), name: " ", slug: "\t" });

    expect(result.error?.issues).toEqual([
      expect.objectContaining({ path: ["name"], message: "نام برچسب را وارد کنید." }),
      expect.objectContaining({ path: ["slug"], message: "شناسه برچسب را وارد کنید." }),
    ]);
  });
});

describe("project contract", () => {
  const form = { ...toProjectFormDefaults(), title: "طراحی وب‌سایت" };

  test.each([budgetMin, budgetMax])("accepts the contractual budget limit %s", (budget) => {
    expect(projectFormSchema.parse({ ...form, budget }).budget).toBe(budget);
  });

  test.each([budgetMin - 1, budgetMax + 1])("rejects the out-of-range budget %s", (budget) => {
    expect(projectFormSchema.safeParse({ ...form, budget }).error?.issues[0]).toMatchObject({
      path: ["budget"],
      message: expect.stringContaining("بودجه باید بین"),
    });
  });

  test("hydrates editable data and omits cleared optional fields", () => {
    const values = toProjectFormDefaults({
      id: "project-existing",
      title: "طراحی وب‌سایت",
      status: "active",
      budget: 500,
      website: "https://example.com",
      description: "نسخه اول",
    });

    expect(values).toEqual({
      title: "طراحی وب‌سایت",
      status: "active",
      budget: 500,
      website: "https://example.com",
      description: "نسخه اول",
    });

    const payload = toProjectPayload(
      projectFormSchema.parse({ ...values, website: "", description: " " }),
    );
    expect(JSON.parse(JSON.stringify(payload))).toEqual({
      title: "طراحی وب‌سایت",
      status: "active",
      budget: 500,
    });
  });

  test("preserves a valid optional URL and trims its surrounding spaces", () => {
    const result = projectFormSchema.parse({ ...form, website: " https://example.com " });

    expect(toProjectPayload(result).website).toBe("https://example.com");
  });
});

describe("team invite contract", () => {
  const form = {
    ...toTeamInviteDefaults(),
    teamName: " تیم طراحی ",
    members: [{ email: " designer@example.com ", role: "editor" }],
  };

  test("rejects an empty member list", () => {
    const result = teamInviteFormSchema.safeParse({ ...form, members: [] });

    expect(result.error?.issues[0]).toMatchObject({
      path: ["members"],
      message: "حداقل یک عضو اضافه کنید.",
    });
  });

  test("reports an invalid email at its exact row", () => {
    const result = teamInviteFormSchema.safeParse({
      ...form,
      members: [...form.members, { email: "invalid-address", role: "viewer" }],
    });

    expect(result.error?.issues[0]).toMatchObject({
      path: ["members", 1, "email"],
      message: "یک نشانی ایمیل معتبر وارد کنید.",
    });
  });

  test("only sends a trimmed welcome note when welcome email is enabled", () => {
    const values = teamInviteFormSchema.parse({ ...form, welcomeNote: "  خوش آمدید  " });

    expect(toTeamInvitePayload(values)).toMatchObject({
      teamName: "تیم طراحی",
      members: [{ email: "designer@example.com", role: "editor" }],
      welcomeNote: undefined,
    });
    expect(toTeamInvitePayload({ ...values, sendWelcomeEmail: true }).welcomeNote).toBe(
      "خوش آمدید",
    );
  });
});
