import { computed, onMounted, shallowRef, watch } from 'vue'

type ThemeMode = 'light' | 'dark'

const THEME_STORAGE_KEY = 'quiz-theme-mode'

function getPreferredTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'light'
  }

  const storedTheme =
    typeof window.localStorage?.getItem === 'function'
      ? window.localStorage.getItem(THEME_STORAGE_KEY)
      : null

  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme
  }

  return typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function useTheme() {
  const theme = shallowRef<ThemeMode>('light')

  const themeLabel = computed(() => (theme.value === 'light' ? 'Dark mode' : 'Light mode'))

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  onMounted(() => {
    theme.value = getPreferredTheme()
  })

  watch(
    theme,
    (value) => {
      if (typeof window === 'undefined') {
        return
      }

      if (typeof window.localStorage?.setItem === 'function') {
        window.localStorage.setItem(THEME_STORAGE_KEY, value)
      }

      document.documentElement.style.colorScheme = value
    },
    { immediate: true },
  )

  return {
    theme,
    themeLabel,
    toggleTheme,
  }
}
