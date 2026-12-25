<script setup>
defineProps({
  name: { type: String, required: true },
  level: { type: Number, required: true },
})
</script>

<template>
  <div class="skill">
    <h3>{{ name }}</h3>
    <div
      class="progress"
      role="progressbar"
      :aria-label="name"
      :aria-valuenow="level"
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <div class="progress-bar progress-bar-striped progress-bar-animated" :style="{ width: `${level}%` }" />
    </div>
  </div>
</template>

<style scoped>
.skill {
  margin-bottom: 24px;
}

.progress {
  height: 20px;
}

.progress-bar {
  background-color: rgb(38, 173, 26);
}
</style>
