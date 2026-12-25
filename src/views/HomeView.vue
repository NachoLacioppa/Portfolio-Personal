<script setup>
import CareerTimeline from '../components/CareerTimeline.vue'
import { about, cvUrl } from '../data/profile'
</script>

<template>
  <section class="band band--blue hero">
    <div>
      <h1>Ignacio Lacioppa</h1>
      <p class="role">Programador y analista</p>
      <div class="actions">
        <a :href="cvUrl" class="button">Descargá mi CV</a>
        <RouterLink to="/proyectos" class="button button--outline">Ver proyectos</RouterLink>
      </div>
    </div>
    <div class="about">
      <h2>Sobre mí</h2>
      <p v-for="text in about" :key="text">{{ text }}</p>
    </div>
  </section>
  <section class="band">
    <CareerTimeline />
    <p class="more"><RouterLink to="/experiencia">Ver la experiencia en detalle</RouterLink></p>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 48px clamp(32px, 6vw, 96px);
  align-items: center;
}

.role {
  margin-top: 14px;
  font-size: clamp(22px, 2.6vw, 30px);
  line-height: 1.3;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 36px;
}

.about h2 {
  font-size: 22px;
}

.about p {
  margin-top: 14px;
}

.more {
  margin-top: 28px;
  font-weight: 600;
}

@media (max-width: 767px) {
  .hero {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
