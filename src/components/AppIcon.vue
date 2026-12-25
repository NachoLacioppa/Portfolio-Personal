<script setup>
import briefcase from '../assets/icons/briefcase-outline.svg?raw'
import code from '../assets/icons/code-slash-outline.svg?raw'
import github from '../assets/icons/logo-github.svg?raw'
import home from '../assets/icons/home.svg?raw'
import info from '../assets/icons/information-circle-outline.svg?raw'
import linkedin from '../assets/icons/logo-linkedin.svg?raw'
import mail from '../assets/icons/mail-outline.svg?raw'
import moon from '../assets/icons/moon-outline.svg?raw'
import sun from '../assets/icons/sunny-outline.svg?raw'

const icons = { briefcase, code, github, home, info, linkedin, mail, moon, sun }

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
