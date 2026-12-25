<script setup>
import SkillBar from '../components/SkillBar.vue'
import { abilities, education, skills } from '../data/info'
</script>

<template>
  <section class="page">
    <div v-reveal class="content-center">
      <h1 class="mb-4">Conocimientos</h1>
      <SkillBar v-for="skill in skills" :key="skill.name" v-bind="skill" />
    </div>
    <hr />
    <div v-reveal class="content-center">
      <h1 class="mb-4">Educación</h1>
      <article v-for="item in education" :key="item.title" class="mb-5">
        <h2>{{ item.title }}</h2>
        <h3>{{ item.date }}</h3>
        <p>{{ item.description }}</p>
      </article>
    </div>
    <hr />
    <div v-reveal class="content-center">
      <h1 class="mb-4">Habilidades</h1>
      <ul class="list-unstyled fs-4">
        <li v-for="ability in abilities" :key="ability">{{ ability }}</li>
      </ul>
    </div>
  </section>
</template>
