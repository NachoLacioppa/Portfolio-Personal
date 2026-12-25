<script setup>
import { about, cvUrl } from '../data/profile'
</script>

<template>
  <section class="page">
    <div v-reveal class="content-center">
      <h1>Bienvenido a mi portfolio</h1>
    </div>
    <hr />
    <div v-reveal class="content-center">
      <h2 class="fw-semibold">Sobre mí</h2>
      <p v-for="text in about" :key="text" class="about">{{ text }}</p>
    </div>
    <hr />
    <div v-reveal class="content-center">
      <a :href="cvUrl" class="btn btn-outline-light d-block fs-4 fw-bold">DESCARGÁ MI CV</a>
    </div>
  </section>
</template>

<style scoped>
.about + .about {
  margin-top: 24px;
}
</style>
