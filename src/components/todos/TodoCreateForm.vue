<script setup lang="ts">
import { computed, shallowRef, useTemplateRef } from 'vue'

const emit = defineEmits<{
  create: [title: string]
}>()

const title = shallowRef('')
const inputRef = useTemplateRef('taskInput')

const normalizedTitle = computed(() => title.value.trim())
const isSubmitDisabled = computed(() => !normalizedTitle.value)

function submitForm() {
  if (!normalizedTitle.value) {
    return
  }

  emit('create', normalizedTitle.value)
  title.value = ''
  inputRef.value?.inputRef?.focus()
}
</script>

<template>
  <UCard class="create-card">
    <form class="create-form" @submit.prevent="submitForm">
      <div class="form-copy">
        <p class="form-label">New task</p>
        <h2 class="form-title">Capture the next piece of work before it disappears.</h2>
      </div>

      <div class="form-controls">
        <UInput
          ref="taskInput"
          v-model="title"
          name="task"
          size="xl"
          color="neutral"
          class="task-input"
          placeholder="Add a task..."
          aria-label="Task title"
        />

        <UButton
          type="submit"
          size="xl"
          color="neutral"
          :disabled="isSubmitDisabled"
          class="submit-button"
        >
          Add task
        </UButton>
      </div>
    </form>
  </UCard>
</template>

<style scoped>
.create-card {
  margin-bottom: 20px;
  border-color: rgba(255, 255, 255, 0.08);
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.01)),
    rgba(12, 12, 14, 0.78);
}

.create-form {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: end;
}

.form-copy {
  max-width: 28rem;
}

.form-label {
  margin: 0 0 10px;
  color: #8b8b97;
  font-size: 0.84rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.form-title {
  margin: 0;
  font-size: 1.2rem;
  line-height: 1.2;
}

.form-controls {
  display: flex;
  gap: 12px;
  flex: 1;
  align-items: center;
}

.task-input {
  flex: 1;
}

.submit-button {
  white-space: nowrap;
}

@media (max-width: 720px) {
  .create-form,
  .form-controls {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
