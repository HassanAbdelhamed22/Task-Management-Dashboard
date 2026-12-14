# TaskFlow — Project Structure, Design System & Implementation Guide

This document explains everything set up in the workspace so you understand how the **feature-based architecture**, **Tailwind CSS v4 design system**, **TypeScript rules**, and **feature scaffolds** fit together before you start implementing the features.

---

## 1. Tooling & Configuration Changes

| File | What Was Changed & Why |
| --- | --- |
| [package.json](package.json) | Installed `tailwindcss` (`^4.3.5`) and `@tailwindcss/vite` (`^4.3.5`) as dev dependencies. |
| [vite.config.ts](vite.config.ts) | Added the `tailwindcss()` Vite plugin and configured the `@/` path alias to resolve to `./src`. |
| [tsconfig.app.json](tsconfig.app.json) | Added `"paths": { "@/*": ["./src/*"] }` so TypeScript understands `@/...` imports. |
| [index.html](index.html) | Updated the page `<title>` to `TaskFlow — Task Management Dashboard`. |
| [src/main.tsx](src/main.tsx) | Updated imports to load `./styles/index.css` and `./app/App.tsx`. |
| *(Removed starter files)* | Deleted the default Vite template files `src/App.css`, `src/App.tsx`, and `src/index.css`. |

### Important TypeScript & ESLint Rules in This Repo
Your [tsconfig.app.json](tsconfig.app.json) and [eslint.config.js](eslint.config.js) have strict rules enabled:
- **`verbatimModuleSyntax: true`**: Always use `import type { ... }` when importing TypeScript types/interfaces (e.g. `import type { Task } from '../types/task.types'`).
- **`erasableSyntaxOnly: true`**: Do not use TypeScript `enum` declarations. Use `as const` arrays/objects and union types instead (see [task.types.ts](src/features/tasks/types/task.types.ts)).
- **`noUnusedLocals` & `noUnusedParameters`**: Unused variables or parameters fail `tsc -b`.
- **`eslint-plugin-react-refresh`**: Component `.tsx` files should only export React components (and types). Keep helper functions in `utils/` or `lib/` and constants in `constants/`.

---

## 2. Feature-Based Folder Architecture

Instead of grouping everything globally by file type (`components/`, `hooks/`, `utils/`), code is organized by **app shell (`app/`)**, **feature domain (`features/`)**, and **reusable cross-feature code (`shared/`)**:

```text
src/
├── app/                              # Application shell, layouts, and top-level providers
│   ├── App.tsx                       # Root component (view switcher + theme toggle)
│   ├── layouts/
│   │   └── DashboardLayout.tsx       # Responsive header + main workspace container
│   └── providers/
│       └── AppProviders.tsx          # Composition point for future Context providers
│
├── features/
│   ├── design-system/                # Interactive gallery of all tokens & UI primitives
│   │   ├── components/
│   │   │   └── DesignSystemShowcase.tsx
│   │   └── index.ts
│   │
│   └── tasks/                        # Everything related to the Tasks feature
│       ├── components/
│       │   ├── TaskBoard.tsx         # 3-column Kanban board container
│       │   ├── TaskColumn.tsx        # Droppable status column (Todo / In Progress / Done)
│       │   ├── TaskCard.tsx          # Draggable task card with Edit & Delete buttons
│       │   ├── TaskToolbar.tsx       # Search input, Status/Priority filters, "+ New Task" button
│       │   └── TaskFormModal.tsx     # Create/Edit task modal with validation error slots
│       ├── constants/
│       │   └── taskColumns.ts        # Column config (TASK_COLUMNS) & PRIORITY_BADGE_MAP
│       ├── hooks/
│       │   ├── useTasks.ts           # Task state, CRUD, loading/error & persistence hook
│       │   └── useTaskDragAndDrop.ts # HTML5 drag-and-drop state & handlers
│       ├── services/
│       │   └── taskStorage.ts        # LocalStorage (or simulated async API) service
│       ├── types/
│       │   └── task.types.ts         # Task, TaskStatus, TaskPriority, Form & Filter types
│       ├── utils/
│       │   ├── taskFilters.ts        # Search & filter pure function
│       │   └── taskValidation.ts     # Form validation pure function
│       └── index.ts                  # Feature barrel export (@/features/tasks)
│
├── shared/                           # Reusable UI & utilities independent of any single feature
│   ├── hooks/
│   │   └── useLocalStorage.ts        # Generic LocalStorage hook scaffold
│   ├── lib/
│   │   └── cn.ts                     # Conditional class-name helper
│   ├── types/
│   │   └── common.types.ts           # AsyncState<T> and SelectOption<T>
│   └── ui/                           # Tailwind Design System UI primitives (@/shared/ui)
│       ├── Alert.tsx
│       ├── Badge.tsx
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── EmptyState.tsx
│       ├── Input.tsx
│       ├── Modal.tsx
│       ├── Select.tsx
│       ├── Skeleton.tsx
│       ├── Spinner.tsx
│       ├── Textarea.tsx
│       └── index.ts
│
├── styles/
│   ├── index.css                     # Tailwind v4 entry, @custom-variant dark, base resets
│   └── tokens.css                    # CSS custom properties & @theme design tokens
│
└── main.tsx                          # React root mount
```

