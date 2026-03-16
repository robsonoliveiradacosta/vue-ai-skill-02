<script setup lang="ts">
import QuizQuestionCard from './QuizQuestionCard.vue'
import QuizSetup from './QuizSetup.vue'

import { useQuiz } from '../../composables/useQuiz'
import { useTheme } from '../../composables/useTheme'
import type { QuizSettings } from '../../types/quiz'

const {
  categories,
  currentQuestion,
  score,
  isFinished,
  isCategoryLoading,
  isQuizLoading,
  categoryError,
  quizError,
  hasSubmittedAnswer,
  selectedAnswer,
  progressLabel,
  loadCategories,
  startQuiz,
  submitAnswer,
  goToNextQuestion,
  resetQuiz,
} = useQuiz()
const { theme, themeLabel, toggleTheme } = useTheme()

function handleStart(settings: QuizSettings) {
  void startQuiz(settings)
}
</script>

<template>
  <main class="quiz-shell" :data-theme="theme">
    <div class="background-orb background-orb-left"></div>
    <div class="background-orb background-orb-right"></div>

    <section class="quiz-layout">
      <div class="toolbar">
        <button class="theme-button" type="button" @click="toggleTheme">
          {{ themeLabel }}
        </button>
      </div>

      <QuizSetup
        :categories="[...categories]"
        :disabled="isCategoryLoading || isQuizLoading"
        @start="handleStart"
      />

      <div class="status-stack">
        <p v-if="isCategoryLoading" class="status-card">Loading quiz topics...</p>
        <div v-else-if="categoryError" class="status-card status-card-error">
          <p class="status-copy">{{ categoryError }}</p>
          <button class="status-button" type="button" @click="loadCategories">Retry topics</button>
        </div>

        <p v-if="isQuizLoading" class="status-card">Loading questions...</p>
        <div v-else-if="quizError" class="status-card status-card-error">
          <p class="status-copy">{{ quizError }}</p>
        </div>

        <div v-if="isFinished" class="status-card status-card-success">
          <p class="status-copy">
            Session complete. You scored {{ score }} out of {{ progressLabel.split('/')[1]?.trim() }}.
          </p>
          <button class="status-button status-button-secondary" type="button" @click="resetQuiz">
            Build another quiz
          </button>
        </div>
      </div>

      <QuizQuestionCard
        v-if="currentQuestion && !isFinished"
        :question="currentQuestion"
        :progress-label="progressLabel"
        :score="score"
        :has-submitted-answer="hasSubmittedAnswer"
        :selected-answer="selectedAnswer"
        @answer="submitAnswer"
        @next="goToNextQuestion"
      />
    </section>
  </main>
</template>

