import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import type { TodoItem } from '@/types/todo'

const STORAGE_KEY = 'todo-app.items'

function parseStoredTodos(raw: string | null): TodoItem[] {
  if (!raw) {
    return []
  }

  try {
    const parsed = JSON.parse(raw)

    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed.filter((item): item is TodoItem => {
      return (
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'string' &&
        typeof item.title === 'string' &&
        typeof item.completed === 'boolean' &&
        typeof item.createdAt === 'string'
      )
    })
  } catch {
    return []
  }
}

function createTodoId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }

  return `todo-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export const useTodosStore = defineStore('todos', () => {
  const items = ref<TodoItem[]>([])
  const hydrated = ref(false)

  const totalCount = computed(() => items.value.length)
  const completedCount = computed(() => items.value.filter((item) => item.completed).length)
  const activeCount = computed(() => totalCount.value - completedCount.value)

  function persist() {
    if (typeof localStorage === 'undefined') {
      return
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
  }

  function hydrate() {
    if (hydrated.value || typeof localStorage === 'undefined') {
      hydrated.value = true
      return
    }

    items.value = parseStoredTodos(localStorage.getItem(STORAGE_KEY))
    hydrated.value = true
  }

  function addTodo(title: string) {
    const trimmedTitle = title.trim()

    if (!trimmedTitle) {
      return
    }

    items.value = [
      {
        id: createTodoId(),
        title: trimmedTitle,
        completed: false,
        createdAt: new Date().toISOString(),
      },
      ...items.value,
    ]

    persist()
  }

  function toggleTodo(id: string) {
    const todo = items.value.find((item) => item.id === id)

    if (!todo) {
      return
    }

    todo.completed = !todo.completed
    persist()
  }

  function deleteTodo(id: string) {
    items.value = items.value.filter((item) => item.id !== id)
    persist()
  }

  return {
    items,
    hydrated,
    totalCount,
    completedCount,
    activeCount,
    hydrate,
    addTodo,
    toggleTodo,
    deleteTodo,
  }
})
