<script setup lang="ts">
defineProps<{
  totalCount: number
  activeCount: number
  completedCount: number
}>()
</script>

<template>
  <section class="summary" aria-label="Task summary">
    <UBadge color="neutral" variant="soft" size="lg" class="summary-badge">
      {{ totalCount }} total
    </UBadge>
    <UBadge color="warning" variant="soft" size="lg" class="summary-badge">
      {{ activeCount }} active
    </UBadge>
    <UBadge color="success" variant="soft" size="lg" class="summary-badge">
      {{ completedCount }} completed
    </UBadge>
  </section>
</template>

<style scoped>
.summary {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}

.summary-badge {
  padding-inline: 10px;
}
</style>
