<!-- Generated from src/project/ in neofloai/atoms. Edit it there, not here. -->

# Working in this project

This is a Neoflo Atoms React app: Vite, TypeScript, React Router, TanStack Query, oxlint and oxfmt, with UI from `@neofloai/atoms`. Every Atoms app is laid out the same way, so anyone who has worked in one can work in any of them.

**These rules are not suggestions.** If you are an AI agent, follow every one of them exactly, on every change, without being reminded. When a request cannot be met without breaking one, stop and say which rule and why rather than working around it.

## Layout

```
src/
├── main.tsx              Mounts <App />. Nothing else goes here.
├── app/                  Composition root: wiring, never features.
│   ├── App.tsx
│   ├── providers/        NeofloThemeProvider, QueryClient, Snackbar.
│   ├── router/           Route table. Every page is lazy-loaded.
│   ├── layout/           The shell: rail, bar, <Outlet />, nav rows, account.
│   └── errors/           Route error boundary.
├── pages/                One folder per route. Thin: composes features.
│   └── <route>/<Route>Page.tsx
├── features/             One folder per business capability.
│   └── <feature>/        See the slice shape below.
├── shared/               Domain-free building blocks.
│   ├── api/              httpClient, mockResponse.
│   ├── config/           env.ts (every env var), paths.ts (every route).
│   ├── lib/              Pure helpers: formatting, dates, maths.
│   ├── ui/               Compositions of Atoms used by 2+ pages.
│   └── hooks/            Domain-free hooks (useDebounce, …).
└── test/                 Test setup and renderWithProviders.
```

A feature is always the same shape:

```
features/<feature>/
├── index.ts              The public API. The only file outside code imports.
├── model/                Types and pure functions. No React, no fetching.
├── api/                  <feature>Api.ts (transport) and <feature>Queries.ts
│                         (query keys + TanStack Query hooks).
├── mocks/                Sample data in the API's exact shape. Read only by api/.
├── components/           The feature's UI, built from Atoms components.
└── hooks/                Feature hooks that are not queries (optional).
```

`features/invoices` is the worked example. Copy its shape for every new feature.

## Layers

Each layer imports only from the layers below it. oxlint fails the build on anything else.

| Layer | Owns | May import |
| --- | --- | --- |
| `src/app` | Providers, the router, the shell and the error boundary — the wiring that turns pages into an app. | `pages`, `features`, `shared` |
| `src/pages` | One component per route that lays out the screen and composes features. No business logic. | `features`, `shared` |
| `src/features` | A business capability end to end: its types, its API calls, its queries, its mocks and its UI. | `shared` |
| `src/shared` | Code with no domain knowledge: the HTTP client, config, formatting, and Atoms compositions used by more than one page. | nothing |

## Rules

### Structure

1. **Put every file in one of the four layers — `app`, `pages`, `features`, `shared` — in the folder this document names for it. Do not create new top-level folders under `src/` (no `src/components`, `src/utils`, `src/helpers`, `src/services`, `src/store`).**
   A second place for the same kind of code is how two engineers end up writing the same thing twice. One answer to "where does this go" is what keeps a codebase navigable at fifty features.
2. **Import only downwards: `app → pages → features → shared`. `shared` imports no layer; a feature imports only `shared`; a page imports features and `shared`.**
   Dependencies that point one way can be reasoned about, tested and deleted one layer at a time. A single upward import makes the bottom layer depend on everything above it. *Checked by oxlint.*
3. **Features never import other features. When two features need each other, compose them in a page; when they need the same code, move it to `shared` if it has no domain knowledge.**
   Features that import each other stop being separable — a change to one is a change to all of them, and none can be removed or rewritten alone. *Checked by oxlint.*
4. **Import a feature only through its `index.ts` (`@/features/invoices`), never a file inside it. Export from `index.ts` only what a page needs.**
   The index is the feature's contract. Everything behind it can be reorganised without breaking a caller — and because `package.json` declares the app free of side effects, a page that imports one hook from the index does not bundle the feature's table along with it. *Checked by oxlint.*
5. **Inside a feature, use relative imports (`../model/invoice`). Across folders, use the `@/` alias. Never `../../`.**
   The alias says which layer an import comes from at a glance, and it survives a file moving one folder deeper. *Checked by oxlint.*
6. **Keep `shared` free of business words. If code names an invoice, a vendor or a user role, it belongs to a feature.**
   `shared` is imported by everything, so domain logic there leaks into every feature and is owned by none of them.
7. **Promote code to `shared` on its second user, not its first. Until then it stays in the feature that has it.**
   An abstraction with one caller is a guess about the second. Waiting costs one copy; guessing wrong costs a refactor across every caller.

### Pages and routing

1. **One folder per route under `pages/`, one `<Name>Page.tsx` in it, registered in `app/router/router.tsx` with `lazy`. Pages do not import each other.**
   Lazy routes keep the first load paying only for the first page. Pages importing pages is how a route ends up bundling three others. *Checked by oxlint.*
