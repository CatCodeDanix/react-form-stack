import { AxiosError, AxiosHeaders } from "axios";
import { expect, test } from "vite-plus/test";
import { toServerError } from "./to-server-error";

const values = { title: "", members: [{ email: "" }, { email: "" }] };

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
  const errors = toServerError(
    responseError(422, {
      title: ["نام تکراری است."],
      members: [null, { email: ["این ایمیل قبلاً ثبت شده است.", "ایمیل دیگری وارد کنید."] }],
    }),
    values,
  );

  expect(errors).toEqual({
    form: undefined,
    fields: {
      title: "نام تکراری است.",
      "members[1].email": "این ایمیل قبلاً ثبت شده است. ایمیل دیگری وارد کنید.",
    },
  });
});

test("combines non-field and unrecognized messages in the form alert", () => {
  const errors = toServerError(
    responseError(400, {
      title: ["", " "],
      detail: "امکان ذخیره وجود ندارد.",
      non_field_errors: ["دوباره تلاش کنید."],
      unknownField: "اطلاعات کامل نیست.",
    }),
    values,
  );

  expect(errors).toEqual({
    form: "امکان ذخیره وجود ندارد. دوباره تلاش کنید. اطلاعات کامل نیست.",
    fields: {},
  });
});

test.each([new AxiosError("Offline"), new Error("Unexpected"), responseError(500, {})])(
  "uses a Persian fallback for %s",
  (error) => {
    expect(toServerError(error, values)).toEqual({
      form: "خطایی در ارتباط با سرور رخ داد. لطفاً دوباره تلاش کنید.",
      fields: {},
    });
  },
);
