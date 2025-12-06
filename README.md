## Used Libraries

- [React Query](https://tanstack.com/query/latest): For data fetching, automatic caching, and synchronization of server state.
- [Tanstack Router](https://tanstack.com/router/latest): For routing and navigation.
- [Tailwind CSS](https://tailwindcss.com/): For utility-first CSS styling.
- [Vitest](https://vitest.dev/): For unit testing.
- [Bun](https://bun.sh/): For package management and running scripts.
- [Prettier](https://prettier.io/): For code formatting.
- [ESLint](https://eslint.org/): For linting JavaScript and TypeScript code.
- [Husky](https://typicode.github.io/husky/#/): For managing Git hooks.
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/): For testing React components.
- [ShadCn](https://ui.shadcn.com/): For UI components and design system.

## Installation

1.  **Install dependencies:**
    ```bash
    bun install
    ```
2.  **Run the development server:**
    ```bash
    bun dev
    ```
3.  **Check code quality:**
    Run all checks:
    ```bash
    bun check:all
    ```
    Or run individual checks:
    - Type checking: `bun check:types`
    - Linting: `bun check:lint`
    - Formatting: `bun check:format`

## Husky

Husky is used to manage Git hooks. It is configured to run the following checks before each commit:

- Type checking
- Linting
- Formatting

If any of these checks fail, the commit will be aborted.

## Eslint

Eslint is used to enforce code quality and style. It is configured with a set of recommended rules and plugins. Tanstack Router is also included in the eslint configuration.
You can run eslint manually with the following command:

```bash
bun check:lint
```

or fix any linting errors automatically with:

```bash
bun lint
```

## Creating a New Page

1.  Create a new file in the `src/app/pages` directory with the `.page.tsx` extension (e.g., `About.page.tsx`).
2.  Inside the `src/routes` directory, create a corresponding route file with the `.route.ts` extension (e.g., `about.route.ts`).
3.  In the `.route.ts` file, define the route using `createFileRoute` and link it to your page component:

    ```typescript
    // filepath: src/routes/about.route.ts
    import { createFileRoute } from '@tanstack/react-router';
    import { AboutPage } from '@/app/pages/About.page';

    export const Route = createFileRoute('/about')({
      component: AboutPage,
    });
    ```

For more details, refer to the [Tanstack Router Routing Concepts](https://tanstack.com/router/latest/docs/framework/react/routing/routing-concepts) documentation.

## Using shadcn/ui cli

To create a new component using the shadcn/ui CLI, run the following command:

Example for creating a button component:

```bash
bunx --bun shadcn@latest add button
```

This will create a new button component in the `src/components/ui` directory with the necessary files and styles. You can then customize the component as needed.

## Testing

Unit tests are written using Vitest and React Testing Library. To run the tests, use the following command:

```bash
bun run test
```

or to get a coverage report:

```bash
bun run coverage
```

if you want to watch the tests and run them on file changes, you can use:

```bash
bun run test:watch
```

## 📁 Project Structure

This project follows a **feature-based architecture** with a clear separation of concerns. Below is an overview of the folder structure:

```
src/
│
├── features/ # Domain-specific logic grouped by feature
│ ├── authentication/ # APIs, hooks, components, types, utils for auth
│ ├── map/ # Map-related logic and UI
│ └── devices/ # Device-related logic and UI
│
├── shared/ # Shared code used across features/widgets
│ ├── api/ # Reusable API clients and utilities
│ ├── hooks/ # Global custom React hooks
│ ├── components/ # Reusable UI components
│ ├── types/ # Shared TypeScript types
│ └── utils/ # Utility functions
│
├── widgets/ # Components that combine multiple features
│
├── pages/
│
├── app/ # Global configuration, state, and context
│ ├── store/ # Global state (e.g. Redux/Zustand)
│ ├── config/ # App-wide configs (e.g. theme, env)
│ └── providers/ # Global context providers
```

### 🧠 Guiding Principles

- **Features** contain everything related to a specific domain or slice of functionality.
- **Shared** is for anything reused across multiple features.
- **Widgets** are higher-order components composed from multiple features.
- **App** contains global setup and context that applies to the entire application.
- 🔹 If you are creating a **component that is not reused outside of its parent**, place it in the **same folder as its parent** inside the `components/` directory.

#### ✅ Example: Colocating Child Components

If you have a feature-specific component, like `Stars`, that includes internal subcomponents (e.g., `Star`), and those subcomponents won't be reused elsewhere, colocate them in a nested `components/` directory like this:

![Colocated Component Example](./assetsReadme/star-component-example.png)

## 🔥 Firebase Setup

This project is connected to a Firebase app for backend services like authentication, Firestore, and hosting.

# FirelordJS

FirelordJS is a Firebase Firestore (NoSQL database) wrapper that adds **type safety** to objects fetched from Firestore.

‼ Use **FirelordJS fetch methods** instead of native Firestore methods to ensure type safety. ‼

## Example

```ts
import { getFirelord, MetaTypeCreator, getDoc } from 'firelordjs';

type DeviceType = {
  lot: number;
  lat: number;
  id: number;
  address: string;
};

type DeviceFirestoreType = MetaTypeCreator<DeviceType, 'name'>;

const DevicesCollectionRef = getFirelord<DeviceFirestoreType>(db, 'name');

getDoc(DevicesCollectionRef.doc('deviceId'));
```
