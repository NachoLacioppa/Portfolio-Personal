<script setup>
import { computed } from 'vue'
import { useTheme } from '../composables/useTheme'
import AppIcon from './AppIcon.vue'

const { theme, toggleTheme } = useTheme()
const label = computed(() => (theme.value === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'))
</script>

<template>
  <button type="button" :aria-label="label" :title="label" @click="toggleTheme">
    <AppIcon :name="theme === 'dark' ? 'sun' : 'moon'" />
  </button>
</template>

<style scoped>
button {
  display: inline-flex;
  padding: 8px;
  font-size: 19px;
  color: var(--ink);
  background: none;
  border: 0;
  border-radius: 6px;
  cursor: pointer;
}

button:hover {
  color: var(--accent);
}

@media (max-width: 575px) {
  button {
    padding: 8px 0;
  }
}
</style>
