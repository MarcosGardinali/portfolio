<template>
  <div class="contact">
    <div class="container">
      <section class="contact__header">
        <h1>Contato</h1>
        <p>Vamos conversar sobre seu próximo projeto</p>
      </section>

      <section class="contact__content">
        <div class="contact-info">
          <h2>Entre em Contato</h2>
          <div class="contact-methods">
            <div class="contact-method">
              <div class="method-icon">
                <EnvelopeIcon />
              </div>
              <div class="method-info">
                <h3>Email</h3>
                <p>marco@exemplo.com</p>
              </div>
            </div>
            
            <div class="contact-method">
              <div class="method-icon">
                <PhoneIcon />
              </div>
              <div class="method-info">
                <h3>Telefone</h3>
                <p>(11) 99999-9999</p>
              </div>
            </div>
            
            <div class="contact-method">
              <div class="method-icon">
                <BriefcaseIcon />
              </div>
              <div class="method-info">
                <h3>LinkedIn</h3>
                <p>linkedin.com/in/marco</p>
              </div>
            </div>
            
            <div class="contact-method">
              <div class="method-icon">
                <CodeBracketIcon />
              </div>
              <div class="method-info">
                <h3>GitHub</h3>
                <p>github.com/marco</p>
              </div>
            </div>
          </div>
        </div>

        <div class="contact-form">
          <h2>Envie uma Mensagem</h2>
          <form @submit.prevent="handleSubmit">
            <div class="form-group">
              <label for="name">Nome:</label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                required
              />
            </div>
            
            <div class="form-group">
              <label for="email">Email:</label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                required
              />
            </div>
            
            <div class="form-group">
              <label for="subject">Assunto:</label>
              <input
                id="subject"
                v-model="form.subject"
                type="text"
                required
              />
            </div>
            
            <div class="form-group">
              <label for="message">Mensagem:</label>
              <textarea
                id="message"
                v-model="form.message"
                rows="5"
                required
              ></textarea>
            </div>
            
            <button type="submit" class="btn btn--primary" :disabled="loading">
              {{ loading ? 'Enviando...' : 'Enviar Mensagem' }}
            </button>
          </form>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import { 
  EnvelopeIcon,
  PhoneIcon,
  BriefcaseIcon,
  CodeBracketIcon
} from '@heroicons/vue/24/outline'
import emailjs from '@emailjs/browser'
import { useToast } from 'vue-toastification'

export default {
  name: 'Contact',
  components: {
    EnvelopeIcon,
    PhoneIcon,
    BriefcaseIcon,
    CodeBracketIcon
  },
  data() {
    return {
      form: {
        name: '',
        email: '',
        subject: '',
        message: ''
      },
      loading: false,
      userLocation: null
    }
  },
  methods: {
    async getUserLocation() {
      try {
        const position = await new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject)
        })
        
        this.userLocation = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy
        }
      } catch (error) {
        console.warn('Localização não disponível:', error)
      }
    },
    
    async handleSubmit() {
      this.loading = true
      
      try {
        const templateParams = {
          to_email: 'marcosgardinali21@outlook.com',
          from_name: this.form.name,
          from_email: this.form.email,
          subject: this.form.subject,
          message: this.form.message,
          user_agent: navigator.userAgent,
          timestamp: new Date().toLocaleString('pt-BR'),
          coordinates: this.userLocation ? 
            `Lat: ${this.userLocation.latitude}, Lng: ${this.userLocation.longitude}` : 
            'Não disponível',
          browser_info: `${navigator.platform} - ${navigator.language}`
        }

        await emailjs.send(
          'service_xwqyuy8',
          'template_7t0mmlt',
          templateParams,
          'JVUfJTFwODbuOx-D2'
        )
        
        this.toast.success('Mensagem enviada com sucesso!')
        this.resetForm()
      } catch (error) {
        console.error('Erro ao enviar email:', error)
        this.toast.error('Erro ao enviar mensagem. Tente novamente.')
      } finally {
        this.loading = false
      }
    },
    
    resetForm() {
      this.form = {
        name: '',
        email: '',
        subject: '',
        message: ''
      }
    }
  },
  setup() {
    const toast = useToast()
    return { toast }
  },
  mounted() {
    document.title = 'Contato - Marco Desenvolvedor'
    this.getUserLocation()
  }
}
</script>

<style lang="scss" scoped>
@import './Contact.scss';
</style>