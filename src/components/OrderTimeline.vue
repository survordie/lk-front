<script setup lang="ts">
import type { PhaseConfig } from '../data/phases'

defineProps<{ phase: PhaseConfig }>()
</script>

<template>
  <section class="card timeline-card">
    <h2 class="card__title">Обработка заявки</h2>
    <ol class="timeline">
      <li
        v-for="(step, index) in phase.timeline"
        :key="step.title"
        class="timeline__step"
        :data-state="step.state"
      >
        <span class="timeline__dot" aria-hidden="true">
          <span v-if="step.state === 'done'" class="timeline__check">✓</span>
          <span v-else>{{ index + 1 }}</span>
        </span>
        <div class="timeline__body">
          <div class="timeline__title-row">
            <span class="timeline__title">{{ step.title }}</span>
            <span v-if="step.progress" class="timeline__progress">{{ step.progress }}</span>
          </div>
          <p class="timeline__hint">{{ step.hint }}</p>
        </div>
      </li>
    </ol>
    <p class="timeline-card__note">
      Обработка и оплата разделены: счёт выставляется после того, как предложение будет готово.
    </p>
  </section>
</template>