<template>
  <div class="projects">
    <div class="container">
      <section class="projects__header">
        <h1>Projetos</h1>
        <p>Alguns dos meus trabalhos mais recentes</p>
      </section>

      <section class="projects__content">
        <div class="projects-grid">
          <div v-for="project in projects" :key="project.id" class="project-card">
            <div class="project-image">
              <img :src="project.image" :alt="project.title" />
            </div>
            <div class="project-info">
              <div class="project-header">
                <h3>{{ project.title }}</h3>
                <span class="status-badge" :class="project.status === 'Público' ? 'status--public' : 'status--private'">
                  {{ project.status }}
                </span>
              </div>
              <p>{{ project.description }}</p>
              <div class="project-tech">
                <span v-for="tech in project.technologies" :key="tech" class="tech-badge">
                  {{ tech }}
                </span>
              </div>
              <div v-if="project.github" class="project-link">
                <a :href="project.github" target="_blank" class="btn btn--primary">
                  Ver no GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Projects',
  data() {
    return {
      projects: [
        {
          id: 1,
          title: 'Primordial Duck Hunter',
          description: 'Sistema completo para monitoramento e captura de Patos Primordiais com telemetria de drones e processamento em tempo real.',
          technologies: ['Vue.js', 'Node.js', 'MySQL', 'Docker', 'Azure'],
          status: 'Público',
          github: 'https://github.com/MarcosGardinali/primordial-duck-hunter',
          image: 'https://via.placeholder.com/400x250/A3B087/313647?text=Duck+Hunter'
        },
        {
          id: 2,
          title: 'Vue Project Scripts',
          description: 'Biblioteca CLI para automação de workflows Front-End, otimizando produtividade e padronização de projetos Vue.js.',
          technologies: ['Node.js', 'CLI', 'npm'],
          status: 'Público',
          github: 'https://github.com/MarcosGardinali/VueProjectScripts',
          image: 'https://via.placeholder.com/400x250/435663/FFF8D4?text=Vue+CLI'
        },
        {
          id: 3,
          title: 'ClotheSystem',
          description: 'Sistema para controle de condicionais em lojas de roupas com foco em arquitetura modular e gestão operacional.',
          technologies: ['Vue.js', 'C#', 'MySQL'],
          status: 'Privado',
          github: null,
          image: 'https://via.placeholder.com/400x250/313647/A3B087?text=ClotheSystem'
        },
        {
          id: 4,
          title: 'My Games',
          description: 'Sistema de gerenciamento de jogos para dispositivos móveis com arquitetura cliente-servidor containerizada.',
          technologies: ['Ionic', 'Angular', 'Node.js', 'MySQL', 'Docker'],
          status: 'Público',
          github: 'https://github.com/MarcosGardinali/my-games',
          image: 'https://via.placeholder.com/400x250/435663/A3B087?text=My+Games'
        }
      ]
    }
  },
  mounted() {
    document.title = 'Projetos - Marco Desenvolvedor'
  }
}
</script>

<style lang="scss" scoped>
@import './Projects.scss';
</style>