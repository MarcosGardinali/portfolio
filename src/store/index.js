import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', {
  state: () => ({
    mobileMenuOpen: false,
    theme: 'light'
  }),

  getters: {
    isMobileMenuOpen: (state) => state.mobileMenuOpen,
    currentTheme: (state) => state.theme,
    isDarkTheme: (state) => state.theme === 'dark'
  },

  actions: {
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
    },

    closeMobileMenu() {
      this.mobileMenuOpen = false
    },

    setTheme(theme) {
      this.theme = theme
    }
  }
})