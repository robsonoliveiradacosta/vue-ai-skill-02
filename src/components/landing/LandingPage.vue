<script setup lang="ts">
import FeatureGrid from './FeatureGrid.vue'
import HeroSection from './HeroSection.vue'
import MetricsStrip from './MetricsStrip.vue'

type Feature = {
  title: string
  description: string
}

type Metric = {
  value: string
  label: string
}

const features: Feature[] = [
  {
    title: 'Message-first launch plans',
    description: 'Turn positioning, proof, and campaign timing into one release rhythm your team can act on.',
  },
  {
    title: 'Live creative previews',
    description: 'Review page variants, CTA experiments, and motion cues before they land in front of customers.',
  },
  {
    title: 'Faster stakeholder alignment',
    description: 'Bring product, growth, and design into the same approval flow without slowing down the launch.',
  },
]

const metrics: Metric[] = [
  { value: '3.4x', label: 'more demo requests after launch week' },
  { value: '18 days', label: 'average time saved per campaign cycle' },
  { value: '92%', label: 'of teams keep the same landing structure' },
]
</script>

<template>
  <main class="landing-page">
    <HeroSection />
    <MetricsStrip :metrics="metrics" />
    <FeatureGrid :features="features" />
  </main>
</template>

<style scoped>
.landing-page {
  display: grid;
  gap: 2rem;
  padding: 1.5rem;
}

@media (min-width: 768px) {
  .landing-page {
    gap: 2.5rem;
    padding: 2rem;
  }
}
</style>
