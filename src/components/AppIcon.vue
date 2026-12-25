<script setup>
import body from '../assets/icons/body-outline.svg?raw'
import github from '../assets/icons/logo-github.svg?raw'
import grid from '../assets/icons/grid-outline.svg?raw'
import home from '../assets/icons/home.svg?raw'
import linkedin from '../assets/icons/logo-linkedin.svg?raw'
import mail from '../assets/icons/mail-outline.svg?raw'

const icons = { body, github, grid, home, linkedin, mail }

defineProps({
  name: { type: String, required: true },
  large: Boolean,
})
</script>

<template>
  <span class="icon" :class="{ 'icon--large': large }" aria-hidden="true" v-html="icons[name]" />
</template>

<style scoped>
.icon {
  display: inline-flex;
  transition: 0.5s;
}

.icon :deep(svg) {
  width: 1em;
  height: 1em;
  fill: currentColor;
}

.icon--large {
  font-size: 32px;
}
</style>
