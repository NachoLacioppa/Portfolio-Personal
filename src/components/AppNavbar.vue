<script setup>
import { useActiveSection } from '../composables/useActiveSection'
import AppIcon from './AppIcon.vue'
import ThemeToggle from './ThemeToggle.vue'

const links = [
  { id: 'experiencia', label: 'Experiencia', icon: 'briefcase' },
  { id: 'informacion', label: 'Más información', icon: 'info' },
  { id: 'proyectos', label: 'Proyectos', icon: 'code' },
]

const active = useActiveSection(['inicio', ...links.map((link) => link.id)])
</script>

<template>
  <header>
    <a
      class="home"
      href="#inicio"
      aria-label="Inicio"
      title="Inicio"
      :aria-current="active === 'inicio' ? 'location' : null"
    >
      <AppIcon name="home" />
    </a>
    <nav aria-label="Principal">
      <a
        v-for="link in links"
        :key="link.id"
        :href="`#${link.id}`"
        :aria-current="active === link.id ? 'location' : null"
      >
        <AppIcon :name="link.icon" />{{ link.label }}
      </a>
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
  transition: color 0.2s, box-shadow 0.2s;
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
.home[aria-current] {
  color: var(--accent);
}

nav a[aria-current] {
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
