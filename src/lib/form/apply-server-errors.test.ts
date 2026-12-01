import { AxiosError, AxiosHeaders } from "axios";
import type { UseFormReturn } from "react-hook-form";
import { expect, test, vi } from "vite-plus/test";
import { applyServerErrors } from "./apply-server-errors";

const values = { title: "", members: [{ email: "" }, { email: "" }] };

function mapErrors(error: unknown) {
  const setError = vi.fn();
  applyServerErrors(error, {
    getValues: (() => values) as UseFormReturn<typeof values>["getValues"],
    setError,
  });
  return setError.mock.calls;
}

function responseError(status: number, data: unknown) {
  return new AxiosError("Request failed", undefined, undefined, undefined, {
    config: { headers: new AxiosHeaders() },
    data,
    status,
    statusText: String(status),
    headers: {},
  });
}

test("maps validation messages to the correct field and array row", () => {
  const errors = mapErrors(
    responseError(422, {
      title: ["نام تکراری است."],
      members: [null, { email: ["این ایمیل قبلاً ثبت شده است.", "ایمیل دیگری وارد کنید."] }],
    }),
  );

  expect(errors).toEqual([
    ["title", { type: "server", message: "نام تکراری است." }],
    [
      "members.1.email",
      { type: "server", message: "این ایمیل قبلاً ثبت شده است. ایمیل دیگری وارد کنید." },
    ],
  ]);
});

test("combines non-field and unrecognized messages in the form alert", () => {
  const errors = mapErrors(
    responseError(400, {
      title: ["", " "],
      detail: "امکان ذخیره وجود ندارد.",
      non_field_errors: ["دوباره تلاش کنید."],
      unknownField: "اطلاعات کامل نیست.",
    }),
  );

  expect(errors).toEqual([
    [
      "root.serverError",
      { type: "server", message: "امکان ذخیره وجود ندارد. دوباره تلاش کنید. اطلاعات کامل نیست." },
    ],
  ]);
});

test.each([new AxiosError("Offline"), new Error("Unexpected"), responseError(500, {})])(
  "uses a Persian fallback for %s",
  (error) => {
    expect(mapErrors(error)).toEqual([
      [
        "root.serverError",
        {
          type: "server",
          message: "خطایی در ارتباط با سرور رخ داد. لطفاً دوباره تلاش کنید.",
        },
      ],
    ]);
  },
);
