<template>
  <div class="about">
    <div class="container">
      <section class="about__header">
        <h1>Sobre mim</h1>
        <p>Desenvolvedor Front-End com foco em Vue.js</p>
      </section>

      <section class="about__content">
        <div class="about__card">
          <div class="card-header">
            <h2>Front-end Developer</h2>
            <span class="specialty">Vue.js</span>
          </div>
          
          <div class="intro">
            <p>Desenvolvedor front-end especializado em Vue.js, focado na construção de interfaces modernas, performáticas e escaláveis.</p>
          </div>

          <div class="tech-stack">
            <h3>Stack Principal</h3>
            <ul class="tech-list">
              <li><span class="highlight">Vue.js</span> (Options API)</li>
              <li><span class="highlight">Pinia</span> (state management)</li>
              <li>APIs REST</li>
              <li>Arquitetura modular</li>
              <li>Performance & UX</li>
            </ul>
          </div>

          <div class="experience">
            <p>Experiência com <span class="highlight">Leaflet</span> para mapas interativos, <span class="highlight">Chart.js</span> para dashboards, integração com serviços externos e fluxos complexos de dados. Foco em código limpo, manutenibilidade e decisões técnicas alinhadas aos objetivos de negócio.</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
export default {
  name: 'About',
  mounted() {
    document.title = 'Sobre - Marco Desenvolvedor'
  }
}
</script>

<style lang="scss" scoped>
@import './About.scss';
</style>