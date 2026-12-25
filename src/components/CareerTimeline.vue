<script setup>
import { computed } from 'vue'
import { areas, jobs } from '../data/experience'

// 'AAAA-MM' a años decimales; el mes final se cuenta completo.
const toYears = (month, endOfMonth = false) => {
  const [y, m] = month.split('-').map(Number)
  return y + (m - (endOfMonth ? 0 : 1)) / 12
}

const now = new Date()
const today = now.getFullYear() + (now.getMonth() + 1) / 12
const firstYear = Math.floor(Math.min(...jobs.flatMap((job) => job.spans.map(([start]) => toYears(start)))))
const lastYear = Math.ceil(today)
const percent = (years) => ((years - firstYear) / (lastYear - firstYear)) * 100

const ticks = Array.from({ length: lastYear - firstYear }, (_, i) => firstYear + i).filter(
  (year) => (year - firstYear) % 3 === 0,
)

const rows = computed(() =>
  jobs.map((job) => ({
    ...job,
    bars: job.spans.map(([start, end]) => {
      const from = toYears(start)
      const to = end ? toYears(end, true) : today
      return { left: `${percent(from)}%`, width: `${percent(to) - percent(from)}%` }
    }),
  })),
)
</script>

<template>
  <figure>
    <figcaption v-reveal>
      <h2>Mi trayectoria</h2>
      <ul class="legend">
        <li v-for="(label, area) in areas" :key="area">
          <span class="swatch" :style="{ background: `var(--area-${area})` }" />{{ label }}
        </li>
      </ul>
    </figcaption>

    <ol>
      <li v-for="(job, index) in rows" :key="job.company" v-reveal="index * 130" class="row">
        <div class="label">
          <strong>{{ job.company }}</strong>
          <span>{{ job.role }}</span>
        </div>
        <div class="track" aria-hidden="true">
          <i v-for="tick in ticks" :key="tick" class="grid" :style="{ left: `${percent(tick)}%` }" />
          <span
            v-for="bar in job.bars"
            :key="bar.left"
            class="bar draw"
            :title="job.period"
            :style="{ ...bar, background: `var(--area-${job.area})` }"
          />
        </div>
        <span class="period">{{ job.period.replace(' | ', '\n') }}</span>
      </li>
    </ol>

    <div v-reveal class="row axis" aria-hidden="true">
      <div class="track">
        <span v-for="tick in ticks" :key="tick" :style="{ left: `${percent(tick)}%` }">{{ tick }}</span>
      </div>
    </div>
  </figure>
</template>

<style scoped>
figure {
  container-type: inline-size;
  margin: 0;
}

figcaption {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px 32px;
  margin-bottom: 20px;
}

.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 22px;
  font-size: 15px;
}

.swatch {
  display: inline-block;
  width: 12px;
  height: 12px;
  margin-right: 8px;
  border-radius: 3px;
}

.row {
  display: grid;
  grid-template-columns: 190px minmax(0, 1fr) 150px;
  column-gap: 16px;
  align-items: center;
}

.label {
  padding: 5px 0;
  line-height: 1.3;
}

.label strong,
.label span {
  display: block;
}

.label strong {
  font-weight: 600;
}

.label span,
.period,
.axis {
  font-size: 14px;
  color: var(--ink-soft);
}

.period {
  white-space: pre-line;
  line-height: 1.35;
  font-variant-numeric: tabular-nums;
}

.track {
  position: relative;
  align-self: stretch;
}

.grid {
  position: absolute;
  inset-block: 0;
  border-left: 1px solid var(--line);
}

.bar {
  position: absolute;
  top: calc(50% - 8px);
  height: 16px;
  min-width: 6px;
  border-radius: 4px;
}

.axis .track {
  grid-column: 2;
  height: 28px;
}

.axis span {
  position: absolute;
  top: 6px;
  transform: translateX(-50%);
}

@container (max-width: 539px) {
  .row {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .label {
    padding: 12px 0 4px;
  }

  .period {
    grid-area: 1 / 2;
    align-self: end;
    padding-bottom: 4px;
    text-align: right;
  }

  .track,
  .axis .track {
    grid-column: 1 / -1;
    height: 28px;
  }

  .axis span:first-child {
    transform: none;
  }
}
</style>
