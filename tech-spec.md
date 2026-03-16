# Tech Spec: To-Do List Application

## Overview

Build a single-page to-do list application that lets users create, complete, and delete tasks. The implementation will use the current Vue 3 + Vite + TypeScript codebase and integrate Nuxt UI components for the interface.

The app is intentionally small, but it should still follow production-style structure:

- Vue 3 with Composition API and `<script setup lang="ts">`
- Pinia for task state management
- Nuxt UI for form, list, card, button, and checkbox primitives
- Unit tests with Vitest and Vue Test Utils
- End-to-end coverage with Playwright for the core task flow

## Goals

- Allow users to add a new task
- Allow users to mark a task as completed or active
- Allow users to delete a task
- Persist task state locally so reloads do not lose data
- Present the feature in a clean, responsive UI using Nuxt UI

## Non-Goals

- Multi-user collaboration
- Backend or API integration
- Authentication
- Categories, due dates, reminders, drag-and-drop sorting
- Server-side rendering or migration from Vite to Nuxt

## Product Requirements

### Core User Stories

1. As a user, I can create a task with a short text description.
2. As a user, I can see all created tasks in a list.
3. As a user, I can mark an existing task as completed.
4. As a user, I can unmark a completed task.
5. As a user, I can delete a task I no longer need.
6. As a user, I keep my tasks after refreshing the page.

### Functional Requirements

- A task input form must accept a text value and create a task on submit.
- Empty or whitespace-only tasks must not be created.
- Each task must render:
  - description text
  - completion state
  - delete action
- Completed tasks must be visually distinct from active tasks.
- The app must update counts for total, active, and completed tasks.
- Task state must persist in `localStorage`.

### UX Requirements

- The initial screen should clearly highlight task creation and current list status.
- Keyboard submission using Enter must work from the input field.
- Interactive controls must remain accessible and labeled.
- Layout must work on desktop and mobile widths.
- Empty state should explain that no tasks exist yet.

## Technical Approach

### Current Repository Fit

The repository already contains:

- Vue 3
- Pinia
- Vue Router
- Vitest
- Playwright

This feature does not require routing changes. The to-do app can live as a single feature rendered from `App.vue`.

### Dependency Changes

Add Nuxt UI and its Vue/Vite integration to the existing Vite project rather than migrating the app to Nuxt.

Expected additions:

- `@nuxt/ui`
- `tailwindcss`

Expected configuration updates:

- register the Nuxt UI Vite plugin in [`vite.config.ts`](/home/robson/projects/ai/vue-ai-skill-02/vite.config.ts)
- install the Nuxt UI Vue plugin in [`src/main.ts`](/home/robson/projects/ai/vue-ai-skill-02/src/main.ts)
- import Tailwind CSS and Nuxt UI styles through a global stylesheet

This is based on Nuxt UI’s official Vue installation guidance, which supports plain Vue + Vite apps, not only Nuxt.

## Architecture

### Component Map

- `App.vue`
  - app shell and feature composition only
- `components/todos/TodoApp.vue`
  - feature container; wires store state into presentational components
- `components/todos/TodoCreateForm.vue`
  - create-task form; emits a validated task title submission
- `components/todos/TodoList.vue`
  - renders the collection or empty state
- `components/todos/TodoListItem.vue`
  - renders one task row with complete/delete actions
- `components/todos/TodoSummary.vue`
  - renders total, active, and completed counts

### State Management

Use a dedicated Pinia store instead of local component-only state because the prompt explicitly centers CRUD operations and state management.

Suggested store: `useTodosStore`

State shape:

```ts
type TodoItem = {
  id: string
  title: string
  completed: boolean
  createdAt: string
}
```

Store responsibilities:

- hold the array of tasks
- expose derived counts through getters or computed state
- create tasks
- toggle completion
- delete tasks
- hydrate from `localStorage`
- persist on mutation

### Persistence Strategy

- Use `localStorage` with a single key such as `todo-app.items`
- Load persisted tasks when the app starts
- Save the full task array after each mutation
- If stored data is invalid, fall back to an empty list

### Data Flow

- `TodoApp.vue` reads and mutates the Pinia store
- child components receive typed props
- child components emit user actions upward
- store remains the single source of truth

## UI Design

### Visual Structure

- Centered task panel with clear hierarchy
- Header with title and short supporting text
- Input row for adding tasks
- Summary strip with counts
- Scrollable list region for tasks
- Empty state card when no tasks exist

### Nuxt UI Components

Candidate components:

- `UApp` for application wrapper if required by setup
- `UCard` for main panel and empty state
- `UForm`, `UFormField`, `UInput` for task creation
- `UButton` for submit and delete actions
- `UCheckbox` or `USwitch` for completion toggling
- `UBadge` for summary counts

Component selection can be adjusted during implementation based on the exact Nuxt UI API version installed.

### Styling Rules

- Use a bright, clean task-management layout instead of the default starter look
- Keep text contrast and focus states accessible
- Differentiate completed items with muted styling and strikethrough
- Avoid excessive animation; only simple list/item transitions if they improve clarity

## Validation and Error Handling

- Trim input before submission
- Reject blank submissions
- Optionally show inline helper text for invalid input
- Prevent runtime failure if persisted JSON is malformed

## Testing Strategy

### Unit Tests

Add or update tests under [`src/__tests__/`](/home/robson/projects/ai/vue-ai-skill-02/src/__tests__) for:

- rendering the empty state
- creating a task through the form
- toggling a task completed state
- deleting a task
- rendering derived counts correctly

Testing should remain user-visible and behavior-focused rather than asserting internal implementation details.

### End-to-End Tests

Add a Playwright scenario under [`e2e/`](/home/robson/projects/ai/vue-ai-skill-02/e2e) for the main flow:

1. open the app
2. add a task
3. mark it complete
4. verify visual/state change
5. delete the task
6. verify empty state or updated counts

## Implementation Plan

1. Install and configure Nuxt UI for the current Vite app.
2. Create a typed todos store with persistence.
3. Replace starter content in [`src/App.vue`](/home/robson/projects/ai/vue-ai-skill-02/src/App.vue) with the to-do feature shell.
4. Add focused todo components under `src/components/todos/`.
5. Add unit tests for CRUD and summary behavior.
6. Add a Playwright test for the end-to-end task flow.
7. Run `npm run build`, `npm run test:unit`, and `npm run test:e2e`.

## Acceptance Criteria

- Users can add, complete, uncomplete, and delete tasks.
- Empty submissions are blocked.
- Task data persists after page reload.
- The UI uses Nuxt UI components within the existing Vue + Vite app.
- The app is responsive and keyboard-usable.
- Unit and e2e tests cover the main flow and pass locally.

## Risks and Notes

- Nuxt UI setup in a plain Vite app introduces styling and plugin configuration work that is not present in the starter repository.
- The current repository includes Vue Router, but this feature does not need navigation unless future scope expands.
- If the provided `todos.png` mockup contains layout details not captured in the text prompt, implementation should treat the image as a visual reference and keep behavior unchanged.

## References

- Prompt source: [`prompt-base.md`](/home/robson/projects/ai/vue-ai-skill-02/prompt-base.md)
- Visual reference: [`todos.png`](/home/robson/projects/ai/vue-ai-skill-02/todos.png)
- Nuxt UI docs: https://ui.nuxt.com/
- Nuxt UI Vue/Vite installation guidance: https://nuxt.com/modules/ui
