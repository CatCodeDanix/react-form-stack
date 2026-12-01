import { AxiosError, AxiosHeaders, type AxiosAdapter } from "axios";
import type {
  CreateTagRequest,
  ProjectUpsertRequest,
  TeamInviteRequest,
} from "./generated/types.gen";

let nextId = 0;

export const mockAdapter: AxiosAdapter = async (config) => {
  await new Promise((resolve) => setTimeout(resolve, 400));

  const payload = JSON.parse(config.data ?? "{}");
  // Match the API routes for both generated SDK calls and direct Axios use.
  const path = (config.url ?? "").replace(/^\/api\//, "/");
  const projectId = config.method === "put" ? path.match(/^\/projects\/([^/]+)$/)?.[1] : undefined;

  function response(status: number, data: unknown) {
    return { config, status, statusText: String(status), headers: new AxiosHeaders(), data };
  }

  function reject(status: number, data: unknown): never {
    throw new AxiosError(
      "درخواست پذیرفته نشد.",
      AxiosError.ERR_BAD_REQUEST,
      config,
      undefined,
      response(status, data),
    );
  }

  if (config.method === "post" && path === "/tags") {
    const tag: CreateTagRequest = payload;
    if (tag.slug === "duplicate") reject(422, { slug: ["این شناسه قبلاً ثبت شده است."] });
  } else if ((config.method === "post" && path === "/projects") || projectId) {
    const project: ProjectUpsertRequest = payload;
    if (project.title.includes("تکراری"))
      reject(422, { title: ["پروژه‌ای با این نام از قبل وجود دارد."] });
    if (project.title.includes("خطا"))
      reject(400, { non_field_errors: ["در حال حاضر امکان ثبت پروژه جدید وجود ندارد."] });
  } else if (config.method === "post" && path === "/team-invites") {
    const invite: TeamInviteRequest = payload;
    const members = Object.fromEntries(
      invite.members.flatMap((member, index) =>
        member.email === "taken@example.com"
          ? [[index, { email: ["این کاربر قبلاً عضو تیم است."] }]]
          : [],
      ),
    );
    if (Object.keys(members).length) reject(422, { members });
  } else {
    reject(404, { detail: "این مسیر پیدا نشد." });
  }

  return response(projectId ? 200 : 201, {
    ...payload,
    id: projectId ? decodeURIComponent(projectId) : String(++nextId),
  });
};