2. **Pages compose: they call feature hooks and pass the data to feature components. A page holds no fetch, no business rule and no data transformation.**
   Logic in a page cannot be reused by the next page that needs it, and is tested only through a full screen render.
3. **Every route path lives in `shared/config/paths.ts`. Link and navigate with `paths.x`, never a string literal.**
   Renaming a route is then one edit, and a typo is a type error rather than a 404 found in a demo.

### Data

1. **Server state goes through TanStack Query: transport functions in `features/<f>/api/<f>Api.ts`, query keys and hooks in `features/<f>/api/<f>Queries.ts`. Components never call `fetch` or the HTTP client directly.**
   One cache gives every screen loading, error, retry, deduplication and invalidation for free. A component that fetches for itself gets none of it and duplicates the request the next one makes.
2. **All HTTP goes through `shared/api/httpClient.ts`. Do not add axios, ky or a second client.**
   Auth headers, base URLs and error shapes then change in one file. *Checked by oxlint.*
3. **Build query keys from the feature's key factory (`invoiceKeys.list()`), always prefixed with the feature name.**
   Invalidating `invoiceKeys.all` then refreshes exactly what the feature cached and nothing else.
4. **Sample data lives in `features/<f>/mocks/`, in the exact shape the API returns, and only the feature's `api/` folder reads it, behind `env.useMocks`.**
   Swapping to the real endpoint is then one file in `api/`, and no component knows the data was ever fake.
5. **UI state lives in React state, or in the URL (`useSearchParams`) when it should survive a reload or be shareable — filters, tabs, the selected row. Never `localStorage` or `sessionStorage` for app data. Do not add Redux, Zustand, Jotai or any global store unless the user asks for one.**
   With server state in the query cache, what is left is almost always local. A global store added "for later" becomes the place everything goes, and a stored value read back at the wrong moment looks like a bug in the design. *Checked by oxlint.*
6. **Read environment variables only from `shared/config/env.ts`. A new variable is declared in three places: `env.ts`, `src/vite-env.d.ts` and `.env.example`. Never put a secret in a `VITE_` variable.**
   Every `VITE_` variable ships to the browser. One file that reads them all is the list of what a deploy needs.

### UI and Atoms

1. **Build UI only from `@neofloai/atoms`, `@neofloai/atoms/icons`, `@neofloai/atoms/tokens` and `@neofloai/atoms/theme` — and a chat from `@neofloai/atoms/chat` and its `/core`, `/charts` and `/mock` subpaths. Never import `@mui/*`, `@emotion/*` or `@neofloai/atoms/dist/*`, and do not add another UI kit or CSS framework (Tailwind, styled-components, CSS modules for components).**
   MUI resolves because Atoms ships it, and importing it silently bypasses the design system. A second styling system means two ways to draw every control. *Checked by oxlint.*
2. **Before composing a screen call the Atoms MCP `get_pattern`; before using a component call `get_component`; before writing any colour, spacing, radius or type value call `get_tokens`. Never hardcode a hex or pixel value a token carries.**
   A pattern carries an arrangement that has already been reviewed, and a component's Related section says when a different one is right. Hardcoded values stop following the theme, including dark mode.
3. **Use Atoms components unmodified. No `sx` selector reaching inside a component (`& .MuiButton-…`), no wrapper that overrides its styles. When a design needs a variant Atoms lacks, use the closest one and report the gap.**
   A local override stops tracking the design system the day it is written, and every project ends up with a different button.
4. **`NeofloThemeProvider` is mounted once, in `app/providers/AppProviders.tsx`. Never call `createTheme` or mount a second theme provider.**
   Two providers fight, and the inner one silently wins for everything inside it.
5. **A component used by two or more pages and free of business words goes in `shared/ui/`; anything else stays in its feature's `components/`.**
   Same rule as `shared` itself — reuse is earned by the second caller.

### Code

1. **Named exports only, no default exports (config files excepted).**
   A named export is the same name at every import site, so search and rename find all of them. *Checked by oxlint.*
2. **TypeScript stays strict. No `any`, no non-null `!`, no `@ts-ignore` or `@ts-expect-error`, no `as` cast to silence an error. Records are typed in the feature's `model/`.**
   Each escape hatch is a place the compiler stops checking — and the place the next bug comes from. *Checked by oxlint.*
3. **A module does nothing when it is imported: only declarations at the top level — no registration, no global mutation, no code that runs for its effect. The one exception is a `.css` import. Anything that must run at startup goes in `main.tsx` or `app/providers/`.**
   `package.json` declares `"sideEffects": ["**/*.css"]` so the bundler can drop every export a page does not use. A module that runs code on import would be dropped along with it, and the bug would only show in the production build.
4. **Name files by what they export: components `PascalCase.tsx` with one component per file, hooks `useThing.ts`, everything else `camelCase.ts`. Tests sit next to the file as `<file>.test.ts(x)`.**
   The file name is then the import name, and a test is found by looking next to what it tests.
