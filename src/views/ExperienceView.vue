<script setup>
import ExperienceItem from '../components/ExperienceItem.vue'
import { jobs } from '../data/experience'
</script>

<template>
  <section class="page">
    <div v-reveal class="content-center">
      <h1>Experiencias Laborales</h1>
    </div>
    <template v-for="job in jobs" :key="job.company">
      <hr />
      <ExperienceItem v-reveal :job="job" />
    </template>
  </section>
</template>