### Architecture Boundary Rule
- `shared/` should **never** import from `features/` or `app/`.
- `features/tasks/` can import from `@/shared/...`, while keeping internal imports relative inside the feature.
- `app/` composes `features/` and `shared/` together.

---

## 3. Tailwind CSS Design System Reference

### How Tokens Work
1. **[src/styles/tokens.css](src/styles/tokens.css)** defines raw CSS variables (`--ds-*`) on `:root` (light mode) and `.dark` (dark mode), then maps them into Tailwind v4 `@theme` tokens.
2. **[src/styles/index.css](src/styles/index.css)** imports Tailwind (`@import "tailwindcss";`), imports `./tokens.css`, enables class-based dark mode (`@custom-variant dark (&:where(.dark, .dark *));`), and sets base font/background styles.

### Available Semantic Tailwind Classes

| Category | Tailwind Classes | Purpose |
| --- | --- | --- |
| **Surfaces** | `bg-canvas`, `bg-surface`, `bg-subtle`, `bg-muted` | App background, cards/modals, Kanban column wells, skeletons/muted fills |
| **Text / Ink** | `text-ink-primary`, `text-ink-secondary`, `text-ink-muted`, `text-ink-inverse` | Headings/labels, body text, metadata/timestamps, inverse text |
| **Borders** | `border-line-default`, `border-line-strong` | Subtle dividers/cards, form control & dashed empty-state borders |
| **Brand** | `bg-brand`, `hover:bg-brand-hover`, `bg-brand-subtle`, `border-brand-border`, `text-brand` | Primary buttons, active focus rings, drop-target highlights |
| **Task Statuses** | `bg-status-todo-bg`, `text-status-todo-text`, `bg-status-todo-dot` (also `progress` and `done`) | Todo, In Progress, and Done column/card badges |
| **Feedback** | `danger`, `warning`, `success`, `info` (plus `-subtle` and `-border` variants) | Validation errors, delete actions, API error/success alerts, priorities |
| **Shadows** | `shadow-[var(--shadow-card)]`, `shadow-[var(--shadow-card-hover)]`, `shadow-[var(--shadow-drag)]`, `shadow-[var(--shadow-modal)]` | Card resting, hover, active dragging, and modal elevation |
| **Radii** | `rounded-[var(--radius-card)]`, `rounded-[var(--radius-control)]`, `rounded-[var(--radius-badge)]` | Consistent rounding across cards, inputs/buttons, and pills |

### Reusable UI Primitives (`@/shared/ui`)

- **`Button`**: Variants `primary | secondary | ghost | danger`, sizes `sm | md | lg`, `isLoading`, `leftIcon`, `rightIcon`, `fullWidth`.
- **`Badge`**: Variants `neutral | brand | todo | in-progress | done | danger | warning | info`, sizes `sm | md`, optional `dot` indicator.
- **`Card`** (+ `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`): Supports `interactive`, `isDragging` (tilt + elevated drag shadow + brand ring), and `padding` (`none | sm | md | lg`).
- **`Input`**, **`Textarea`**, **`Select`**: Auto-linked accessible `<label>` (`useId`), `required` asterisk, `helperText`, and `error` message with `aria-invalid` + `role="alert"`.
- **`Modal`**: `isOpen`, `onClose`, `title`, `description`, `size` (`sm | md | lg`), `footer`, backdrop click & `Escape` key dismissal.
- **`Alert`**: Variants `info | success | warning | error`, `title`, optional `action` slot (e.g., a Retry button).
- **`Skeleton`** & **`TaskCardSkeleton`**: Pulse placeholders matching the `TaskCard` layout.
- **`EmptyState`**: Dashed placeholder box with `title`, `description`, `icon`, and `action`.
- **`Spinner`**: Accessible loading spinner (`sm | md | lg`).

