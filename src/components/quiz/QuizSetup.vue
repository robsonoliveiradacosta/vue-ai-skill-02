<script setup lang="ts">
import { reactive, toRefs } from 'vue'

import type { QuizCategory, QuizSettings } from '../../types/quiz'

const props = defineProps<{
  categories: QuizCategory[]
  disabled?: boolean
}>()

const emit = defineEmits<{
  start: [settings: QuizSettings]
}>()

const questionOptions = [5, 7, 10, 15]

const form = reactive<QuizSettings>({
  amount: 5,
  categoryId: props.categories[0]?.id ?? 9,
  difficulty: '',
})

const { amount, categoryId, difficulty } = toRefs(form)

function handleSubmit() {
  emit('start', {
    amount: amount.value,
    categoryId: categoryId.value,
    difficulty: difficulty.value,
  })
}
</script>

<template>
  <form class="setup-card" @submit.prevent="handleSubmit">
    <div class="setup-copy">
      <p class="setup-eyebrow">Topic-driven training</p>
      <h1 class="setup-title">Build a sharper quiz session in under five minutes.</h1>
      <p class="setup-description">
        Choose a topic from OpenTDB, set the pace, and answer a focused set of multiple-choice
        questions.
      </p>
    </div>

    <div class="setup-grid">
      <label class="field">
        <span class="field-label">Topic</span>
        <select v-model.number="categoryId" class="field-input" :disabled="disabled">
          <option v-for="category in categories" :key="category.id" :value="category.id">
            {{ category.name }}
          </option>
        </select>
      </label>

      <label class="field">
        <span class="field-label">Difficulty</span>
        <select v-model="difficulty" class="field-input" :disabled="disabled">
          <option value="">Mixed</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </label>

      <label class="field">
        <span class="field-label">Questions</span>
        <select
          v-model.number="amount"
          class="field-input"
          :disabled="disabled"
        >
          <option v-for="option in questionOptions" :key="option" :value="option">
            {{ option }} questions
          </option>
        </select>
      </label>
    </div>

    <button class="setup-button" type="submit" :disabled="disabled || !categories.length">
      Start quiz
    </button>
  </form>
</template>

<style scoped>
.setup-card {
  display: grid;
  gap: 1.5rem;
  padding: 1.5rem;
  border: 1px solid var(--setup-border, rgba(17, 24, 39, 0.08));
  border-radius: 28px;
  background: var(
    --setup-background,
    linear-gradient(180deg, rgba(255, 255, 255, 0.95), rgba(248, 250, 252, 0.92)),
    linear-gradient(135deg, rgba(251, 191, 36, 0.14), rgba(14, 165, 233, 0.08))
  );
  box-shadow: var(--setup-shadow, 0 22px 50px rgba(15, 23, 42, 0.12));
}

.setup-copy,
.setup-grid {
  display: grid;
  gap: 0.75rem;
}

.setup-eyebrow {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--setup-eyebrow, #0f766e);
}

.setup-title {
  margin: 0;
  font-size: clamp(2rem, 5vw, 3.6rem);
  line-height: 0.95;
  color: var(--setup-title, #111827);
}

.setup-description {
  margin: 0;
  max-width: 52ch;
  color: var(--setup-description, #475569);
  font-size: 1rem;
}

.setup-grid {
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
}

.field {
  display: grid;
  gap: 0.4rem;
}

.field-label {
  font-size: 0.9rem;
  color: var(--setup-label, #334155);
  font-weight: 600;
}

.field-input {
  width: 100%;
  padding: 0.85rem 1rem;
  border: 1px solid var(--setup-input-border, rgba(148, 163, 184, 0.35));
  border-radius: 16px;
  background: var(--setup-input-background, rgba(255, 255, 255, 0.92));
  font: inherit;
  color: var(--setup-input-text, #0f172a);
}

.setup-button {
  justify-self: start;
  padding: 0.95rem 1.4rem;
  border: none;
  border-radius: 999px;
  background: var(--setup-button-background, linear-gradient(135deg, #0f766e, #0369a1));
  color: var(--setup-button-text, #f8fafc);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.setup-button:disabled,
.field-input:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}
@media (max-width: 640px) {
  .setup-card {
    padding: 1.2rem;
  }

  .setup-grid {
    grid-template-columns: 1fr;
  }
}
</style>
