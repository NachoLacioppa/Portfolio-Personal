import { createApp } from 'vue'
import '@fontsource-variable/ibm-plex-sans/index.css'
import './assets/main.css'
import App from './App.vue'
import reveal from './directives/reveal'

createApp(App).directive('reveal', reveal).mount('#app')
