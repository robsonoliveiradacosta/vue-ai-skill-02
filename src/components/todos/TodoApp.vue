<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'

import TodoCreateForm from '@/components/todos/TodoCreateForm.vue'
import TodoList from '@/components/todos/TodoList.vue'
import TodoSummary from '@/components/todos/TodoSummary.vue'
import { useTodosStore } from '@/stores/todos'

const todosStore = useTodosStore()
const { items, activeCount, completedCount, totalCount } = storeToRefs(todosStore)

const statusLabel = computed(() => {
  if (totalCount.value === 0) {
    return 'No tasks queued'
  }

  if (activeCount.value === 0) {
    return 'Everything is done'
  }

  return `${activeCount.value} task${activeCount.value === 1 ? '' : 's'} in focus`
})

onMounted(() => {
  todosStore.hydrate()
})
</script>

<template>
  <main class="todo-page">
    <section class="todo-shell">
      <header class="hero">
        <div>
          <p class="eyebrow">Monthly checklist</p>
          <h1 class="title">Welcome back!</h1>
          <p class="subtitle">Add, complete, and clear tasks without leaving this board.</p>
        </div>

        <div class="status-pill">
          <span class="status-label">Status</span>
          <strong>{{ statusLabel }}</strong>
        </div>
      </header>

      <TodoCreateForm @create="todosStore.addTodo" />

      <TodoSummary
        :total-count="totalCount"
        :active-count="activeCount"
        :completed-count="completedCount"
      />

      <UCard class="list-card">
        <template #header>
          <div class="section-header">
            <div>
              <h2 class="section-title">Task board</h2>
              <p class="section-copy">Keep momentum by finishing the active list one item at a time.</p>
            </div>

            <UBadge color="neutral" variant="soft" class="section-badge">
              {{ totalCount }} total
            </UBadge>
          </div>
        </template>

        <TodoList
          :items="items"
          @toggle="todosStore.toggleTodo"
          @delete="todosStore.deleteTodo"
        />
      </UCard>
    </section>
  </main>
</template>

<style scoped>
.todo-page {
  min-height: 100vh;
  padding: 32px 20px 56px;
}

.todo-shell {
  width: min(1100px, 100%);
  margin: 0 auto;
}

.hero {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 24px;
}

.eyebrow {
  margin: 0 0 8px;
  color: #a1a1aa;
  font-size: 0.82rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.title {
  margin: 0;
  font-size: clamp(2.4rem, 5vw, 3.8rem);
  line-height: 0.95;
}

.subtitle {
  max-width: 36rem;
  margin: 12px 0 0;
  color: #b4b4bc;
  font-size: 1rem;
}

.status-pill {
  min-width: 220px;
  align-self: flex-start;
  padding: 16px 18px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  background: rgba(24, 24, 27, 0.72);
  backdrop-filter: blur(18px);
}

.status-label {
  display: block;
  margin-bottom: 6px;
  color: #8b8b97;
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.list-card {
  border-color: rgba(255, 255, 255, 0.08);
  background: rgba(9, 9, 11, 0.78);
}

.section-header {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
}

.section-title {
  margin: 0;
  font-size: 1.15rem;
}

.section-copy {
  margin: 6px 0 0;
  color: #a1a1aa;
  font-size: 0.95rem;
}

.section-badge {
  white-space: nowrap;
}

@media (max-width: 720px) {
  .todo-page {
    padding-inline: 14px;
  }

  .hero {
    flex-direction: column;
  }

  .status-pill {
    width: 100%;
  }

  .section-header {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
