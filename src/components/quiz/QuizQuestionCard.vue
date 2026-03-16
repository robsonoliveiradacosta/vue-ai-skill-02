<script setup lang="ts">
import type { QuizQuestionViewModel } from '../../types/quiz'

const props = defineProps<{
  question: QuizQuestionViewModel
  progressLabel: string
  score: number
  hasSubmittedAnswer: boolean
  selectedAnswer: string
}>()

const emit = defineEmits<{
  answer: [answer: string]
  next: []
}>()

function getOptionState(option: string) {
  if (!props.hasSubmittedAnswer) {
    return 'idle'
  }

  if (option === props.question.correctAnswer) {
    return 'correct'
  }

  if (option === props.selectedAnswer) {
    return 'incorrect'
  }

  return 'muted'
}
</script>

<template>
  <section class="question-card">
    <header class="question-header">
      <div class="metric-pill">
        <span>{{ question.category }}</span>
        <strong>{{ question.difficulty }}</strong>
      </div>
      <div class="metric-row">
        <span class="metric-stat">Question {{ progressLabel }}</span>
        <span class="metric-stat">Score {{ score }}</span>
      </div>
    </header>

    <h2 class="question-title">{{ question.prompt }}</h2>

    <div class="option-list">
      <button
        v-for="option in question.options"
        :key="option.id"
        class="option-button"
        :class="`option-${getOptionState(option.text)}`"
        :disabled="hasSubmittedAnswer"
        @click="emit('answer', option.text)"
      >
        {{ option.text }}
      </button>
    </div>

    <footer v-if="hasSubmittedAnswer" class="question-footer">
      <p class="answer-feedback">
        <span v-if="selectedAnswer === question.correctAnswer">Correct.</span>
        <span v-else>Correct answer: {{ question.correctAnswer }}</span>
      </p>

      <button class="next-button" type="button" @click="emit('next')">
        Next question
      </button>
    </footer>
  </section>
</template>

<style scoped>
.question-card {
  display: grid;
  gap: 1.4rem;
  padding: 1.5rem;
  border-radius: 28px;
  background: var(--question-card-background, rgba(15, 23, 42, 0.94));
  color: var(--question-card-text, #e2e8f0);
  box-shadow: var(--question-card-shadow, 0 24px 60px rgba(15, 23, 42, 0.2));
}

.question-header,
.metric-row,
.question-footer {
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}

.metric-pill {
  display: inline-flex;
  gap: 0.6rem;
  align-items: center;
  padding: 0.45rem 0.8rem;
  border-radius: 999px;
  background: var(--question-pill-background, rgba(30, 41, 59, 0.9));
  text-transform: capitalize;
}

.metric-row {
  color: var(--question-muted-text, #94a3b8);
  font-size: 0.95rem;
}

.question-title {
  margin: 0;
  font-size: clamp(1.4rem, 3vw, 2.1rem);
  line-height: 1.15;
}

.option-list {
  display: grid;
  gap: 0.85rem;
}

.option-button,
.next-button {
  border: none;
  border-radius: 18px;
  font: inherit;
}

.option-button {
  padding: 1rem 1.1rem;
  text-align: left;
  cursor: pointer;
  background: var(--option-background, rgba(30, 41, 59, 0.88));
  color: inherit;
  transition:
    transform 140ms ease,
    background 140ms ease;
}

.option-button:hover:enabled {
  transform: translateY(-2px);
  background: var(--option-hover-background, rgba(51, 65, 85, 0.96));
}

.option-button:disabled {
  cursor: default;
}

.option-correct {
  background: rgba(20, 184, 166, 0.28);
}

.option-incorrect {
  background: rgba(248, 113, 113, 0.28);
}

.option-muted {
  opacity: 0.6;
}

.answer-feedback {
  margin: 0;
  color: var(--question-feedback, #cbd5e1);
}

.next-button {
  padding: 0.9rem 1.2rem;
  background: var(--question-button-background, linear-gradient(135deg, #f59e0b, #ea580c));
  color: var(--question-button-text, #fff7ed);
  font-weight: 700;
  cursor: pointer;
}
</style>
