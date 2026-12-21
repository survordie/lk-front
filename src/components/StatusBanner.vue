<script setup lang="ts">
import type { PhaseConfig } from '../data/phases'

defineProps<{ phase: PhaseConfig }>()
</script>

<template>
  <section class="banner card" :data-phase="phase.key" aria-live="polite">
    <div class="banner__top">
      <h1 class="banner__title">{{ phase.bannerTitle }}</h1>
      <span class="banner__action" :class="{ 'banner__action--none': !phase.action }">
        <svg
          v-if="!phase.action"
          class="banner__action-icon"
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <circle cx="8" cy="8" r="6.6" />
          <path d="M5.1 8.3l2 2 3.8-4.4" />
        </svg>
        {{ phase.action ? `Требуется действие: ${phase.action}` : 'Действие не требуется' }}
      </span>
    </div>
    <p class="banner__text">{{ phase.bannerText }}</p>
  </section>
</template>