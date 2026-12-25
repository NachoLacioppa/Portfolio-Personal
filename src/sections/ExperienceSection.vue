<script setup>
import ExperienceItem from '../components/ExperienceItem.vue'
import { jobs } from '../data/experience'
</script>

<template>
  <section class="band band--alt">
    <h2 v-reveal class="title">Experiencia laboral</h2>
    <ExperienceItem v-for="job in jobs" :key="job.company" v-reveal :job="job" />
  </section>
</template>
