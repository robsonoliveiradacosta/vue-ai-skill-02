import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import ui from '@nuxt/ui/vue-plugin'
import { nextTick } from 'vue'

import App from '@/App.vue'
import router from '@/router'

function createLocalStorageMock() {
  const store = new Map<string, string>()

  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value)
    },
    removeItem: (key: string) => {
      store.delete(key)
    },
    clear: () => {
      store.clear()
    },
  }
}

describe('App', () => {
  beforeEach(() => {
    const storageMock = createLocalStorageMock()

    Object.defineProperty(window, 'localStorage', {
      value: storageMock,
      configurable: true,
    })
    Object.defineProperty(globalThis, 'localStorage', {
      value: storageMock,
      configurable: true,
    })

    localStorage.clear()
    setActivePinia(createPinia())
  })

  function mountApp() {
    return mount(App, {
      global: {
        plugins: [createPinia(), router, ui],
      },
    })
  }

  it('renders the empty state by default', () => {
    const wrapper = mountApp()

    expect(wrapper.text()).toContain('No tasks yet')
    expect(wrapper.text()).toContain('0 total')
    expect(wrapper.text()).toContain('0 active')
    expect(wrapper.text()).toContain('0 completed')
  })

  it('creates a task from the form', async () => {
    const wrapper = mountApp()

    await wrapper.get('input[aria-label="Task title"]').setValue('Ship the tech spec')
    await wrapper.get('form').trigger('submit')

    expect(wrapper.text()).toContain('Ship the tech spec')
    expect(wrapper.text()).toContain('1 total')
    expect(wrapper.text()).toContain('1 active')
  })

  it('toggles a task completion state', async () => {
    const wrapper = mountApp()

    await wrapper.get('input[aria-label="Task title"]').setValue('Review PR')
    await wrapper.get('form').trigger('submit')
    await wrapper.get('[role="checkbox"][aria-label="Mark Review PR as completed"]').trigger('click')

    expect(wrapper.text()).toContain('Done')
    expect(wrapper.text()).toContain('0 active')
    expect(wrapper.text()).toContain('1 completed')
  })

  it('deletes an existing task', async () => {
    const wrapper = mountApp()

    await wrapper.get('input[aria-label="Task title"]').setValue('Remove stale task')
    await wrapper.get('form').trigger('submit')
    await wrapper.get('button[aria-label="Delete Remove stale task"]').trigger('click')

    expect(wrapper.text()).toContain('No tasks yet')
    expect(wrapper.text()).not.toContain('Remove stale task')
  })

  it('hydrates tasks from localStorage on mount', async () => {
    localStorage.setItem(
      'todo-app.items',
      JSON.stringify([
        {
          id: 'todo-1',
          title: 'Persisted item',
          completed: true,
          createdAt: '2026-03-16T00:00:00.000Z',
        },
      ]),
    )

    const wrapper = mountApp()
    await nextTick()

    expect(wrapper.text()).toContain('Persisted item')
    expect(wrapper.text()).toContain('1 completed')
  })
})
