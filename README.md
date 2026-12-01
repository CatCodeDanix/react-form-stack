# form-stack

This is the TanStack Form variant. The local `main` branch contains the React Hook Form baseline.

Three Persian RTL form demos use shadcn/ui with Base UI and share the same OpenAPI contract and local Axios mock. You can run the app and Storybook independently.

## Form approaches

Each form shows its approach in the app and in Storybook.

| Form         | Approach                                                                       |
| ------------ | ------------------------------------------------------------------------------ |
| Tags         | Tier 1. Every field is rendered from the Zod schema.                           |
| Projects     | Tier 2. The schema renders most fields and a custom slider handles the budget. |
| Team invites | Tier 3. JSX defines the fields, member rows, and conditional welcome note.     |

## Run locally

Use Node.js 24 LTS (24.11 or later) and [Vite+](https://viteplus.dev/guide/). Vite+ uses the pnpm version declared in [package.json](./package.json).

```sh
vp install --frozen-lockfile
vpr storybook
```

Storybook opens at [http://localhost:6006](http://localhost:6006). Under **فرم‌ها**, open the tag, project, or team invite stories. The interaction stories run their steps when opened.

| Command               | Purpose                                                                         |
| --------------------- | ------------------------------------------------------------------------------- |
| `vp dev`              | Start the Vite+ app on port 5173 by default                                     |
| `vpr storybook`       | Start Storybook on port 6006 by default                                         |
| `vp check`            | Check formatting, lint, and types                                               |
| `vp build`            | Build the app into `dist/`                                                      |
| `vpr build-storybook` | Build Storybook into `storybook-static/`                                        |
| `vpr api:generate`    | Regenerate the client and schemas from [openapi/spec.json](./openapi/spec.json) |

Storybook's framework and story discovery are set in [.storybook/main.ts](./.storybook/main.ts). Its Persian RTL and Query providers are in [.storybook/preview.tsx](./.storybook/preview.tsx). Each form's stories live next to its component under [src/features](./src/features).

## Checks and tests

`vp check` runs Oxfmt and type-aware Oxlint. The Vite+ pre-commit hook runs `vp staged` to check and format staged files. Dependency installation configures the dispatcher in a Git checkout. Use Git 2.32 or later for staged checks. Use `vp hooks status` to check the dispatcher or `vp hooks enable` to install it explicitly.

```sh
vp exec playwright install chromium
vp test
vpr test:coverage
```

`vp test` runs the unit and API contract tests in Node and reuses all seven Storybook interactions in Chromium. It also checks the app switcher and Select layout. Use `vp test --project unit` to run the Node suite by itself. The coverage command writes an HTML report to `coverage/index.html` and measures authored TypeScript and React source, excluding generated clients and test files. It requires at least 90% line and statement coverage and 85% branch and function coverage.

## Form state

TanStack Form provides typed field bindings, validation state, and invite rows. The app validates with the generated Zod schemas and parses their output before sending it through the existing Axios and TanStack Query mutations. Submission errors map to the form alert or to a specific field such as `members[1].email`.

## UI components

[components.json](./components.json) selects the Base UI Nova style and enables RTL. The form selects use an anchored, non-modal popup so opening the option list keeps the page scrollbar in place.

## Toolchain compatibility

Storybook 10.6.9 declares an optional `vite-plus` peer range of `^0.1.15 || ^0.2.0`. pnpm reports a mismatch with Vite+ 1.8.0. Storybook development and production builds were verified with these installed versions.

TypeScript 5.9.3 supplies the compiler API used by the pinned Hey API generator. The generated files in `src/api/generated/` can be regenerated from the contract.
