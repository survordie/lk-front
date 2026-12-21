<script setup lang="ts">
import { order } from '../data/order'
import { paymentSteps, type PhaseConfig } from '../data/phases'
import { formatMoney } from '../lib/format'

defineProps<{ phase: PhaseConfig }>()
</script>

<template>
  <section class="card payment-card">
    <h2 class="card__title">Оплата</h2>
    <p class="payment-card__amount">{{ formatMoney(order.totalKopecks) }}</p>
    <p class="payment-card__sub">
      по {{ order.processedCount }} подобранным позициям · итог может измениться
    </p>
    <ol class="payment-steps">
      <li
        v-for="(step, index) in paymentSteps"
        :key="step.title"
        class="payment-steps__step"
        :data-state="phase.payment[index]"
      >
        <span class="payment-steps__dot" aria-hidden="true"></span>
        <div>
          <span class="payment-steps__title">{{ step.title }}</span>
          <p class="payment-steps__hint">{{ step.hint }}</p>
        </div>
      </li>
    </ol>
  </section>
</template>