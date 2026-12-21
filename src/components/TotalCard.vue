<script setup lang="ts">
import { computed } from 'vue'
import { order } from '../data/order'
import { formatMoney } from '../lib/format'

defineProps<{ invoiceIssued: boolean }>()

const pendingItem = computed(() => order.items.find((item) => item.status === 'pending'))
const downloadUrl = `${import.meta.env.BASE_URL}invoice-demo.pdf`
const downloadName = `Счёт-${order.invoice.number}.pdf`
</script>

<template>
  <section class="card total-card">
    <div class="total-card__summary">
      <span class="total-card__label">Итого по подобранным позициям</span>
      <strong class="total-card__amount">{{ formatMoney(order.totalKopecks) }}</strong>
      <span class="total-card__note">
        В итог не входит позиция
        «{{ pendingItem?.clientName }}» ({{ pendingItem?.quantity }} {{ pendingItem?.unit }}) —
        она ещё подбирается, поэтому сумма может измениться.
      </span>
    </div>
    <div class="total-card__actions">
      <a v-if="invoiceIssued" class="btn btn--primary" :href="downloadUrl" :download="downloadName">
        Скачать счёт (PDF)
      </a>
      <span class="total-card__hint">
        <template v-if="invoiceIssued">
          Учебный счёт {{ order.invoice.number }}. Не для реальных платежей.
        </template>
        <template v-else>
          Счёт станет доступен для скачивания, когда предложение будет готово.
        </template>
      </span>
    </div>
  </section>
</template>