<style scoped>
.quiz-shell {
  --shell-background:
    radial-gradient(circle at top left, rgba(20, 184, 166, 0.16), transparent 30%),
    radial-gradient(circle at top right, rgba(245, 158, 11, 0.18), transparent 30%),
    linear-gradient(180deg, #fffdf7 0%, #f8fafc 45%, #ecfeff 100%);
  --status-background: rgba(255, 255, 255, 0.86);
  --status-border: rgba(148, 163, 184, 0.22);
  --status-text: #0f172a;
  --status-button-background: #f8fafc;
  --status-button-text: #0f172a;
  --theme-button-background: rgba(255, 255, 255, 0.75);
  --theme-button-text: #0f172a;
  --orb-left: rgba(45, 212, 191, 0.24);
  --orb-right: rgba(251, 191, 36, 0.24);
  --setup-background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.95), rgba(248, 250, 252, 0.92)),
    linear-gradient(135deg, rgba(251, 191, 36, 0.14), rgba(14, 165, 233, 0.08));
  --setup-border: rgba(17, 24, 39, 0.08);
  --setup-shadow: 0 22px 50px rgba(15, 23, 42, 0.12);
  --setup-eyebrow: #0f766e;
  --setup-title: #111827;
  --setup-description: #475569;
  --setup-label: #334155;
  --setup-input-border: rgba(148, 163, 184, 0.35);
  --setup-input-background: rgba(255, 255, 255, 0.92);
  --setup-input-text: #0f172a;
  --setup-button-background: linear-gradient(135deg, #0f766e, #0369a1);
  --setup-button-text: #f8fafc;
  --question-card-background: rgba(248, 250, 252, 0.95);
  --question-card-text: #0f172a;
  --question-card-shadow: 0 24px 60px rgba(15, 23, 42, 0.12);
  --question-pill-background: rgba(226, 232, 240, 0.95);
  --question-muted-text: #475569;
  --option-background: rgba(226, 232, 240, 0.9);
  --option-hover-background: rgba(203, 213, 225, 0.95);
  --question-feedback: #334155;
  --question-button-background: linear-gradient(135deg, #0f766e, #0369a1);
  --question-button-text: #f8fafc;
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  padding: 2rem 1rem 4rem;
  background: var(--shell-background);
}

.quiz-shell[data-theme='dark'] {
  --shell-background:
    radial-gradient(circle at top left, rgba(13, 148, 136, 0.18), transparent 30%),
    radial-gradient(circle at top right, rgba(234, 88, 12, 0.16), transparent 28%),
    linear-gradient(180deg, #020617 0%, #0f172a 50%, #111827 100%);
  --status-background: rgba(15, 23, 42, 0.78);
  --status-border: rgba(100, 116, 139, 0.35);
  --status-text: #e2e8f0;
  --status-button-background: #0f172a;
  --status-button-text: #f8fafc;
  --theme-button-background: rgba(15, 23, 42, 0.72);
  --theme-button-text: #e2e8f0;
  --orb-left: rgba(13, 148, 136, 0.28);
  --orb-right: rgba(249, 115, 22, 0.2);
  --setup-background:
    linear-gradient(180deg, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.82)),
    linear-gradient(135deg, rgba(13, 148, 136, 0.18), rgba(37, 99, 235, 0.14));
  --setup-border: rgba(100, 116, 139, 0.28);
  --setup-shadow: 0 22px 50px rgba(2, 6, 23, 0.35);
  --setup-eyebrow: #5eead4;
  --setup-title: #f8fafc;
  --setup-description: #cbd5e1;
  --setup-label: #e2e8f0;
  --setup-input-border: rgba(100, 116, 139, 0.4);
  --setup-input-background: rgba(15, 23, 42, 0.82);
  --setup-input-text: #f8fafc;
  --setup-button-background: linear-gradient(135deg, #14b8a6, #2563eb);
  --setup-button-text: #eff6ff;
  --question-card-background: rgba(15, 23, 42, 0.94);
  --question-card-text: #e2e8f0;
  --question-card-shadow: 0 24px 60px rgba(2, 6, 23, 0.28);
  --question-pill-background: rgba(30, 41, 59, 0.9);
  --question-muted-text: #94a3b8;
  --option-background: rgba(30, 41, 59, 0.88);
  --option-hover-background: rgba(51, 65, 85, 0.96);
  --question-feedback: #cbd5e1;
  --question-button-background: linear-gradient(135deg, #f59e0b, #ea580c);
  --question-button-text: #fff7ed;
}

.quiz-layout {
  position: relative;
  z-index: 1;
  width: min(960px, 100%);
  margin: 0 auto;
  display: grid;
  gap: 1.25rem;
}

.toolbar {
  display: flex;
  justify-content: flex-end;
}

.status-stack {
  display: grid;
  gap: 1rem;
}

.status-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin: 0;
  padding: 1rem 1.2rem;
  border-radius: 22px;
  background: var(--status-background);
  border: 1px solid var(--status-border);
  color: var(--status-text);
}

.status-card-error {
  border-color: rgba(239, 68, 68, 0.25);
}

.status-card-success {
  border-color: rgba(13, 148, 136, 0.28);
}

.status-copy {
  margin: 0;
}

.theme-button,
.status-button {
  border: none;
  border-radius: 999px;
  padding: 0.8rem 1.15rem;
  font: inherit;
  cursor: pointer;
}

.theme-button {
  background: var(--theme-button-background);
  color: var(--theme-button-text);
  border: 1px solid var(--status-border);
  backdrop-filter: blur(12px);
}

.status-button {
  background: var(--status-button-background);
  color: var(--status-button-text);
}

.status-button-secondary {
  background: var(--status-background);
  color: var(--status-text);
  border: 1px solid var(--status-border);
}

.background-orb {
  position: absolute;
  width: 22rem;
  height: 22rem;
  border-radius: 999px;
  filter: blur(22px);
  opacity: 0.55;
}

.background-orb-left {
  top: -4rem;
  left: -6rem;
  background: var(--orb-left);
}

.background-orb-right {
  top: 6rem;
  right: -8rem;
  background: var(--orb-right);
}

@media (max-width: 640px) {
  .toolbar {
    justify-content: stretch;
  }

  .theme-button {
    width: 100%;
  }
}
</style>
