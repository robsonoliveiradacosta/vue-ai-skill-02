<script setup lang="ts">
import QuizQuestionCard from './QuizQuestionCard.vue'
import QuizSetup from './QuizSetup.vue'

import { useQuiz } from '../../composables/useQuiz'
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

function handleStart(settings: QuizSettings) {
  void startQuiz(settings)
}
</script>

<template>
  <main class="quiz-shell">
    <div class="background-orb background-orb-left"></div>
    <div class="background-orb background-orb-right"></div>

    <section class="quiz-layout">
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
          <button class="status-button" type="button" @click="resetQuiz">Build another quiz</button>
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
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  padding: 2rem 1rem 4rem;
  background:
    radial-gradient(circle at top left, rgba(20, 184, 166, 0.16), transparent 30%),
    radial-gradient(circle at top right, rgba(245, 158, 11, 0.18), transparent 30%),
    linear-gradient(180deg, #fffdf7 0%, #f8fafc 45%, #ecfeff 100%);
}

.quiz-layout {
  position: relative;
  z-index: 1;
  width: min(960px, 100%);
  margin: 0 auto;
  display: grid;
  gap: 1.25rem;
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
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid rgba(148, 163, 184, 0.22);
  color: #0f172a;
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

.status-button {
  border: none;
  border-radius: 999px;
  padding: 0.8rem 1.15rem;
  background: #0f172a;
  color: #f8fafc;
  font: inherit;
  cursor: pointer;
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
  background: rgba(45, 212, 191, 0.24);
}

.background-orb-right {
  top: 6rem;
  right: -8rem;
  background: rgba(251, 191, 36, 0.24);
}
</style>
