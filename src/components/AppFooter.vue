<script setup>
import { contactLinks } from '../data/profile'
import AppIcon from './AppIcon.vue'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="band">
    <h2>Contacto</h2>
    <ul>
      <li v-for="link in contactLinks" :key="link.icon">
        <a :href="link.href"><AppIcon :name="link.icon" /> {{ link.label }}</a>
      </li>
    </ul>
    <small>Portfolio de Ignacio Lacioppa | {{ year }}</small>
  </footer>
</template>

<style scoped>
footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px 40px;
  padding-block: 44px;
  color: white;
  background: var(--footer);
}

ul {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 28px;
}

a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  color: white;
  text-decoration: none;
}

a:hover {
  color: white;
  text-decoration: underline;
}

small {
  flex-basis: 100%;
  font-size: 14px;
  color: #b9c0d6;
}
</style>
