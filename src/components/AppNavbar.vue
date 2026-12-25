<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppIcon from './AppIcon.vue'

const links = [
  { to: '/experiencia', label: 'Experiencia' },
  { to: '/informacion', label: 'Más información' },
  { to: '/proyectos', label: 'Proyectos' },
]

const route = useRoute()
const open = ref(false)

watch(() => route.path, () => (open.value = false))
</script>

<template>
  <nav class="navbar navbar-expand-lg fixed-top" aria-label="Principal">
    <div class="container">
      <RouterLink class="navbar-brand" to="/" aria-label="Inicio" @click="open = false">
        <AppIcon name="home" large />
      </RouterLink>
      <button
        class="navbar-toggler"
        type="button"
        aria-controls="menu"
        :aria-expanded="open"
        aria-label="Abrir o cerrar el menú"
        @click="open = !open"
      >
        <AppIcon name="grid" />
      </button>
      <div id="menu" class="collapse navbar-collapse" :class="{ show: open }">
        <ul class="navbar-nav ms-auto">
          <li v-for="link in links" :key="link.to" class="nav-item">
            <RouterLink class="nav-link" :to="link.to" @click="open = false">{{ link.label }}</RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background-color: var(--gray);
}

.navbar-brand,
.nav-link {
  color: white;
  border-bottom: 1px solid transparent;
  transition: 0.5s;
}

.navbar-brand:hover,
.nav-link:hover,
.nav-link.router-link-active {
  color: var(--accent);
  border-bottom-color: currentColor;
}

.navbar-brand:hover,
.nav-link:hover {
  transform: scale(1.1);
}

.nav-item {
  padding: 10px;
}

.navbar-toggler {
  color: white;
  font-size: 40px;
}
</style>
