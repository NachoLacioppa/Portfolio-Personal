<script setup>
defineProps({
  job: { type: Object, required: true },
})
</script>

<template>
  <article class="content-center">
    <h2>
      {{ job.role }} | <a :href="job.url">{{ job.company }}</a>
    </h2>
    <h3>{{ job.period }}</h3>
    <p v-for="text in job.description" :key="text">{{ text }}</p>
  </article>
</template>

<style scoped>
a {
  color: white;
  text-decoration: none;
  transition: 0.5s;
}

a:hover {
  color: var(--accent);
  text-decoration: underline;
}
</style>
