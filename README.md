# Hybrid Feature-Based Modular Frontend Architecture

A Next.js App Router starter for teams building dashboards and other data-driven applications. **Features own business behavior. Shared folders provide the tools those features use.** For example, a change to the rules for creating a user starts in `src/features/users`. A change to how every dialog closes starts in `src/components/ui/Modal`.

[Quick start](#quick-start) · [Project map](#project-map) · [Users walkthrough](#users-walkthrough) · [Component catalog](#component-catalog) · [State and providers](#state-and-providers) · [API setup](#api-setup) · [Add a feature](#add-a-feature) · [Testing](#testing)

![The App Router composes Auth, Users and Dashboard. Features use shared UI, contracts and infrastructure.](docs/images/architecture.svg)

The arrows show which direction dependencies travel. Routes can also use shared code directly. Each feature chooses the shared tools it needs. The Users service, for example, calls the HTTP client directly.

## Quick start

Use **Node.js 24.15 or newer in the 24.x line** and npm. The application and tests were verified with Node.js 24.19 and npm 11. Run these commands in the directory containing `package.json`.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The included demo runs with no environment file, API key, database or separate backend.

1. **Trace a read.** On [the dashboard](http://localhost:3000/dashboard), select **Query hook** and follow **Next step** through the service, HTTP client and Route Handler. Each step shows its file and a code excerpt.
2. **Explore the result.** Choose **Open users**. Search for `Amara`, choose **Admin**, then reload. The URL preserves the filters. To start with a populated filter, visit [the Editors view](http://localhost:3000/users?role=Editor).
3. **Trace a write.** Clear the filters and choose **Create user**. Try `amara@example.com` to see duplicate handling. Use a new sample email to see the row appear. Refresh the tab to verify it persists.
4. **Inspect shared state.** Toggle the theme, navigate between pages and choose a demo profile from the header.

> **Demo scope** — The directory starts with 12 sample users. New rows live in the current tab’s session storage. The server validates a creation request and returns a record. The demo sends no invitations. The profile picker changes the displayed name only. All routes are public.

![The interactive architecture explorer with a six-step request flow beside the source path and code excerpt](docs/images/explorer.png)

### Technology choices

| Concern               | In this starter                                                              | Where to look                                                                                 |
| --------------------- | ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Routing and rendering | Next.js 16 App Router, React 19, React Compiler                              | [Next configuration](next.config.ts)                                                          |
| Type checking         | TypeScript 5, strict mode, `@/*` resolves to `src/*`                         | [TypeScript configuration](tsconfig.json)                                                     |
| Styling               | Tailwind CSS 4, CSS Modules, theme variables, local Geist font, Lucide icons | [Global stylesheet](src/app/globals.css)                                                      |
| HTTP and caching      | Fetch, TanStack Query 5                                                      | [HTTP client](src/lib/api/client.ts) · [Query defaults](src/lib/integrations/query-client.ts) |
| Client UI state       | Zustand 5 and React Context                                                  | [App store](src/store/app.store.ts)                                                           |
| Forms and validation  | React Hook Form, Zod 4, Zod resolver                                         | [User form](src/features/users/components/UserForm.tsx)                                       |
| Quality               | ESLint, Prettier, Vitest, React Testing Library, Playwright                  | [Scripts and packages](package.json) · [Exact versions](package-lock.json)                    |

## Project map

![Next.js project structure showing the responsibilities of each main folder in src](docs/images/project-structure.png)

```text
next-architecture/
├── docs/images/                     Architecture diagrams and app screenshots
├── public/                          URL-addressable files, images, icons and fonts
├── src/
│   ├── app/                         Routing, layouts, metadata and HTTP entry points
│   │   ├── (auth)/                  Standalone layout for /login
│   │   ├── (dashboard)/             Shared shell for /dashboard and /users
│   │   ├── api/users/route.ts       Demo GET and POST handlers
│   │   ├── layout.tsx               HTML, metadata and application providers
│   │   ├── page.tsx                 Redirect to /dashboard
│   │   ├── loading.tsx              Pending route fallback
│   │   ├── error.tsx                Unexpected render failures and retry
│   │   ├── not-found.tsx            Missing pages
│   │   └── globals.css              Global CSS entry point
│   ├── features/                    Business modules and their public exports
│   ├── components/                  Reusable UI, layout, common, feedback and forms
│   ├── lib/                         HTTP, storage and library adapters
│   ├── services/                    Operations shared by multiple features
│   ├── hooks/                       General React behavior
│   ├── store/                       Shared client state
│   ├── providers/                   Store, theme, profile and query lifetimes
│   ├── config/                      App, API, environment and navigation settings
│   ├── constants/                   Fixed routes, roles, statuses and page size
│   ├── types/                       Shared TypeScript definitions
│   ├── schemas/                     Runtime validation shared across domains
│   ├── utils/                       Pure formatting and transformation helpers
│   ├── assets/                      Build-time imports for images, icons and illustrations
│   └── styles/                      Tokens, typography, motion and themes
├── tests/                           unit, integration, e2e, fixtures and mocks
├── .env.example                     Optional public API setting
├── .gitignore                       Local environment, generated output and reports
├── .prettierrc                      Formatting rules
├── eslint.config.mjs                Next.js checks and import boundaries
├── next.config.ts                   Framework and bundler options
├── playwright.config.ts             Browser tests and isolated dev server
├── vitest.config.mts                Test discovery and source alias
├── tsconfig.json                    Compiler options
├── package.json                     Dependencies and commands
├── package-lock.json                Reproducible npm installation
└── README.md                        This guide
```

**Implemented features** include [Auth](src/features/auth/index.ts) for the demo profile, [Dashboard](src/features/dashboard/index.ts) for the explorer and [Users](src/features/users/index.ts) for the directory. The suggested `projects`, `roles`, `permissions`, `notifications` and `settings` folders are reserved for future capabilities. They have no screens or endpoints yet. Git omits empty directories, so create the relevant one when you add its first file.

### Where a change belongs

| Change                              | Start here                                                                                    | Reason                                                                                                    |
| ----------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Add a user field                    | [User schema](src/features/users/schemas/user.schema.ts)                                      | Request and response types derive from the schema. Update the form, fixtures, handler and table together. |
| Change a field used by every form   | [FormField](src/components/forms/FormField/index.tsx)                                         | The label, spacing and error presentation are shared.                                                     |
| Adjust directory search             | [User helpers](src/features/users/utils/user.utils.ts)                                        | Matching names and emails is a directory rule.                                                            |
| Change the default page size        | [Pagination constants](src/constants/pagination.constants.ts)                                 | The pagination hook reads the shared page size.                                                           |
| Add a navigation item               | [Routes](src/constants/routes.constants.ts) and [navigation](src/config/navigation.config.ts) | Both desktop and mobile navigation use this list.                                                         |
| Set a header for every JSON request | [Request headers](src/lib/api/interceptors.ts)                                                | Each service passes through the central client.                                                           |
| Change theme colors                 | [Light](src/styles/themes/light.css) and [dark](src/styles/themes/dark.css)                   | Both themes expose the same token names.                                                                  |

## Routes and rendering

| Browser path | Entry point                                                 | Responsibility                                                    |
| ------------ | ----------------------------------------------------------- | ----------------------------------------------------------------- |
| `/`          | [Root page](src/app/page.tsx)                               | Redirect to the architecture explorer.                            |
| `/dashboard` | [Dashboard route](<src/app/(dashboard)/dashboard/page.tsx>) | Render the explorer in the application shell.                     |
| `/users`     | [Users route](<src/app/(dashboard)/users/page.tsx>)         | Export page metadata and render the public `UsersPage` component. |
| `/login`     | [Profile route](<src/app/(auth)/login/page.tsx>)            | Render the demo profile form in the standalone layout.            |
| `/api/users` | [Users handler](src/app/api/users/route.ts)                 | Read seed data and validate create requests.                      |

Parenthesized folders group pages under layouts and disappear from the URL. For example, both `/users` and `/dashboard` share [the dashboard layout](<src/app/(dashboard)/layout.tsx>). The group name grants no permissions. [Next.js project structure](https://nextjs.org/docs/app/getting-started/project-structure)

Keep route files small. This is the complete Users page entry point.

```tsx
import { UsersPage } from "@/features/users";

export const metadata = { title: "Users" };

export default function Page() {
  return <UsersPage />;
}
```

- Start with a Server Component for a route, layout or read-only view. Use the server for route-specific data, metadata and operations requiring private credentials.
- Put `"use client"` on the boundary that needs hooks, browser APIs or event handlers. The explorer keeps its page on the server and delegates the interactive diagram to [RequestFlow](src/features/dashboard/components/RequestFlow.tsx).
- Pass serializable values across the server-to-client boundary. Keep browser storage inside client-side operations. Mark server entry points with `import "server-only"`. [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- The directory uses `useSearchParams` inside a Suspense boundary. Its skeleton covers the initial client render and the query’s pending state. `app/loading.tsx` handles route-level loading. `app/error.tsx` handles unexpected render failures. Expected failures such as duplicate email addresses belong beside the form.

## Users walkthrough

Open [the Users module](src/features/users). This is the most complete feature and the reference for introducing a new business area.

```text
src/features/users/
├── components/
│   ├── UserTable.tsx           Present user rows and status badges
│   ├── UserForm.tsx            Register fields and display validation messages
│   └── CreateUserModal.tsx     Connect the dialog to the create mutation
├── containers/UsersPage.tsx    Coordinate the query, URL, table, dialog and toast
├── hooks/useUsers.ts           Expose list and create hooks to React
├── services/user.service.ts    Perform operations and validate API results
├── schemas/user.schema.ts      Describe accepted input and response shapes
├── types/user.types.ts         Infer User and CreateUserRequest from Zod
├── constants/user.constants.ts Define the query key and endpoint path
├── utils/user.utils.ts         Filter by name, email and role
├── store/user.store.ts         Read and write tab-local demo records
├── server/demo-users.ts        Supply the seed records
├── server.ts                   Export server-only data and creation logic
└── index.ts                    Export the public UI
```

### Reading users

![Read flow from the Users route to the query hook, through the service and HTTP client, then back through response validation and the cache to the table](docs/images/users-flow.svg)

1. The [container](src/features/users/containers/UsersPage.tsx) calls `useUsers()` and reads the URL. It renders a skeleton, retry action, filtered results or an empty state.
2. The [hook](src/features/users/hooks/useUsers.ts) asks TanStack Query for `["users", "list"]`. When a fetch runs, the hook forwards its cancellation signal.
3. The [service](src/features/users/services/user.service.ts) requests `/users`. The [client](src/lib/api/client.ts) prefixes the configured base URL, applies the JSON headers, calls `fetch` and returns `unknown`. A non-success response becomes an [ApiError](src/lib/api/error-handler.ts).
4. The [demo handler](src/app/api/users/route.ts) responds with sample records. The service parses them with Zod. In demo mode it prepends the records from [session storage](src/features/users/store/user.store.ts).
5. The query cache holds the resulting list. `filterUsers` matches the name or email and the exact role. `usePagination` slices the filtered list into pages of six. [UserTable](src/features/users/components/UserTable.tsx) renders only the current page.

```ts
export async function listUsers(signal?: AbortSignal) {
  const data = await request(USERS_ENDPOINT, { signal });
  const users = userListSchema.parse(data);
  return IS_DEMO ? [...readDemoUsers(), ...users] : users;
}
```

The directory filters locally because the example is small. For a large backend, pass `q`, `role`, `page` and `pageSize` to the service, include all four in the query key, validate the returned page and render its rows directly. Let the server supply the total. Applying a second local slice would drop valid rows.

### Creating a user

```mermaid
sequenceDiagram
    actor Developer
    participant Form as UserForm
    participant Hook as useCreateUser
    participant Service as user.service
    participant API as POST /api/users
    participant Cache as Query cache

    Developer->>Form: Submit name, email and role
    Form->>Form: Validate with createUserSchema
    Form->>Hook: Submit valid input through the modal
    Hook->>Service: createUser(input)
    Service->>API: Send JSON through the HTTP client
    API->>API: Validate input and check seed emails
    alt Invalid request or duplicate seed email
        API-->>Service: 400 or 409 with message
        Service-->>Hook: ApiError
        Hook-->>Form: Keep dialog open and show the error
    else Accepted record
        API-->>Service: 201 with new user
        Service->>Service: Parse response and check tab duplicates
        Service->>Service: Save accepted record in demo session
        Service-->>Hook: Return user
        Hook->>Cache: Invalidate users list and refetch
        Hook-->>Form: Close dialog, clear filters and show toast
    end
```

The form and Route Handler both validate input. The server generates the ID and assigns `Invited`. If a tab already has that email, the demo store rejects the second write before saving it. A real API should enforce uniqueness at the database boundary so concurrent writes from separate clients cannot create duplicates.

![Users directory in dark mode with search, role filtering, status labels and pagination](docs/images/directory.png)

## Component catalog

Keep a component in its feature while its props, actions or labels express business rules. Promote it when another feature can use the same behavior through a general interface. For example, `Modal` knows about focus, cancellation and its title. `CreateUserModal` knows when to call `createUser`.

| Group                                  | Components                                 | When to use them                                                                                                                             |
| -------------------------------------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| [UI](src/components/ui)                | `Button`, `Input`, `Select`                | Use native controls with consistent spacing and focus styles. `Button` defaults to `type="button"`. Set `type="submit"` for a submit action. |
| [UI](src/components/ui)                | `Modal`, `Table`, `Badge`                  | Mount a native dialog while open, provide table headings and an accessible name, and pair badge color with a text label.                     |
| [Layout](src/components/layout)        | `AppShell`, `Header`, `Sidebar`, `Footer`  | Wrap dashboard routes, show active links, expose mobile navigation and display the architecture name.                                        |
| [Common](src/components/common)        | `SearchBar`, `Pagination`, `ThemeToggle`   | Pass values and callbacks to search and pagination. The theme toggle uses the shared app store.                                              |
| [Feedback](src/components/feedback)    | `Skeleton`, `Spinner`                      | Use a skeleton for pending content and a spinner alongside a visible action or loading label.                                                |
| [Feedback](src/components/feedback)    | `EmptyState`, `Toast`                      | Offer a relevant recovery action for empty results. Announce successful actions without moving focus.                                        |
| [Forms](src/components/forms)          | `FormField`, `DatePicker`                  | Associate a label and error with a control. `DatePicker` wraps the browser’s date input and is available for date-based forms.               |
| [Users](src/features/users/components) | `UserTable`, `UserForm`, `CreateUserModal` | Keep user-specific fields, role choices, status mapping and create behavior here.                                                            |

A feature component can compose shared controls directly. This excerpt follows the pattern in [UserForm](src/features/users/components/UserForm.tsx). The form supplies `register` and `errors` through React Hook Form.

```tsx
<FormField id="email" label="Email address" error={errors.email?.message}>
  <Input
    type="email"
    id="email"
    autoComplete="off"
    {...register("email")}
    aria-invalid={!!errors.email}
    aria-describedby={errors.email && "email-error"}
  />
</FormField>
```

### Assets and styling

- Put a file in `public/images/` when the browser should request a stable URL such as `/images/logo.png`. The same rule applies to `public/icons/` and `public/fonts/`. Public files can be requested directly.
- Put imported images, icons and illustrations in `src/assets/`. For example, after adding `src/assets/images/logo.png`, import it with `import logo from "@/assets/images/logo.png"` and pass it to `next/image`. Keep one source for each asset.
- Use [variables.css](src/styles/variables.css) to expose semantic utilities such as `bg-panel` and `text-muted`. Define each color in both theme files. [Typography](src/styles/typography.css) and [motion](src/styles/animations.css) apply globally.
- Use Tailwind utilities for layout. Keep component-specific styles beside the component, as in [RequestFlow.module.css](src/features/dashboard/components/RequestFlow.module.css). Check narrow screens, keyboard focus, reduced motion and both themes when changing shared UI.
- Keep documentation images in [docs/images](docs/images). The SVG diagrams are editable source files. The PNGs show the running starter.

## State and providers

Choose the smallest owner that can coordinate all readers and writers.

| State                                    | Owner                         | Example                                                     |
| ---------------------------------------- | ----------------------------- | ----------------------------------------------------------- |
| A single interaction                     | `useState` or `useDisclosure` | Which explorer step is selected, whether the dialog is open |
| Several interdependent local transitions | `useReducer` when needed      | A multi-step editor with review and reset actions           |
| Search, filtering and pagination         | URL search parameters         | `/users?q=amara&role=Admin&page=1`                          |
| Remote data                              | TanStack Query                | Users list, in-flight requests, retries and invalidation    |
| Form values and validation errors        | React Hook Form and Zod       | Name, email and role                                        |
| Shared interface state                   | Zustand                       | Current theme and mobile navigation visibility              |
| Shared identity display                  | React Context                 | The selected demo profile                                   |
| Browser preferences                      | Local storage                 | Theme and demo profile survive reloads                      |
| Temporary demo data                      | Session storage               | Newly created records in this tab                           |

[RootLayout](src/app/layout.tsx) mounts [AppProvider](src/providers/AppProvider.tsx) once. Each mounted tree owns a Zustand store and a query client. This keeps client data scoped to the rendered tree.

```text
RootLayout
└── AppProvider
    └── AppStoreContext       creates the theme and sidebar slices
        └── ThemeProvider     restores the theme and updates html[data-theme]
            └── AuthProvider  supplies the demo profile
                └── QueryProvider
                    └── route group layout → page → feature
```

Use a selector such as `useAppStore((state) => state.theme)` for a single store value. Derive visible rows from the query result and URL. A second copy of the directory in Zustand would require separate invalidation and synchronization.

The [query client](src/lib/integrations/query-client.ts) treats data as fresh for 60 seconds. A failed read gets at most one retry, with HTTP errors below 500 excluded. Mutations have automatic retries disabled. A successful create invalidates the active list. If a real session changes users or tenants, scope the query keys to that identity or clear the previous session’s cache.

## API setup

### Run the built-in demo

Leave `NEXT_PUBLIC_API_BASE_URL` unset or empty. Requests use `/api` on the current origin.

| Operation         | Request                              | Successful response                                              | Failure                                                   |
| ----------------- | ------------------------------------ | ---------------------------------------------------------------- | --------------------------------------------------------- |
| `GET /api/users`  | No body                              | `200` with an array of seed records                              | The UI provides **Try again** on a failed read.           |
| `POST /api/users` | JSON with `name`, `email` and `role` | `201` with the validated user, generated ID and `Invited` status | `400` for invalid input, `409` for an existing seed email |

Example request body

```json
{
  "name": "Alex Taylor",
  "email": "alex@example.com",
  "role": "Editor"
}
```

Example response body

```json
{
  "id": "52f2e2bc-a740-4d96-b19e-6b15dbcf2edb",
  "name": "Alex Taylor",
  "email": "alex@example.com",
  "role": "Editor",
  "status": "Invited"
}
```

The [schemas](src/features/users/schemas/user.schema.ts) accept a trimmed name of 2–80 characters, an email of up to 254 characters and a role of `Admin`, `Editor` or `Viewer`. Emails are normalized to lowercase. The response adds a nonempty string `id` and a status of `Active` or `Invited`. Extra properties fail strict validation. API errors use `{ "message": "..." }`.

A direct POST only returns a record. The demo frontend saves the record to `strata.demo.users.v1` after validation. A direct GET always returns the original seed array. To reset the directory, clear that session storage key and reload the tab.

### Connect an external API

1. Copy [.env.example](.env.example) to `.env.local` in the project root. In PowerShell, run `Copy-Item .env.example .env.local` on a new checkout.
2. Set `NEXT_PUBLIC_API_BASE_URL=https://api.example.com/v1` using your own public base URL. The service appends `/users`. Restart development or rebuild the application for a production change.
3. Implement the JSON contract above or update the feature service and schemas to map your backend’s response. With the environment variable set, the service bypasses the demo session store. The external API must persist creations and include them in later reads.
4. For a different origin, allow the frontend origin, HTTP methods and JSON headers on the API. For a private upstream, keep browser requests on the same origin and replace the demo Route Handler with a server-side adapter. Keep the upstream URL and credentials in server-only configuration.
5. Replace the profile picker with a verified session before using private data. Check authorization on every protected server operation. A role shown in the table is display data. Remove or replace the bundled demo endpoint when rolling out the real backend.

The [environment parser](src/config/env.config.ts) accepts public HTTP(S) base URLs without embedded credentials, query strings or fragments. Next.js embeds `NEXT_PUBLIC_*` values in the browser bundle at build time. Keep secrets in server-only variables and keep `.env.local` outside version control. [Environment variables](https://nextjs.org/docs/app/guides/environment-variables) · [Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers)

### Choosing the right shared layer

| Location                                               | Use it for                                     | Examples                                                                                                                                                                                  |
| ------------------------------------------------------ | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [lib/api](src/lib/api)                                 | HTTP transport and common errors               | `client.ts` builds a request, `interceptors.ts` adds the Accept header, `error-handler.ts` normalizes failures.                                                                           |
| [lib/storage](src/lib/storage)                         | Browser storage access and failure handling    | Local preferences and session JSON. The feature chooses keys and validates restored records.                                                                                              |
| [lib/integrations](src/lib/integrations)               | Library configuration and browser adapters     | Query client factory and an optional WebSocket subscription that returns a cleanup function.                                                                                              |
| [services](src/services)                               | Operations that multiple domains can share     | Upload a multipart file, save a Blob to disk or send a numeric telemetry event. These helpers run only when called. Supply your own endpoints for uploads and telemetry.                  |
| [features/users/services](src/features/users/services) | User-specific HTTP operations                  | `listUsers` and `createUser` own the endpoint, payload shape and validation.                                                                                                              |
| [hooks](src/hooks)                                     | Reusable React behavior                        | `useDisclosure`, `usePagination`, `useClickOutside` and `useLocalStorage` are used in the app. `useDebounce` and `useMediaQuery` are available for delayed input and responsive behavior. |
| [types](src/types)                                     | Compile-time definitions shared across domains | `Page<T>`, `Role`, `Status`, `ApiErrorBody` and environment declarations.                                                                                                                 |
| [schemas](src/schemas)                                 | Reusable checks on incoming values             | `nameSchema`, `emailSchema` and `pageSchema`. The user feature combines these with domain-specific requirements.                                                                          |
| [config](src/config)                                   | Settings that vary by app or deployment        | App title, API base, environment validation and navigation entries.                                                                                                                       |
| [constants](src/constants)                             | Fixed values and allowed options               | Route paths, roles, statuses and page size.                                                                                                                                               |
| [utils](src/utils)                                     | Pure functions                                 | Initials, number, currency and date formatting, and file extensions.                                                                                                                      |

## Dependency rules

Use `@/` for imports outside the current feature. Use relative paths inside the feature. Keep feature entry points small enough that a reader can see the supported interface.

| Importer                               | May import                                                     | Boundary                                                                                                            |
| -------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `src/app`                              | Shared modules and feature entry points                        | Reach a feature through `index.ts` or its server-only `server.ts`.                                                  |
| A feature                              | Its internals, shared modules and another feature’s public API | Keep route imports out of the feature. Move coordination to the route when two features would depend on each other. |
| Shared UI, hooks, providers and stores | Other shared code                                              | Accept data and callbacks as props. Keep business-specific decisions in features.                                   |
| Infrastructure                         | Shared configuration, contracts and helpers                    | Keep HTTP and storage adapters independent of the application’s routes and features.                                |

```ts
// In a page
import { UsersPage } from "@/features/users";

// In a server Route Handler
import { demoUsers, prepareDemoUser } from "@/features/users/server";

// Inside the users feature
import { useUsers } from "../hooks/useUsers";
```

[ESLint](eslint.config.mjs) discovers feature directories and checks resolved imports, including relative paths. It rejects app imports from features, reverse dependencies from shared code, private imports into another feature and circular imports. The server-only marker also protects the server entry point from client imports. The tests live outside `src` so individual helpers can be tested directly.

### Naming conventions

| Item                              | Convention                             | Example                                                                   |
| --------------------------------- | -------------------------------------- | ------------------------------------------------------------------------- |
| Business feature                  | kebab-case                             | `user-management/`                                                        |
| Component folder and file         | PascalCase                             | `Button/index.tsx`, `UserTable.tsx`                                       |
| Container and provider            | PascalCase with role suffix            | `UsersPage.tsx`, `AuthProvider.tsx`                                       |
| Hook                              | camelCase starting with `use`          | `useUsers.ts`                                                             |
| Service, type, schema             | kebab-case stem with category suffix   | `user.service.ts`, `user.types.ts`, `user.schema.ts`                      |
| Store, utility, constants, config | kebab-case stem with category suffix   | `theme.store.ts`, `date.utils.ts`, `routes.constants.ts`, `api.config.ts` |
| Shared constant                   | UPPER_SNAKE_CASE                       | `PAGE_SIZE`, `USERS_ENDPOINT`                                             |
| Local styles                      | Component name plus `.module.css`      | `RequestFlow.module.css`                                                  |
| Unit or integration test          | Subject plus `.test.ts` or `.test.tsx` | `users.test.tsx`                                                          |
| Browser workflow                  | Subject plus `.spec.ts`                | `users.spec.ts`                                                           |

Follow the framework’s lowercase special filenames inside `app`. Use named exports for application code and default exports where the App Router requires them.

## Add a feature

Suppose the next requirement is a Projects page. These three files are sufficient for a working route. Add further layers when the feature needs them.

**1. Create `src/features/projects/containers/ProjectsPage.tsx`.** The initial page renders on the server and reuses a general feedback component.

```tsx
import { EmptyState } from "@/components/feedback/EmptyState";

export function ProjectsPage() {
  return (
    <>
      <h1>Projects</h1>
      <EmptyState title="No projects yet" />
    </>
  );
}
```

**2. Define the public API in `src/features/projects/index.ts`.**

```ts
export { ProjectsPage } from "./containers/ProjectsPage";
```

**3. Mount it in `src/app/(dashboard)/projects/page.tsx`.**

```tsx
import { ProjectsPage } from "@/features/projects";

export const metadata = { title: "Projects" };

export default function Page() {
  return <ProjectsPage />;
}
```

**4. Make it discoverable.** Add `projects: "/projects"` to `ROUTES`, import `FolderKanban` from `lucide-react` in `navigation.config.ts` and append `{ href: ROUTES.projects, label: "Projects", icon: FolderKanban }` to `navigation`. Visit `/projects` and check both navigation layouts.

**5. Add data when the contract is known.**

- Define `project.schema.ts` and infer `Project` in `project.types.ts`. Validate a real response example and an invalid one.
- Put list and create operations in `project.service.ts`. Reuse `request` and pass the query’s `AbortSignal` to reads. For a server-rendered read, call a server-only data source directly.
- For an interactive list, create `useProjects.ts` with a distinct query key such as `["projects", "list"]`. Invalidate the correct key after a mutation.
- Add `ProjectTable.tsx`, a form or a modal only as the screen requires. Reuse the shared fields, table and feedback controls. Keep project-specific copy and actions in the module.
- Add browser coverage for a successful interaction and a failure path. Run the checks below.

### Changing an existing feature

For a new field such as a user’s department, start with the payload contract. Decide whether the field is supplied by the form, generated by the server or both. Add it to the corresponding schema, provide a default or optional value for older records, and update the server response, seed records, fixtures and rendered row. Exercise a record created before the change as well as a new one. The demo’s storage key is versioned so a future migration can handle incompatible records deliberately.

## Testing

| Command                | What it verifies                                                                   |
| ---------------------- | ---------------------------------------------------------------------------------- |
| `npm run dev`          | Start the development server.                                                      |
| `npm run format:check` | Check formatting without writing files.                                            |
| `npm run format`       | Apply Prettier.                                                                    |
| `npm run lint`         | Run Next.js rules, TypeScript lint rules, import boundaries and cycle checks.      |
| `npm run typecheck`    | Generate route types and run strict TypeScript checks.                             |
| `npm test`             | Run unit and integration tests once with Vitest.                                   |
| `npm run check`        | Run formatting checks, lint, type checking and Vitest in order.                    |
| `npm run test:e2e`     | Launch a dedicated demo server on `127.0.0.1:3210` and run the Chromium workflows. |
| `npm run build`        | Create the production build and check route rendering.                             |
| `npm start`            | Serve an existing production build.                                                |

Install the browser once after installing the npm packages. Stop any development server using this checkout before running the browser suite.

```sh
npx playwright install chromium --only-shell
npm run check
npm run test:e2e
npm run build
```

| Test directory                                  | What belongs here                                                    | Example                                                                                                             |
| ----------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| [unit](tests/unit/users.test.ts)                | Fast tests of schemas, matching and pagination                       | Reject an unknown role and normalize mixed-case email.                                                              |
| [integration](tests/integration/users.test.tsx) | React Testing Library with jsdom, real providers and controlled HTTP | Render a fetched row through the directory and query client.                                                        |
| [e2e](tests/e2e/users.spec.ts)                  | Browser and API workflows with Playwright                            | Follow the explorer, filter while typing, create a record, reload, navigate on mobile and retry an unavailable API. |
| [fixtures](tests/fixtures/users.ts)             | Reusable sample data                                                 | A typed user with a reserved example email.                                                                         |
| [mocks](tests/mocks/users.ts)                   | Controlled substitutes for external operations                       | A stubbed HTTP response. Playwright also intercepts a request to exercise the failure UI.                           |

### Troubleshooting

| Symptom                                                      | Check                                                                                                                                                             |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| An import fails the boundary rule                            | Export the needed capability from the owning feature or pass it as a prop. Check for a cycle before introducing a new export.                                     |
| A new user appears in the UI but is absent from a direct GET | The built-in endpoint returns seeds. Inspect the current tab’s `strata.demo.users.v1` session data.                                                               |
| A new API URL has no effect                                  | Check the root `.env.local` file, restart the dev server and rebuild a production bundle. The service appends `/users` to the base.                               |
| A successful HTTP response shows an error                    | Compare the actual body with `userListSchema` or `userSchema`. The list expects a JSON array. Map a backend envelope in the service when necessary.               |
| The browser test runner cannot launch                        | Install the matching Chromium shell and check that port 3210 is free.                                                                                             |
| A diagram is missing in a Markdown preview                   | Open the [module diagram](docs/images/architecture.svg) or [read flow](docs/images/users-flow.svg) directly. The write sequence uses Mermaid-compatible Markdown. |

When preparing a project from this starter, update the [app name](src/config/app.config.ts), [navigation](src/config/navigation.config.ts), [root metadata](src/app/layout.tsx) and branding assets. The explorer’s code excerpts live in [flow.constants.ts](src/features/dashboard/constants/flow.constants.ts). Keep those excerpts and the screenshots in sync when changing the example, or replace the explorer with the product dashboard.
