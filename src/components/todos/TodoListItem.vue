<script setup lang="ts">
import type { TodoItem } from '@/types/todo'

defineProps<{
  todo: TodoItem
}>()

const emit = defineEmits<{
  toggle: [id: string]
  delete: [id: string]
}>()
</script>

<template>
  <article class="todo-item" :class="{ 'todo-item-complete': todo.completed }">
    <div class="task-main">
      <UCheckbox
        :model-value="todo.completed"
        color="neutral"
        :label="todo.title"
        :aria-label="`Mark ${todo.title} as ${todo.completed ? 'active' : 'completed'}`"
        @update:model-value="emit('toggle', todo.id)"
      />
    </div>

    <UBadge
      :color="todo.completed ? 'success' : 'warning'"
      variant="soft"
      class="state-badge"
    >
      {{ todo.completed ? 'Done' : 'In progress' }}
    </UBadge>

    <UButton
      color="neutral"
      variant="ghost"
      :aria-label="`Delete ${todo.title}`"
      class="delete-button"
      @click="emit('delete', todo.id)"
    >
      Delete
    </UButton>
  </article>
</template>

<style scoped>
.todo-item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  gap: 16px;
  align-items: center;
  padding: 14px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 18px;
  background: rgba(15, 15, 17, 0.76);
}

.todo-item-complete {
  background: rgba(12, 36, 31, 0.58);
}

.task-main {
  min-width: 0;
}

.state-badge {
  white-space: nowrap;
}

.delete-button {
  justify-self: end;
}

@media (max-width: 720px) {
  .todo-item {
    grid-template-columns: 1fr;
  }

  .state-badge,
  .delete-button {
    justify-self: flex-start;
  }
}
</style>
