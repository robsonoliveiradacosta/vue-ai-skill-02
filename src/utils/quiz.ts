import type { QuizOption, QuizQuestion, QuizQuestionViewModel } from '../types/quiz'

function decodeHtml(value: string) {
  if (typeof document === 'undefined') {
    return value
  }

  const parser = document.createElement('textarea')
  parser.innerHTML = value
  return parser.value
}

function shuffleOptions(options: QuizOption[]) {
  const shuffled = [...options]

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    const current = shuffled[index]

    if (!current) {
      continue
    }

    const replacement = shuffled[randomIndex]

    if (!replacement) {
      continue
    }

    shuffled[index] = replacement
    shuffled[randomIndex] = current
  }

  return shuffled
}

export function normalizeQuestion(question: QuizQuestion, index: number): QuizQuestionViewModel {
  const options = shuffleOptions(
    [question.correct_answer, ...question.incorrect_answers].map((answer, answerIndex) => ({
      id: `${index}-${answerIndex}`,
      text: decodeHtml(answer),
    })),
  )

  return {
    id: `${question.category}-${index}`,
    category: decodeHtml(question.category),
    difficulty: decodeHtml(question.difficulty),
    prompt: decodeHtml(question.question),
    correctAnswer: decodeHtml(question.correct_answer),
    options,
  }
}
