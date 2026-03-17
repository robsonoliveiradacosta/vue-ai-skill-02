<script setup lang="ts">
type Metric = {
  value: string
  label: string
}

defineProps<{
  metrics: Metric[]
}>()
</script>

<template>
  <section class="metrics-strip" aria-label="Launch performance metrics">
    <article v-for="metric in metrics" :key="metric.label" class="metric-card">
      <strong class="metric-value">{{ metric.value }}</strong>
      <p class="metric-label">{{ metric.label }}</p>
    </article>
  </section>
</template>

<style scoped>
.metrics-strip {
  display: grid;
  gap: 1rem;
  max-width: var(--page-max-width);
  margin: 0 auto;
}

.metric-card {
  padding: 1.4rem 1.5rem;
  border: 1px solid var(--border-soft);
  border-radius: 1.5rem;
  background: var(--surface-soft);
  box-shadow: var(--shadow-md);
}

.metric-value {
  display: block;
  font-size: 2rem;
  line-height: 1;
}

.metric-label {
  margin: 0.55rem 0 0;
  color: var(--text-muted);
}

@media (min-width: 768px) {
  .metrics-strip {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
