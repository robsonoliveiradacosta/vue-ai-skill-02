import { computed, onMounted, readonly, ref, shallowRef } from 'vue'

import type { QuizCategory, QuizQuestion, QuizQuestionViewModel, QuizSettings } from '../types/quiz'
import { normalizeQuestion } from '../utils/quiz'

interface CategoryResponse {
  trivia_categories: QuizCategory[]
}

interface QuestionResponse {
  response_code: number
  results: QuizQuestion[]
}

const CATEGORY_ENDPOINT = 'https://opentdb.com/api_category.php'
const QUESTION_ENDPOINT = 'https://opentdb.com/api.php'

export function useQuiz() {
  const categories = ref<QuizCategory[]>([])
  const questions = ref<QuizQuestionViewModel[]>([])
  const currentIndex = shallowRef(0)
  const score = shallowRef(0)
  const isCategoryLoading = shallowRef(false)
  const isQuizLoading = shallowRef(false)
  const categoryError = shallowRef('')
  const quizError = shallowRef('')
  const hasSubmittedAnswer = shallowRef(false)
  const selectedAnswer = shallowRef('')

  const currentQuestion = computed(() => questions.value[currentIndex.value] ?? null)
  const progressLabel = computed(() => {
    if (!questions.value.length) {
      return '0 / 0'
    }

    return `${currentIndex.value + 1} / ${questions.value.length}`
  })
  const isFinished = computed(
    () => questions.value.length > 0 && currentIndex.value >= questions.value.length,
  )

  async function loadCategories() {
    isCategoryLoading.value = true
    categoryError.value = ''

    try {
      const response = await fetch(CATEGORY_ENDPOINT)

      if (!response.ok) {
        throw new Error('Unable to load quiz topics.')
      }

      const data = (await response.json()) as CategoryResponse
      categories.value = data.trivia_categories
    } catch (error) {
      categoryError.value =
        error instanceof Error ? error.message : 'Unable to load quiz topics right now.'
    } finally {
      isCategoryLoading.value = false
    }
  }

  async function startQuiz(settings: QuizSettings) {
    isQuizLoading.value = true
    quizError.value = ''
    questions.value = []
    currentIndex.value = 0
    score.value = 0
    hasSubmittedAnswer.value = false
    selectedAnswer.value = ''

    const params = new URLSearchParams({
      amount: String(settings.amount),
      category: String(settings.categoryId),
      type: 'multiple',
    })

    if (settings.difficulty) {
      params.set('difficulty', settings.difficulty)
    }

    try {
      const response = await fetch(`${QUESTION_ENDPOINT}?${params.toString()}`)

      if (!response.ok) {
        throw new Error('Unable to load questions.')
      }

      const data = (await response.json()) as QuestionResponse

      if (!data.results.length || data.response_code !== 0) {
        throw new Error('No questions were returned for that topic. Try a different difficulty.')
      }

      questions.value = data.results.map(normalizeQuestion)
    } catch (error) {
      quizError.value =
        error instanceof Error ? error.message : 'Unable to load questions right now.'
    } finally {
      isQuizLoading.value = false
    }
  }

  function submitAnswer(answer: string) {
    if (!currentQuestion.value || hasSubmittedAnswer.value) {
      return
    }

    selectedAnswer.value = answer
    hasSubmittedAnswer.value = true

    if (answer === currentQuestion.value.correctAnswer) {
      score.value += 1
    }
  }

  function goToNextQuestion() {
    if (!questions.value.length || !hasSubmittedAnswer.value) {
      return
    }

    currentIndex.value += 1
    hasSubmittedAnswer.value = false
    selectedAnswer.value = ''
  }

  function resetQuiz() {
    questions.value = []
    currentIndex.value = 0
    score.value = 0
    quizError.value = ''
    hasSubmittedAnswer.value = false
    selectedAnswer.value = ''
  }

  onMounted(() => {
    void loadCategories()
  })

  return {
    categories: readonly(categories),
    questions: readonly(questions),
    currentQuestion,
    currentIndex,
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
  }
}
