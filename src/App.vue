<script setup>
import AppFooter from './components/AppFooter.vue'
import AppNavbar from './components/AppNavbar.vue'
import ExperienceSection from './sections/ExperienceSection.vue'
import HomeSection from './sections/HomeSection.vue'
import InfoSection from './sections/InfoSection.vue'
import ProjectsSection from './sections/ProjectsSection.vue'
</script>

<template>
  <AppNavbar />
  <main>
    <HomeSection id="inicio" />
    <ExperienceSection id="experiencia" />
    <InfoSection id="informacion" />
    <ProjectsSection id="proyectos" />
  </main>
  <AppFooter />
</template>
