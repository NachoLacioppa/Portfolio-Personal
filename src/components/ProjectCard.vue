<script setup>
defineProps({
  project: { type: Object, required: true },
})
</script>

<template>
  <article>
    <img :src="project.image" :alt="`Captura de ${project.title}`" />
    <div>
      <h2>{{ project.title }}</h2>
      <p>{{ project.description }}</p>
      <a :href="project.url" class="button">{{ project.linkLabel }}</a>
    </div>
  </article>
</template>

<style scoped>
article {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 28px clamp(28px, 5vw, 72px);
  align-items: center;
}

article + article {
  margin-top: clamp(56px, 7vw, 96px);
}

img {
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 8px;
}

p {
  margin: 14px 0 24px;
}

@media (max-width: 767px) {
  article {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
