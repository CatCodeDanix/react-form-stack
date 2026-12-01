import { createFormHook } from "@tanstack/react-form";
import { fieldContext, formContext } from "./form-context";
import { FormSelectField } from "./fields/form-select-field";
import { FormSwitchField } from "./fields/form-switch-field";
import { FormTextField } from "./fields/form-text-field";
import { FormTextareaField } from "./fields/form-textarea-field";

const fieldComponents = {
  Text: FormTextField,
  Textarea: FormTextareaField,
  Select: FormSelectField,
  Switch: FormSwitchField,
};

export type FormFieldComponents = typeof fieldComponents;

export const { useAppForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents,
  formComponents: {},
});
