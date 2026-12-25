<script setup>
import ExperienceItem from '../components/ExperienceItem.vue'
import { jobs } from '../data/experience'
</script>

<template>
  <section class="band band--blue">
    <h1>Experiencia laboral</h1>
  </section>
  <section class="band">
    <ExperienceItem v-for="job in jobs" :key="job.company" :job="job" />
  </section>
</template>
