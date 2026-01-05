<template>
  <div class="home">
    <section class="hero">
      <div class="container">
        <div class="hero__content">
          <h1 class="hero__title">Marco Desenvolvedor</h1>
          <p class="hero__subtitle">Desenvolvedor Front-End Vue.js</p>
          <p class="hero__description">
            Especialista em criar experiências web modernas e responsivas
          </p>
          <div class="hero__actions">
            <router-link to="/projects" class="btn btn--primary">Ver Projetos</router-link>
            <router-link to="/contact" class="btn btn--secondary">Contato</router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Home',
  mounted() {
    document.title = 'Marco - Desenvolvedor Vue.js'
  }
}
</script>

<style lang="scss" scoped>
@import './Home.scss';
</style>