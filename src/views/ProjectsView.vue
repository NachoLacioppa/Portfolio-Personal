<script setup>
import ProjectCard from '../components/ProjectCard.vue'
import { projects } from '../data/projects'
</script>

<template>
  <section class="band band--blue">
    <h1>Proyectos</h1>
  </section>
  <section class="band">
    <ProjectCard v-for="project in projects" :key="project.title" :project="project" />
  </section>
</template>
