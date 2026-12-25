import { ref, watchEffect } from 'vue'

const STORAGE_KEY = 'theme'
const systemDark = window.matchMedia('(prefers-color-scheme: dark)')

// localStorage puede estar bloqueado por el navegador; el sitio funciona igual.
const readSaved = () => {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

const systemTheme = () => (systemDark.matches ? 'dark' : 'light')

// index.html ya aplicó el tema antes de cargar la app, para evitar un destello.
const theme = ref(document.documentElement.dataset.theme || systemTheme())

watchEffect(() => {
  document.documentElement.dataset.theme = theme.value
})

// Mientras no se elija un modo, se sigue el del sistema.
systemDark.addEventListener('change', () => {
  if (!readSaved()) theme.value = systemTheme()
})

export function useTheme() {
  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(STORAGE_KEY, theme.value)
    } catch {
      // Sin almacenamiento, la elección dura hasta recargar.
    }
  }

  return { theme, toggleTheme }
}
