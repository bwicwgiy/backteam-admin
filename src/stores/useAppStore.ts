import { create } from 'zustand'

type ThemeMode = 'light' | 'dark'

function getStoredTheme(): ThemeMode {
  return (localStorage.getItem('app_theme') as ThemeMode) || 'light'
}

function setStoredTheme(theme: ThemeMode) {
  localStorage.setItem('app_theme', theme)
}

interface AppState {
  collapsed: boolean
  theme: ThemeMode
  toggleCollapsed: () => void
  setTheme: (theme: ThemeMode) => void
}

export const useAppStore = create<AppState>((set) => ({
  collapsed: false,
  theme: getStoredTheme(),
  toggleCollapsed: () => set((s) => ({ collapsed: !s.collapsed })),
  setTheme: (theme) => {
    setStoredTheme(theme)
    set({ theme })
  },
}))
