<script setup>
import github from '../assets/icons/logo-github.svg?raw'
import linkedin from '../assets/icons/logo-linkedin.svg?raw'
import mail from '../assets/icons/mail-outline.svg?raw'

const icons = { github, linkedin, mail }

defineProps({
  name: { type: String, required: true },
})
</script>

<template>
  <span class="icon" aria-hidden="true" v-html="icons[name]" />
</template>

<style scoped>
.icon {
  display: inline-flex;
}

.icon :deep(svg) {
  width: 1.3em;
  height: 1.3em;
  fill: currentColor;
}
</style>
