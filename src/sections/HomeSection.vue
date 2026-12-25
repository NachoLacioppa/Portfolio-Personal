<script setup>
import CareerTimeline from '../components/CareerTimeline.vue'
import { about, cvUrl } from '../data/profile'
</script>

<template>
  <section>
    <div class="band band--blue hero">
      <div>
        <h1 v-reveal>Ignacio Lacioppa</h1>
        <p v-reveal="200" class="role">Programador y analista</p>
        <div v-reveal="400" class="actions">
          <a :href="cvUrl" class="button">Descargá mi CV</a>
          <a href="#proyectos" class="button button--outline">Ver proyectos</a>
        </div>
      </div>
      <div class="about">
        <h2 v-reveal="200">Sobre mí</h2>
        <p v-for="(text, index) in about" :key="text" v-reveal="350 + index * 150">{{ text }}</p>
      </div>
    </div>
    <div class="band">
      <CareerTimeline />
    </div>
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

@media (max-width: 767px) {
  .hero {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
