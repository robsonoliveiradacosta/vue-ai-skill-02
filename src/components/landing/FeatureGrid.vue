<script setup lang="ts">
type Feature = {
  title: string
  description: string
}

defineProps<{
  features: Feature[]
}>()
</script>

<template>
  <section class="feature-grid" aria-labelledby="feature-grid-title">
    <div class="section-heading">
      <p class="section-kicker">Why teams switch</p>
      <h2 id="feature-grid-title" class="section-title">Built for product launches that need to move fast.</h2>
    </div>

    <div class="grid">
      <article v-for="feature in features" :key="feature.title" class="feature-card">
        <h3 class="feature-title">{{ feature.title }}</h3>
        <p class="feature-description">{{ feature.description }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.feature-grid {
  max-width: var(--page-max-width);
  margin: 0 auto;
  padding: 1rem 0 3rem;
}

.section-heading {
  max-width: 38rem;
}

.section-kicker {
  margin: 0;
  color: var(--accent-deep);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.section-title {
  margin: 0.9rem 0 0;
  font-size: clamp(1.9rem, 5vw, 3.2rem);
  line-height: 1;
}

.grid {
  display: grid;
  gap: 1rem;
  margin-top: 1.5rem;
}

.feature-card {
  padding: 1.5rem;
  border: 1px solid var(--border-soft);
  border-radius: 1.5rem;
  background: var(--surface-card);
  box-shadow: var(--shadow-md);
}

.feature-title {
  margin: 0;
  font-size: 1.15rem;
}

.feature-description {
  margin: 0.85rem 0 0;
  color: var(--text-muted);
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
