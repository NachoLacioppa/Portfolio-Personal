<script setup>
import { contactLinks } from '../data/profile'
import AppIcon from './AppIcon.vue'

const year = new Date().getFullYear()
</script>

<template>
  <footer>
    <h2 class="h3">Contacto</h2>
    <ul class="nav justify-content-center">
      <li v-for="link in contactLinks" :key="link.icon">
        <a class="nav-link" :href="link.href" :aria-label="link.label">
          <AppIcon :name="link.icon" large />
        </a>
      </li>
    </ul>
    <small>Portfolio de Ignacio Lacioppa | {{ year }} <AppIcon name="body" /></small>
  </footer>
</template>

<style scoped>
footer {
  padding: 5px;
  text-align: center;
  color: white;
  background-color: var(--gray);
}

h2 {
  margin-bottom: 0.5rem;
  color: white;
}

a {
  color: white;
  transition: 0.5s;
}

a:hover {
  color: var(--accent);
  transform: scale(1.1);
}
</style>
