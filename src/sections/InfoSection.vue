<script setup>
import SkillBar from '../components/SkillBar.vue'
import { abilities, education, skillGroups } from '../data/info'
</script>

<template>
  <section class="band">
    <h2 v-reveal class="title">Más información</h2>

    <div class="split">
      <h3 v-reveal>Conocimientos</h3>
      <div>
        <div v-for="group in skillGroups" :key="group.title" class="group">
          <h4 v-reveal>{{ group.title }}</h4>
          <SkillBar v-for="(skill, index) in group.skills" :key="skill.name" v-reveal="index * 120" v-bind="skill" />
        </div>
      </div>
    </div>

    <div class="split">
      <h3 v-reveal>Educación</h3>
      <div>
        <article v-for="item in education" :key="item.title" class="group">
          <h4 v-reveal>{{ item.title }}</h4>
          <p v-reveal="150" class="date">{{ item.date }}</p>
          <p v-reveal="300">{{ item.description }}</p>
        </article>
      </div>
    </div>

    <div class="split">
      <h3 v-reveal>Habilidades</h3>
      <ul>
        <li v-for="(ability, index) in abilities" :key="ability" v-reveal="index * 120">{{ ability }}</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.split {
  display: grid;
  grid-template-columns: 270px minmax(0, 1fr);
  gap: 28px 48px;
}

.split + .split {
  margin-top: clamp(48px, 6vw, 72px);
}

.split > h3 {
  font-size: 26px;
}

.group + .group {
  margin-top: 32px;
}

.group h4 {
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
