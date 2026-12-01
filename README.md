# react-form-stack

A React reference for forms in English (LTR) and Persian (RTL). The examples use shadcn/ui with Base UI and an OpenAPI contract that Hey API turns into TypeScript types, an Axios client, TanStack Query mutations, and Zod schemas.

| Branch          | Form library    |
| --------------- | --------------- |
| `main`          | React Hook Form |
| `tanstack-form` | TanStack Form   |

Both branches demonstrate the same forms, API responses, and UI. Clone the repo using GitHub's **Code** menu. To try the alternate version, run `git switch tanstack-form` and reinstall dependencies.

## Run locally

Use Node.js 24 LTS (24.11 or later) and [Vite+](https://viteplus.dev/guide/). Vite+ uses the pnpm version declared in [package.json](./package.json).

```sh
vp install --frozen-lockfile
vp dev
```

Open the app at [localhost:5173](http://localhost:5173). Run `vpr storybook` to open [Storybook at localhost:6006](http://localhost:6006). Use the language button in the app header or the **Language** toolbar in Storybook. English is the default, and the app remembers your selection. The Storybook examples are under **Forms**. Interaction stories run automatically when opened. Both surfaces use a local Axios mock, so they work without a backend or credentials.

## Form approaches

| Form         | Approach                                                                       |
| ------------ | ------------------------------------------------------------------------------ |
| Tags         | Tier 1. The Zod schema renders every field.                                    |
| Projects     | Tier 2. The schema renders most fields and a custom slider handles the budget. |
| Team invites | Tier 3. JSX defines the fields, member rows, and conditional welcome note.     |

See the [adoption guide](./docs/adoption.md) to trace a submission, try validation failures, connect a backend, or add a form.

## Checks and builds

| Command                               | Purpose                                                                            |
| ------------------------------------- | ---------------------------------------------------------------------------------- |
| `vp check`                            | Run Oxfmt and type-aware Oxlint                                                    |
| `vp exec tsc -b`                      | Type-check the app and tooling                                                     |
| `vp exec playwright install chromium` | Install Chromium for the browser suite                                             |
| `vp test`                             | Run the Node and Chromium suites during development                                |
| `vp test --project unit`              | Run the Node suite without starting Chromium                                       |
| `vpr test:coverage`                   | Run both suites once and write the report to `coverage/index.html`                 |
| `vpr api:generate`                    | Regenerate the client and schemas from [the OpenAPI contract](./openapi/spec.json) |
| `vp build`                            | Build the app into `dist/`                                                         |
| `vpr build-storybook`                 | Build Storybook into `storybook-static/`                                           |

The browser suite runs the Storybook interactions in both languages and checks app navigation, language switching, and Select layout. Coverage measures authored TypeScript and React source and excludes generated code, stories, and tests. The thresholds are 90% for lines and statements and 85% for branches and functions. [GitHub Actions](./.github/workflows/ci.yml) runs the checks, coverage, API regeneration check, and both builds for pushes and pull requests on either branch.

Dependency installation sets up the Vite+ pre-commit dispatcher in Git checkouts. The hook uses `vp staged` to format and check staged files. Use Git 2.32 or later. Run `vp hooks status` to inspect the dispatcher or `vp hooks enable` to install it explicitly.

Storybook 10.6.9 declares an optional Vite+ peer range of `^0.1.15 || ^0.2.0`, so the install warns about Vite+ 1.8.0. Both Storybook development and static builds work with these pinned versions. TypeScript 5.9.3 supplies the compiler API used by the pinned Hey API generator.

## License

[MIT](./LICENSE). The license includes notices for the shadcn/ui source, Vite scaffold, and Hey API generated runtime. Installed dependencies retain their own licenses.
