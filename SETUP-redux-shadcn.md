# Redux Toolkit + shadcn/ui setup

This adds Redux Toolkit and shadcn/ui to the existing BugZapper (Next.js 14 App Router) project **without changing any existing styles**.

## 1. Install dependencies

Run this once in the project root:

```bash
npm install @reduxjs/toolkit react-redux class-variance-authority clsx tailwind-merge tailwindcss-animate @radix-ui/react-slot @radix-ui/react-label
```

Recommended (the project pins `lucide-react@^1.16.0`, which is very old; newer shadcn components import icons from a much newer version):

```bash
npm install lucide-react@latest
```

## 2. What was added

Redux Toolkit
- `src/store/store.js` — `configureStore` with the `ui` reducer registered.
- `src/store/features/uiSlice.js` — starter slice (sidebar / modal / active tab).
- `src/store/hooks.js` — `useAppDispatch` / `useAppSelector` re-exports.
- `src/store/StoreProvider.jsx` — client `<Provider>` wrapper.
- `src/app/layout.js` — wrapped `{children}` with `<StoreProvider>` (inside the existing next-auth `Provider`).

shadcn/ui
- `components.json` — shadcn config (JS mode, `tsx: false`, `@/` aliases).
- `src/lib/utils.js` — `cn()` helper.
- `src/app/globals.css` — added `@layer base` with `:root` / `.dark` design tokens.
- `tailwind.config.js` — added semantic colors, radius tokens, and the `tailwindcss-animate` plugin.
- `src/components/ui/` — `button.jsx`, `input.jsx`, `label.jsx`, `card.jsx`.

## 3. Non-destructive notes (important)

- Your brand colors are untouched: `bg-primary` (#3D7EDF) and `bg-secondary` (#EAF6FF) still resolve to the same values. They were only upgraded from a string to an object so shadcn can also use `text-primary-foreground` / `text-secondary-foreground`.
- The global `* { @apply border-border }` and `body { @apply bg-background }` rules that shadcn normally injects were **intentionally left out** so your existing borders and page backgrounds are unaffected. shadcn components apply those classes themselves.
- daisyui / material-tailwind / flowbite / preline are all left in place.

## 4. Add more shadcn components

Because the CLI can also be used going forward:

```bash
npx shadcn@latest add dialog dropdown-menu select table badge tabs
```

The CLI will drop them into `src/components/ui/` as `.jsx`.

## 5. Usage examples

Redux:

```jsx
"use client";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleSidebar, selectSidebarOpen } from "@/store/features/uiSlice";

export function SidebarToggle() {
  const open = useAppSelector(selectSidebarOpen);
  const dispatch = useAppDispatch();
  return <button onClick={() => dispatch(toggleSidebar())}>{open ? "Hide" : "Show"}</button>;
}
```

shadcn:

```jsx
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

<Button>Save</Button>
<Button variant="outline">Cancel</Button>
<Input placeholder="Search..." />
```

## 6. Verify

```bash
npm run dev
```

Then confirm: the app boots, existing pages look unchanged, and a `<Button />` renders in brand blue.
