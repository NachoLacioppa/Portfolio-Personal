<script setup>
import SkillBar from '../components/SkillBar.vue'
import { abilities, education, skillGroups } from '../data/info'
</script>

<template>
  <section class="band band--blue">
    <h1>Más información</h1>
  </section>

  <section class="band split">
    <h2>Conocimientos</h2>
    <div>
      <div v-for="group in skillGroups" :key="group.title" class="group">
        <h3>{{ group.title }}</h3>
        <SkillBar v-for="skill in group.skills" :key="skill.name" v-bind="skill" />
      </div>
    </div>
  </section>

  <section class="band split">
    <h2>Educación</h2>
    <div>
      <article v-for="item in education" :key="item.title" class="group">
        <h3>{{ item.title }}</h3>
        <p class="date">{{ item.date }}</p>
        <p>{{ item.description }}</p>
      </article>
    </div>
  </section>

  <section class="band split">
    <h2>Habilidades</h2>
    <ul>
      <li v-for="ability in abilities" :key="ability">{{ ability }}</li>
    </ul>
  </section>
</template>

<style scoped>
.split {
  display: grid;
  grid-template-columns: 270px minmax(0, 1fr);
  gap: 28px 48px;
}

.split + .split {
  padding-top: 0;
}

.group + .group {
  margin-top: 32px;
}

.group h3 {
  margin-bottom: 6px;
}

.date {
  font-size: 15px;
  color: var(--ink-soft);
}

ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 10px 24px;
  font-size: 20px;
  font-weight: 500;
}

@media (max-width: 767px) {
  .split {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
