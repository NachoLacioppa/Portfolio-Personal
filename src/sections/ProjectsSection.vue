<script setup>
import ProjectCard from '../components/ProjectCard.vue'
import { projects } from '../data/projects'
</script>

<template>
  <section class="band band--alt">
    <h2 v-reveal class="title">Proyectos</h2>
    <ProjectCard v-for="project in projects" :key="project.title" v-reveal :project="project" />
  </section>
</template>
