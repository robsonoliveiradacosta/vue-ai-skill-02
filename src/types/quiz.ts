export interface QuizCategory {
  id: number
  name: string
}

export interface QuizQuestion {
  category: string
  type: 'multiple'
  difficulty: 'easy' | 'medium' | 'hard'
  question: string
  correct_answer: string
  incorrect_answers: string[]
}

export interface QuizOption {
  id: string
  text: string
}

export interface QuizQuestionViewModel {
  id: string
  category: string
  difficulty: string
  prompt: string
  correctAnswer: string
  options: QuizOption[]
}

export interface QuizSettings {
  amount: number
  categoryId: number
  difficulty: '' | 'easy' | 'medium' | 'hard'
}
