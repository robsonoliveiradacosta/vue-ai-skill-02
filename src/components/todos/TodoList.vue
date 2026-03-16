<script setup lang="ts">
import TodoListItem from '@/components/todos/TodoListItem.vue'
import type { TodoItem } from '@/types/todo'

defineProps<{
  items: TodoItem[]
}>()

const emit = defineEmits<{
  toggle: [id: string]
  delete: [id: string]
}>()
</script>

<template>
  <div v-if="items.length" class="todo-list">
    <div class="list-head">
      <span>Task</span>
      <span>State</span>
      <span class="head-action">Action</span>
    </div>

    <div class="list-body">
      <TodoListItem
        v-for="item in items"
        :key="item.id"
        :todo="item"
        @toggle="emit('toggle', $event)"
        @delete="emit('delete', $event)"
      />
    </div>
  </div>

  <UEmpty
    v-else
    title="No tasks yet"
    description="Create your first task above and it will appear here immediately."
    variant="soft"
    class="empty-state"
  />
</template>

<style scoped>
.todo-list {
  display: grid;
  gap: 12px;
}

.list-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  gap: 16px;
  padding: 0 14px 10px;
  color: #8b8b97;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.head-action {
  justify-self: end;
}

.list-body {
  display: grid;
  gap: 12px;
}

.empty-state {
  padding-block: 20px;
}

@media (max-width: 720px) {
  .list-head {
    display: none;
  }
}
</style>
