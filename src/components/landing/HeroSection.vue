<script setup lang="ts">
const quickPoints = [
  'Structured launch briefs',
  'Reusable product story blocks',
  'CTA testing without page rewrites',
]
</script>

<template>
  <section class="hero-section">
    <div class="hero-copy">
      <p class="eyebrow">Product launch system</p>
      <h1 class="headline">Launch products with a sharper story and a stronger call to action.</h1>
      <p class="summary">
        Northstar helps teams shape the narrative, publish one-page launch sites, and move buyers
        from curiosity to booked demos in a single flow.
      </p>

      <div class="actions">
        <a class="primary-action" href="#start">Start free trial</a>
        <a class="secondary-action" href="#demo">Book a demo</a>
      </div>

      <ul class="point-list">
        <li v-for="point in quickPoints" :key="point" class="point-item">
          {{ point }}
        </li>
      </ul>
    </div>

    <div class="hero-panel">
      <div class="hero-card">
        <p class="card-label">Live launch board</p>
        <div class="card-metric">
          <strong class="metric-value">28%</strong>
          <span class="metric-label">lift in CTA clicks after message refresh</span>
        </div>

        <div class="timeline">
          <div class="timeline-item">
            <span class="timeline-name">Positioning</span>
            <span class="timeline-state is-complete">approved</span>
          </div>
          <div class="timeline-item">
            <span class="timeline-name">Landing page</span>
            <span class="timeline-state is-active">testing</span>
          </div>
          <div class="timeline-item">
            <span class="timeline-name">Sales follow-up</span>
            <span class="timeline-state">queued</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  display: grid;
  gap: 1.5rem;
  max-width: var(--page-max-width);
  margin: 0 auto;
  align-items: center;
}

.hero-copy,
.hero-card {
  border: 1px solid var(--border-soft);
  backdrop-filter: blur(12px);
}

.hero-copy {
  padding: 2rem;
  border-radius: 2rem;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.88), rgba(255, 244, 230, 0.9));
  box-shadow: var(--shadow-lg);
}

.eyebrow {
  margin: 0 0 1rem;
  color: var(--accent-deep);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.headline {
  margin: 0;
  font-size: clamp(2.6rem, 7vw, 5.8rem);
  line-height: 0.95;
  max-width: 10ch;
}

.summary {
  margin: 1.25rem 0 0;
  max-width: 36rem;
  color: var(--text-muted);
  font-size: 1.05rem;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-top: 1.75rem;
}

.primary-action,
.secondary-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 3.25rem;
  padding: 0.85rem 1.35rem;
  border-radius: 999px;
  font-weight: 700;
  transition:
    transform 180ms ease,
    box-shadow 180ms ease,
    background-color 180ms ease;
}

.primary-action {
  color: #fffaf2;
  background: linear-gradient(135deg, var(--accent), #ff934f);
  box-shadow: 0 18px 28px rgba(255, 107, 44, 0.28);
}

.secondary-action {
  border: 1px solid rgba(19, 34, 56, 0.12);
  background: rgba(255, 255, 255, 0.78);
}

.primary-action:hover,
.secondary-action:hover {
  transform: translateY(-2px);
}

.point-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding: 0;
  margin: 1.75rem 0 0;
  list-style: none;
}

.point-item {
  padding: 0.75rem 0.95rem;
  border-radius: 999px;
  color: #23425f;
  background: rgba(255, 255, 255, 0.7);
}

.hero-panel {
  display: flex;
}

.hero-card {
  width: 100%;
  padding: 1.5rem;
  border-radius: 2rem;
  background: linear-gradient(180deg, rgba(19, 34, 56, 0.96), rgba(28, 55, 88, 0.94));
  color: #edf4ff;
  box-shadow: var(--shadow-md);
}

.card-label {
  margin: 0;
  color: rgba(237, 244, 255, 0.72);
  font-size: 0.88rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.card-metric {
  display: grid;
  gap: 0.35rem;
  margin-top: 1.5rem;
}

.metric-value {
  font-size: clamp(3rem, 10vw, 4.5rem);
  line-height: 0.9;
}

.metric-label {
  max-width: 18rem;
  color: rgba(237, 244, 255, 0.78);
}

.timeline {
  display: grid;
  gap: 0.9rem;
  margin-top: 1.75rem;
}

.timeline-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.9rem 1rem;
  border-radius: 1rem;
  background: rgba(255, 255, 255, 0.08);
}

.timeline-name {
  font-weight: 600;
}

.timeline-state {
  color: rgba(237, 244, 255, 0.72);
  font-size: 0.9rem;
  text-transform: uppercase;
}

.timeline-state.is-complete {
  color: #9ce7b7;
}

.timeline-state.is-active {
  color: #ffc56c;
}

@media (min-width: 960px) {
  .hero-section {
    grid-template-columns: minmax(0, 1.3fr) minmax(320px, 0.9fr);
  }

  .hero-copy {
    padding: 3rem;
  }

  .hero-card {
    padding: 2rem;
  }
}
</style>
