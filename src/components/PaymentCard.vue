<script setup lang="ts">
import { order } from '../data/order'
import { paymentSteps, type PhaseConfig } from '../data/phases'
import { formatMoney } from '../lib/format'

const props = defineProps<{ phase: PhaseConfig }>()

/** Подсказка последнего шага зависит от фазы: в «Оплачен» отгрузка ещё впереди. */
function stepHint(index: number): string {
  if (index === 2 && props.phase.key === 'paid') {
    return 'Ожидает отгрузки со склада: 2–7 рабочих дней.'
  }
  return paymentSteps[index].hint
}
</script>

<template>
  <section class="card payment-card">
    <h2 class="card__title">Оплата</h2>

    <template v-if="phase.invoiceIssued">
      <p class="payment-card__amount">{{ formatMoney(order.totalKopecks) }}</p>
      <p class="payment-card__sub">
        по {{ order.processedCount }} подобранным позициям · итог может измениться
      </p>
    </template>
    <div v-else class="payment-card__placeholder" role="status">
      <div class="skeleton" aria-hidden="true">
        <span class="skeleton__bar skeleton__bar--wide"></span>
        <span class="skeleton__bar"></span>
        <span class="skeleton__bar skeleton__bar--short"></span>
      </div>
      <p class="payment-card__placeholder-text">
        Счёт будет выставлен, когда предложение будет готово.
      </p>
    </div>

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
          <p class="payment-steps__hint">{{ stepHint(index) }}</p>
        </div>
      </li>
    </ol>
  </section>
</template>