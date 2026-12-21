<script setup lang="ts">
import type { PhaseConfig } from '../data/phases'

defineProps<{ phase: PhaseConfig }>()
</script>

<template>
  <section class="banner card" :data-phase="phase.key" aria-live="polite">
    <div class="banner__top">
      <h1 class="banner__title">{{ phase.bannerTitle }}</h1>
      <span class="banner__action" :class="{ 'banner__action--none': !phase.action }">
        {{ phase.action ? `Требуется действие: ${phase.action}` : 'Действие не требуется' }}
      </span>
    </div>
    <p class="banner__text">{{ phase.bannerText }}</p>
  </section>
</template>