---

## 4. What Is Scaffolded vs. What You Will Implement

Right now, the app builds and runs with a **Design System** tab (live preview of every token and UI primitive) and a **Board Scaffold** tab (empty 3-column `TaskBoard`). The feature files in `src/features/tasks/` and `src/shared/hooks/useLocalStorage.ts` are **typed scaffolds with `TODO (Practice)` comments**—no task business logic has been implemented yet.

Here is how each requested feature maps to the files:

1. **Task Statuses (`Todo`, `In Progress`, `Done`)**
   - Types & column definitions are already in [task.types.ts](src/features/tasks/types/task.types.ts) and [taskColumns.ts](src/features/tasks/constants/taskColumns.ts).
2. **Persist Data Using LocalStorage**
   - Implement generic reading/writing with `try/catch` in [useLocalStorage.ts](src/shared/hooks/useLocalStorage.ts) or `loadTasks` / `saveTasks` in [taskStorage.ts](src/features/tasks/services/taskStorage.ts).
3. **Create, Edit, and Delete Tasks**
   - Implement `tasks` state and `createTask`, `updateTask`, `deleteTask`, `moveTask` inside [useTasks.ts](src/features/tasks/hooks/useTasks.ts).
   - Wire `TaskFormModal` (create/edit mode) and delete confirmation/action in [TaskBoard.tsx](src/features/tasks/components/TaskBoard.tsx) and [TaskCard.tsx](src/features/tasks/components/TaskCard.tsx).
4. **Form Validation**
   - Implement `validateTaskForm(values)` in [taskValidation.ts](src/features/tasks/utils/taskValidation.ts) returning `TaskValidationErrors` (`{ title?: string, ... }`).
   - Pass those errors into `<TaskFormModal errors={errors} />`, which renders them on `<Input>`, `<Textarea>`, and `<Select>`.
5. **Search and Filter Tasks**
   - Implement `filterTasks(tasks, filters)` in [taskFilters.ts](src/features/tasks/utils/taskFilters.ts).
   - Render `<TaskToolbar />` in [TaskBoard.tsx](src/features/tasks/components/TaskBoard.tsx) and pass the filtered tasks down to `<TaskColumn />`.
6. **Drag and Drop Between Columns**
   - Complete [useTaskDragAndDrop.ts](src/features/tasks/hooks/useTaskDragAndDrop.ts) (`handleDragStart`, `onDragOver`, `onDragLeave`, `handleDrop`, `handleDragEnd`).
   - Pass `isDragging` to `TaskCard` and `isDropTarget` to `TaskColumn` for visual feedback.
7. **Loading and Error States (Optional Simulated API)**
   - In [taskStorage.ts](src/features/tasks/services/taskStorage.ts) and [useTasks.ts](src/features/tasks/hooks/useTasks.ts), you can simulate async loading (`setTimeout` + `isLoading`) and occasional errors (`error` string).
   - `TaskColumn` already renders `TaskCardSkeleton` when `isLoading` is `true`, and `TaskBoard` already renders `<Alert variant="error">` when `error` is non-null.
8. **Responsive UI**
   - [DashboardLayout.tsx](src/app/layouts/DashboardLayout.tsx), [TaskToolbar.tsx](src/features/tasks/components/TaskToolbar.tsx), and [TaskBoard.tsx](src/features/tasks/components/TaskBoard.tsx) already use responsive Tailwind breakpoints (`grid-cols-1 md:grid-cols-3`, `sm:flex-row`).

---

## 5. Useful Commands

- `npm run dev` — Start the Vite dev server and inspect both the **Design System** and **Board Scaffold** tabs.
- `npm run lint` — Check ESLint rules (`eslint .`).
- `npm run build` — Run TypeScript type-checking (`tsc -b`) and build the production bundle (`vite build`).
