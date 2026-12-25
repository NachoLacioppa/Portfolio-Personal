<script setup>
import { areas } from '../data/experience'

defineProps({
  job: { type: Object, required: true },
})
</script>

<template>
  <article>
    <div class="meta">
      <p v-reveal class="period">{{ job.period.replace(' | ', '\n') }}</p>
      <p v-reveal="150" class="area">
        <span class="swatch" :style="{ background: `var(--area-${job.area})` }" />{{ areas[job.area] }}
      </p>
    </div>
    <div>
      <h3 v-reveal>{{ job.role }}</h3>
      <p v-reveal="150" class="company">
        <a :href="job.url">{{ job.company }}</a>
      </p>
      <p v-for="(text, index) in job.description" :key="text" v-reveal="300 + index * 150">{{ text }}</p>
    </div>
  </article>
</template>

<style scoped>
article {
  display: grid;
  grid-template-columns: 270px minmax(0, 1fr);
  gap: 12px 48px;
  padding-block: 36px;
  border-top: 1px solid var(--line);
}

article:first-of-type {
  padding-top: 0;
  border-top: 0;
}

h3 {
  font-size: 26px;
}

.period {
  white-space: pre-line;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.area {
  font-size: 15px;
  color: var(--ink-soft);
}

.swatch {
  display: inline-block;
  width: 12px;
  height: 12px;
  margin-right: 8px;
  border-radius: 3px;
}

.company {
  margin: 4px 0 12px;
  font-size: 18px;
  font-weight: 600;
}

@media (max-width: 767px) {
  article {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
