<script setup>
import CareerTimeline from '../components/CareerTimeline.vue'
import { about, cvUrl } from '../data/profile'
</script>

<template>
  <section class="home">
    <div class="band band--blue intro">
      <h1 v-reveal>Ignacio Lacioppa</h1>
      <p v-reveal="200" class="role">Programador y analista</p>
      <h2 v-reveal="350">Sobre mí</h2>
      <p v-for="(text, index) in about" :key="text" v-reveal="450 + index * 150" class="about">{{ text }}</p>
      <div v-reveal="900" class="actions">
        <a :href="cvUrl" class="button">Descargá mi CV</a>
        <a href="#proyectos" class="button button--outline">Ver proyectos</a>
      </div>
    </div>
    <div class="band career">
      <CareerTimeline />
    </div>
  </section>
</template>

<style scoped>
.role {
  margin-top: 10px;
  font-size: clamp(22px, 2.2vw, 26px);
  line-height: 1.3;
}

h2 {
  margin-top: 32px;
  font-size: 22px;
}

.about {
  margin-top: 12px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

/* Todo el inicio entra en una pantalla, con las dos partes lado a lado */
@media (min-width: 1200px) {
  .home {
    display: grid;
    grid-template-columns: minmax(0, 45fr) minmax(0, 55fr);
    min-height: calc(100vh - var(--header-height));
  }

  .intro,
  .career {
    --side: max(var(--gutter), calc((100vw - 1160px) / 2));

    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 28px 48px;
  }

  .intro {
    padding-left: var(--side);
  }

  .career {
    padding-right: var(--side);
  }

  h1 {
    font-size: 48px;
  }

  h2 {
    margin-top: 24px;
  }

  .about {
    margin-top: 10px;
    font-size: 16px;
    line-height: 1.5;
  }

  .actions {
    margin-top: 24px;
  }
}
</style>
