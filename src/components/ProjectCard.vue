<script setup>
defineProps({
  project: { type: Object, required: true },
})
</script>

<template>
  <article class="card h-100">
    <img :src="project.image" :alt="`Captura de ${project.title}`" class="card-img-top" />
    <div class="card-body d-flex flex-column align-items-center">
      <h2 class="card-title h3">{{ project.title }}</h2>
      <p class="card-text">{{ project.description }}</p>
      <a :href="project.url" class="btn btn-outline-light mt-auto">{{ project.linkLabel }}</a>
    </div>
  </article>
</template>

<style scoped>
.card {
  max-width: 20rem;
  margin: 0 auto;
  background: black;
  border-color: white;
}

.card-img-top {
  height: 200px;
  object-fit: cover;
}

.card-title {
  margin-bottom: 0.75rem;
  color: white;
}

.card-text {
  color: white;
  margin-bottom: 24px;
  font-size: 100%;
}
</style>
