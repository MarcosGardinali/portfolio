<template>
  <div class="skills">
    <div class="container">
      <section class="skills__header">
        <h1>Habilidades</h1>
        <p>Tecnologias e ferramentas que domino</p>
      </section>

      <section class="skills__content">
        <div v-for="category in skillCategories" :key="category.name" class="skill-category">
          <h2>{{ category.name }}</h2>
          <div class="skills-grid">
            <div v-for="skill in category.skills" :key="skill.name" class="skill-item">
              <div class="skill-icon">
                <img :src="skill.icon" :alt="skill.name" />
              </div>
              <h3>{{ skill.name }}</h3>
              <div class="skill-description">
                <p>{{ skill.description }}</p>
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
  name: 'Skills',
  data() {
    return {
      skillCategories: [
        {
          name: 'Front-end',
          skills: [
            {
              name: 'Vue.js',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg',
              description: 'Framework principal do meu stack Front-end. Experiência sólida na construção de aplicações modernas e escaláveis, utilizando boas práticas de componentização, organização modular, Composition API, gerenciamento de estado e integração com APIs REST.'
            },
            {
              name: 'Pinia',
              icon: 'https://pinia.vuejs.org/logo.svg',
              description: 'Gerenciamento de estado aplicado em projetos Vue, com foco em previsibilidade, organização do fluxo de dados e escalabilidade da aplicação. Utilizado em conjunto com arquitetura modular e consumo de APIs.'
            },
            {
              name: 'JavaScript',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
              description: 'Base do desenvolvimento Front-end, com domínio dos conceitos essenciais da linguagem, manipulação de dados, controle de fluxo, integração com APIs e escrita de código limpo e manutenível.'
            },
            {
              name: 'HTML',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
              description: 'Construção de estruturas semânticas, acessíveis e bem organizadas, priorizando legibilidade, SEO e boa base para estilização e responsividade.'
            },
            {
              name: 'CSS / SCSS',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sass/sass-original.svg',
              description: 'Estilização de interfaces responsivas e modernas, com uso de boas práticas de organização, reutilização de estilos, layouts flexíveis e atenção à experiência do usuário.'
            },
            {
              name: 'React',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
              description: 'Experiência adquirida por meio de estudos e projetos pessoais. Já desenvolvi aplicações utilizando React, compreendendo seus conceitos fundamentais, apesar de não ter atuado profissionalmente com o framework.'
            },
            {
              name: 'Angular',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angular/angular-original.svg',
              description: 'Experiência acadêmica com Angular, aplicada no desenvolvimento de aplicações mobile utilizando Ionic, com base nos conhecimentos adquiridos durante a graduação.'
            }
          ]
        },
        {
          name: 'Principais Bibliotecas Front-end',
          skills: [
            {
              name: 'Leaflet',
              icon: 'https://leafletjs.com/docs/images/logo.png',
              description: 'Utilizado em projetos para visualização de mapas interativos, integração com dados geográficos e construção de interfaces baseadas em localização.'
            },
            {
              name: 'Chart.js',
              icon: 'https://www.chartjs.org/img/chartjs-logo.svg',
              description: 'Utilizado na construção de dashboards e gráficos interativos, com foco em visualização clara de dados e suporte à tomada de decisão.'
            }
          ]
        },
        {
          name: 'Back-end',
          skills: [
            {
              name: 'Python',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
              description: 'Estudos realizados durante a faculdade e em projetos pontuais, aplicando conceitos básicos de lógica, estruturação de código e desenvolvimento de pequenas soluções, sem experiência profissional.'
            },
            {
              name: 'Node.js',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
              description: 'Utilizado em projetos pessoais e acadêmicos, incluindo trabalhos de conclusão de curso, para construção de APIs e aplicações back-end com Express, sem atuação profissional na área.'
            },
            {
              name: 'C# / .NET',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg',
              description: 'Em estudo contínuo. Desenvolvimento de um sistema de controle de estoque como projeto de TCC, aplicando conceitos de orientação a objetos e integração com banco de dados, sem experiência profissional.'
            },
            {
              name: 'PHP',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg',
              description: 'Conhecimento adquirido por meio de estudos acadêmicos e introdutórios, com foco nos fundamentos da linguagem.'
            }
          ]
        },
        {
          name: 'Banco de Dados',
          skills: [
            {
              name: 'MySQL',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
              description: 'Estudos acadêmicos e práticos, com participação em diversos projetos, incluindo dois trabalhos de conclusão de curso. Experiência com modelagem de dados, consultas SQL, normalização e integração com aplicações, sem atuação profissional direta.'
            }
          ]
        },
        {
          name: 'Mobile',
          skills: [
            {
              name: 'Flutter',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg',
              description: 'Estudos e desenvolvimento de projetos práticos durante cursos, aplicando conceitos de construção de interfaces mobile e consumo de dados.'
            },
            {
              name: 'Ionic',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/ionic/ionic-original.svg',
              description: 'Experiência acadêmica no desenvolvimento de aplicações mobile utilizando Ionic com Angular, aplicando conceitos de desenvolvimento híbrido aprendidos na faculdade.'
            }
          ]
        },
        {
          name: 'Ferramentas & DevOps',
          skills: [
            {
              name: 'Git',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
              description: 'Utilizado profissionalmente no controle de versão, organização de branches e colaboração em equipe.'
            },
            {
              name: 'GitLab',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/gitlab/gitlab-original.svg',
              description: 'Experiência profissional em ambientes corporativos, utilizando pipelines, versionamento e fluxo de desenvolvimento colaborativo.'
            },
            {
              name: 'Docker',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg',
              description: 'Utilizado profissionalmente para containerização de aplicações, padronização de ambientes e suporte ao desenvolvimento.'
            },
            {
              name: 'GitHub',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg',
              description: 'Utilizado principalmente em projetos pessoais e estudos.'
            },
            {
              name: 'Azure',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg',
              description: 'Experiência em projetos que envolvem deploy de aplicações na plataforma Azure, incluindo configuração e publicação de sistemas.'
            }
          ]
        },
        {
          name: 'Stack de Build',
          skills: [
            {
              name: 'Vite',
              icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg',
              description: 'Ferramenta padrão utilizada nos meus projetos Vue, garantindo build rápido, ambiente de desenvolvimento eficiente e estrutura moderna.'
            }
          ]
        }
      ]
    }
  },
  mounted() {
    document.title = 'Habilidades - Marco Desenvolvedor'
  }
}
</script>

<style lang="scss" scoped>
@import './Skills.scss';
</style>