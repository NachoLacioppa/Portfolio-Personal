<script setup>
const links = [
  { to: '/experiencia', label: 'Experiencia' },
  { to: '/informacion', label: 'Más información' },
  { to: '/proyectos', label: 'Proyectos' },
]
</script>

<template>
  <header>
    <RouterLink class="brand" to="/">Ignacio Lacioppa</RouterLink>
    <nav aria-label="Principal">
      <RouterLink v-for="link in links" :key="link.to" :to="link.to">{{ link.label }}</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
header {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  column-gap: 32px;
  padding: 10px max(var(--gutter), calc((100% - 1160px) / 2));
  background: var(--paper);
  border-bottom: 1px solid var(--line);
}

a {
  display: inline-block;
  padding: 8px 0;
  color: var(--ink);
  text-decoration: none;
}

.brand {
  font-size: 19px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

nav {
  display: flex;
  gap: 28px;
}

nav a {
  font-size: 16px;
  white-space: nowrap;
  font-weight: 500;
  box-shadow: inset 0 0 0 var(--blue);
}

a:hover {
  color: var(--blue);
}

nav .router-link-active {
  color: var(--blue);
  box-shadow: inset 0 -2px 0 var(--blue);
}

@media (max-width: 575px) {
  header {
    position: static;
  }

  nav {
    gap: 20px;
  }

  nav a {
    font-size: 15px;
  }
}
</style>
