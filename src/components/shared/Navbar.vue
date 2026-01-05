<template>
  <nav class="navbar">
    <div class="container">
      <div class="navbar__content">
        <router-link to="/" class="navbar__logo">
          Marco Dev
        </router-link>

        <ul class="navbar__menu" :class="{ 'navbar__menu--open': uiStore.isMobileMenuOpen }">
          <li><router-link to="/" @click="uiStore.closeMobileMenu">Home</router-link></li>
          <li><router-link to="/about" @click="uiStore.closeMobileMenu">Sobre</router-link></li>
          <li><router-link to="/skills" @click="uiStore.closeMobileMenu">Habilidades</router-link></li>
          <li><router-link to="/projects" @click="uiStore.closeMobileMenu">Projetos</router-link></li>
          <li><router-link to="/contact" @click="uiStore.closeMobileMenu">Contato</router-link></li>
        </ul>

        <button 
          class="navbar__toggle"
          @click="uiStore.toggleMobileMenu"
          :class="{ 'navbar__toggle--active': uiStore.isMobileMenuOpen }"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  </nav>
</template>

<script>
import { useUiStore } from '@/store'

export default {
  name: 'Navbar',
  setup() {
    const uiStore = useUiStore()
    return { uiStore }
  }
}
</script>

<style lang="scss" scoped>
@import './Navbar.scss';
</style>