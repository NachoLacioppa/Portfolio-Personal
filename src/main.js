import { createApp } from 'vue'
import '@fontsource-variable/ibm-plex-sans/index.css'
import './assets/main.css'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')
