import { expect, test } from "vite-plus/test";
import { z } from "zod";
import { numberFromInput, requiredText } from "./zod-helpers";

test("keeps an empty numeric input distinct from zero", () => {
  expect(numberFromInput("")).toBe("");
  expect(numberFromInput("0")).toBe(0);
  expect(numberFromInput("-2.5")).toBe(-2.5);
});

test("trims text and enforces the source schema's minimum", () => {
  const error = "حداقل سه نویسه وارد کنید.";
  const schema = requiredText(z.string().min(3), error);

  expect(schema.parse("  پروژه  ")).toBe("پروژه");
  expect(schema.safeParse("  الف  ").success).toBe(true);
  expect(schema.safeParse("  اب ").error?.issues[0]?.message).toBe(error);
});
