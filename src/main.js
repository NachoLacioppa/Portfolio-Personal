import { createApp } from 'vue'
import 'bootstrap/dist/css/bootstrap.min.css'
import '@fontsource/titillium-web/300.css'
import '@fontsource/titillium-web/600.css'
import './assets/main.css'
import App from './App.vue'
import router from './router'
import reveal from './directives/reveal'

createApp(App).use(router).directive('reveal', reveal).mount('#app')
