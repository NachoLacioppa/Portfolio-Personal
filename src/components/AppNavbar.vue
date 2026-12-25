<script setup>
import AppIcon from './AppIcon.vue'
import ThemeToggle from './ThemeToggle.vue'

const links = [
  { to: '/experiencia', label: 'Experiencia', icon: 'briefcase' },
  { to: '/informacion', label: 'Más información', icon: 'info' },
  { to: '/proyectos', label: 'Proyectos', icon: 'code' },
]
</script>

<template>
  <header>
    <RouterLink class="home" to="/" aria-label="Inicio" title="Inicio"><AppIcon name="home" /></RouterLink>
    <nav aria-label="Principal">
      <RouterLink v-for="link in links" :key="link.to" :to="link.to">
        <AppIcon :name="link.icon" />{{ link.label }}
      </RouterLink>
    </nav>
    <ThemeToggle />
  </header>
</template>

<style scoped>
header {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 10px max(var(--gutter), calc((100% - 1160px) / 2));
  background: var(--paper);
  border-bottom: 1px solid var(--line);
}

a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  color: var(--ink);
  text-decoration: none;
}

.home {
  font-size: 22px;
}

nav {
  display: flex;
  gap: 28px;
  margin-left: auto;
}

nav a {
  font-size: 16px;
  white-space: nowrap;
  font-weight: 500;
  box-shadow: inset 0 0 0 var(--accent);
}

a:hover,
.home.router-link-exact-active {
  color: var(--accent);
}

nav .router-link-active {
  color: var(--accent);
  box-shadow: inset 0 -2px 0 var(--accent);
}

@media (max-width: 575px) {
  header {
    gap: 10px;
    padding-inline: 16px;
  }

  nav {
    gap: 10px;
  }

  /* En el celular no entran en una fila con el icono al costado */
  nav a {
    flex-direction: column;
    gap: 2px;
    font-size: 13px;
  }

  nav .icon {
    font-size: 17px;
  }
}

@media (max-width: 359px) {
  nav a {
    font-size: 12px;
    text-align: center;
    white-space: normal;
  }
}
</style>
