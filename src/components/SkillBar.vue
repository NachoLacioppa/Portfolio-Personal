<script setup>
defineProps({
  name: { type: String, required: true },
  level: { type: Number, required: true },
})
</script>

<template>
  <div class="skill">
    <span>{{ name }}</span>
    <div
      class="track"
      role="meter"
      :aria-label="name"
      :aria-valuenow="level"
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <div class="fill draw" :style="{ width: `${level}%` }" />
    </div>
  </div>
</template>

<style scoped>
.skill {
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  gap: 16px;
  align-items: center;
  padding-block: 10px;
}

.track {
  height: 10px;
  background: var(--track);
  border-radius: 4px;
}

.fill {
  height: 100%;
  background: var(--area-soporte);
  border-radius: 4px;
}

@media (max-width: 575px) {
  .skill {
    grid-template-columns: minmax(0, 1fr);
    gap: 6px;
  }
}
</style>
