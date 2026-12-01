import { afterEach, beforeEach, expect, test, vi } from "vite-plus/test";
import { createProject, createTag, createTeamInvite, updateProject } from "./generated/sdk.gen";
import { apiAxios } from "./axios";

const tag = { name: "نمونه", slug: "sample", category: "general" } as const;
const project = { title: "طراحی", status: "draft", budget: 250 } as const;
const invites = {
  teamName: "تیم طراحی",
  defaultRole: "viewer",
  sendWelcomeEmail: false,
  members: [{ email: "new@example.com", role: "viewer" }],
} as const;

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

test("creates tags, projects, and invites through the generated Axios client", async () => {
  const pending = Promise.all([
    createTag({ body: tag }),
    createProject({ body: project }),
    createTeamInvite({ body: { ...invites, members: [...invites.members] } }),
  ]);

  await vi.runAllTimersAsync();

  const responses = await pending;
  expect(responses.map(({ status }) => status)).toEqual([201, 201, 201]);
  expect(responses.map(({ data }) => data)).toEqual([
    expect.objectContaining({ ...tag, id: expect.any(String) }),
    expect.objectContaining({ ...project, id: expect.any(String) }),
    expect.objectContaining({ ...invites, id: expect.any(String) }),
  ]);
  expect(new Set(responses.map(({ data }) => data.id)).size).toBe(3);
});

test("updates a project and retains the id from the route", async () => {
  const id = "project 1";
  const pending = updateProject({ path: { id }, body: project });

  await vi.runAllTimersAsync();

  await expect(pending).resolves.toMatchObject({ status: 200, data: { ...project, id } });
});

test("returns an Axios error for unmatched routes", async () => {
  const result = expect(apiAxios.get("/missing")).rejects.toMatchObject({
    isAxiosError: true,
    response: { status: 404, data: { detail: "این مسیر پیدا نشد." } },
  });

  await vi.runAllTimersAsync();
  await result;
});