5. **Every feature ships with tests for its `model/` logic; a page with real behaviour gets a render test using `renderWithProviders`.**
   Model functions are pure, so their tests are cheap and never flaky. They are the ones that catch a wrong total before a customer does.
6. **Do not add a dependency without asking. Never a second router, data-fetching library, state library, HTTP client, date library or UI kit.**
   Every dependency is code you now maintain. Two of the same kind means every engineer has to learn both.

### Client review

1. **Review mode reaches the app only through `atomsReview()` in `vite.config.ts`. Never import `@neofloai/atoms/review` from `src/`.**
   The plugin adds review mode to review builds only, and fails any other build that contains it. An import in `src/` would put it in every build, production included. *Checked by oxlint.*
2. **Deploy a review build only where a client reviews it: a demo URL or a preview deployment. Production is built with `npm run build`.**
   The build decides, not the running app. A production build has no review code at all; a review build on a production URL would show real users the Review button.

### Before calling it done

1. **Run `npm run check` (typecheck, lint, format check, tests) and `npm run build`. Both must pass before reporting the work as finished.**
   A change that only works in the dev server has not been checked by anything the CI will run. *Checked by npm run check.*
2. **Never weaken a check to make it pass: do not disable or downgrade a lint rule, add an `oxlint-disable` comment, loosen `tsconfig`, or edit `.oxlintrc.json`, `tsconfig*.json`, `vite.config.ts` or `AGENTS.md` unless the user asked for that change.**
   These files are the architecture. An agent that edits them to get to green has removed the rule rather than followed it.
3. **Report what was built, how to see it (`npm run dev`, then the route), and which interactions are real and which run on mock data.**
   A demo whose limits go unsaid gets presented as though it has none.

## Recipes

### Add a page

1. Add its path to `shared/config/paths.ts`.
2. Create `pages/<route>/<Route>Page.tsx` exporting `<Route>Page`.
3. Register it in `app/router/router.tsx` with `lazy`.
4. If it belongs in the rail, add a row to `app/layout/navigation.ts`. If it belongs in the account menu (settings, billing), point that row at it in `app/layout/AppLayout.tsx`.

### Add a feature

1. Create `features/<feature>/` with `model/`, `api/`, `mocks/`, `components/` and `index.ts`, following `features/invoices`.
2. Type the records in `model/` first, then the mock data in that shape.
3. Write the transport in `api/<feature>Api.ts` with the `env.useMocks` branch, then the key factory and hooks in `api/<feature>Queries.ts`.
4. Export from `index.ts` only what a page will use, and add a test for the `model/` logic.

### Connect a real API

1. Set `VITE_API_URL` in `.env.local` and `VITE_USE_MOCKS=false`.
2. Point the feature's `api/<feature>Api.ts` at the endpoint. Nothing outside `api/` changes.
3. If the response shape differs from the mock, fix the type in `model/` and let the compiler list every place that has to change.

### Change data after a mutation

1. Add the mutation to `api/<feature>Queries.ts` with `useMutation`.
2. In `onSuccess`, invalidate with the feature's key factory — `queryClient.invalidateQueries({ queryKey: invoiceKeys.all })`.

### Get feedback from a client

1. Build with `npm run build:review` and deploy it to a demo URL. On Vercel or Netlify, set `ATOMS_REVIEW=on` for Preview deployments only, so every preview is a review link and production never is.
2. Send the link. The client clicks Review (bottom right, or Shift+R), draws round what they mean, writes what they want and saves. Their notes stay in their browser until they export.
3. They export a PDF report for their own team and a `.zip` for you. `?review=off` on the URL hides the Review button for a screen-share.

### Work through a review export

1. Unzip the export at the project root, outside `src/`: it is input, not code. Its `REVIEW.md` lists every item with its page, its element and its screenshot, and says how to work through them.
2. Work one item at a time, Must have first. Find each element from its route, its component names and the text in quotes; the selector is a hint, not something to search for. Open the item's screenshot to see what was drawn.
3. A Wording item changes that text and nothing else. A Question is answered under the item, not in code. Never change anything listed under Keep. If an item cannot be found or contradicts another, list it and stop.
4. Tick each item's box as it is done. Then run `npm run check` and `npm run build`, and deploy a new review build so the client can check the changes.

## Commands

| Command | Does |
| --- | --- |
| `npm run dev` | Dev server on http://localhost:5173. |
| `npm run check` | Typecheck, oxlint, oxfmt check and tests — what CI runs. |
| `npm run build` | Production build into `dist/`. |
| `npm run lint:fix` | Apply oxlint's safe fixes. |
| `npm run format` | Format everything with oxfmt. |
| `npm test` | Vitest in watch mode. |
| `npm run dev:review` | Dev server with review mode on, to try it before sending a demo. |
| `npm run build:review` | Review build into `dist/`: the app plus review mode. For a demo URL, never production. |
