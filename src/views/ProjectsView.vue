<script setup>
import ProjectCard from '../components/ProjectCard.vue'
import { projects } from '../data/projects'
</script>

<template>
  <section class="page">
    <div v-reveal class="content-center">
      <h1>Proyectos</h1>
    </div>
    <hr />
    <div v-reveal class="content-center row g-4 justify-content-center">
      <div v-for="project in projects" :key="project.title" class="col-md-6">
        <ProjectCard :project="project" />
      </div>
    </div>
  </section>
</template>
