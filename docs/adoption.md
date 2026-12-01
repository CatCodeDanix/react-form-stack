# Adopt a form in another project

Choose `main` for React Hook Form or `tanstack-form` for TanStack Form. The branch changes how fields, submission state, and errors bind to the form library. The OpenAPI contract, generated Axios and TanStack Query clients, Zod schemas, and Base UI components follow the same flow on both branches.

## Follow a tag submission

1. The [OpenAPI contract](../openapi/spec.json) defines `POST /tags` with operation ID `createTag`. Edit the contract and run `vpr api:generate` after an API change. Commit the contract and generated output together.
2. The [Hey API config](../openapi-ts.config.ts) generates the SDK, request and response types, `zCreateTagRequest`, and `createTagMutation` into [`src/api/generated`](../src/api/generated).
3. The [tag form schema](../src/features/tags/schemas/tag-form.schema.ts) extends the generated request schema with form-specific validation and UI metadata. Keep validation and payload transformations aligned with the API contract.
4. The [tag form hook](../src/features/tags/hooks/use-tag-form.ts) binds validation and submits the parsed request through TanStack Query's generated mutation. It maps server responses back to form state.
5. The [tag form component](../src/features/tags/components/tag-form.tsx) renders fields, errors, and submission state. The [tag stories](../src/features/tags/components/tag-form.stories.tsx) demonstrate the visible behavior.

## Try server errors locally

Fill the remaining fields with valid values before submitting. The [Axios mock](../src/api/mock-adapter.ts) returns these results.

| Form         | Input that triggers an error                | Expected result                       |
| ------------ | ------------------------------------------- | ------------------------------------- |
| Tags         | Slug `duplicate`                            | HTTP 422 at the slug field            |
| Projects     | Title containing `duplicate` or `تکراری`    | HTTP 422 at the title field           |
| Projects     | Title containing `error` or `خطا`           | HTTP 400 in the form alert            |
| Team invites | A member with the email `taken@example.com` | HTTP 422 at that member's email field |

The form error adapter handles HTTP 400 and 422. Use request-field keys with strings or arrays of strings for field errors, and `detail` or `non_field_errors` for form-wide errors. Nested keys map to the corresponding field by index. For example, this response flags the second invite row and shows a form-wide message.

```json
{
  "members": {
    "1": {
      "email": ["این کاربر قبلاً عضو تیم است."]
    }
  },
  "non_field_errors": ["دعوت‌نامه ارسال نشد."]
}
```

Unknown field messages appear in the alert. Failed requests with no usable validation messages get a generic error in the chosen language. If your backend sends a different shape, adapt the error mapper under [`src/lib/form`](../src/lib/form) and add a representative contract test.

## Connect a real backend

1. Update the OpenAPI contract to match your API and set its server base URL. For example, use `/api` for a same-origin proxy when the operation paths are `/tags`, `/projects`, and `/team-invites`. Then run `vpr api:generate`.
2. In [`src/api/axios.ts`](../src/api/axios.ts), replace the demo adapter with your application's Axios transport. [`src/api/hey-api.ts`](../src/api/hey-api.ts) passes that instance to the generated client. For an environment-specific API URL, override `baseURL` in that client configuration. Vite exposes `VITE_*` variables in the browser build, so place only public configuration there.
3. Configure authentication and any required CORS or proxy rules for your backend. Match the validation error shape above or translate it. Keep the mock available for Storybook and browser tests so their interaction stories never submit to the deployed API.
4. Verify a successful submission, a field validation failure, and a form-wide failure against the target backend. Run the local checks and builds before deploying. The app and Storybook produce separate static outputs. If deploying under a URL subpath, configure the corresponding build's base path and check that its assets load there.

## Add a form

Create a feature under [`src/features`](../src/features) and keep its schema, submission hook, component, and stories together. Pick an existing example with the amount of layout control you need. Use the project form for an example of mixing schema-rendered fields with a custom control and the team-invite form for conditional fields and dynamic rows.

Use the existing [theme](../src/index.css), [Base UI registry config](../components.json), and [app provider wiring](../src/App.tsx) as references. Keep the anchored, non-modal Select configuration if you want the page scrollbar to stay in place while the options are open. [Storybook's preview](../.storybook/preview.tsx) adds the same locale provider and its own Query provider. Register new interaction stories in [the browser suite](../src/tests/form-stories.browser.test.tsx) so coverage includes their user flows.

## Support another locale

The [locale provider](../src/lib/i18n/locale-provider.tsx) sets the document's language and direction and passes the direction to Base UI. Add new form copy and number formatting to the [message catalog](../src/lib/i18n/messages.ts), then extend the app's language selector and the Storybook toolbar. Keep keys and choice values stable across languages so switching preserves drafts and sends the same API payload. The demo translates its known validation messages at render time. For a real API, return localized messages or map stable server error codes into your own catalog.
