<script setup lang="ts">
import { computed, ref } from 'vue'
import { order } from './data/order'
import { isPhaseKey, phases, type PhaseKey } from './data/phases'
import DemoSwitcher from './components/DemoSwitcher.vue'
import StatusBanner from './components/StatusBanner.vue'
import OrderTimeline from './components/OrderTimeline.vue'
import PaymentCard from './components/PaymentCard.vue'
import ItemsTable from './components/ItemsTable.vue'
import TotalCard from './components/TotalCard.vue'
import PayerCard from './components/PayerCard.vue'

function readStateFromUrl(): PhaseKey {
  const value = new URLSearchParams(window.location.search).get('state')
  return isPhaseKey(value) ? value : 'matching'
}

const phaseKey = ref<PhaseKey>(readStateFromUrl())
const phase = computed(() => phases[phaseKey.value])

function setPhase(key: PhaseKey) {
  phaseKey.value = key
  const url = new URL(window.location.href)
  url.searchParams.set('state', key)
  window.history.replaceState(null, '', url)
}
</script>

<template>
  <div class="page">
    <header class="header">
      <div class="header__brand">
        <svg class="header__logo" viewBox="0 0 64 64" aria-hidden="true">
          <rect width="64" height="64" rx="14" fill="var(--accent)" />
          <path
            d="M20 24h24v22a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4z"
            fill="#fff"
          />
          <path
            d="M26 24v-5a6 6 0 0 1 12 0v5"
            stroke="#fff"
            stroke-width="4"
            fill="none"
            stroke-linecap="round"
          />
        </svg>
        <div class="header__titles">
          <span class="header__title">Кабинет покупателя</span>
          <span class="header__order">Заявка №{{ order.number }}</span>
        </div>
      </div>
      <DemoSwitcher :current="phaseKey" @change="setPhase" />
    </header>

    <main class="main">
      <StatusBanner :phase="phase" />

      <div class="grid-2">
        <OrderTimeline :phase="phase" />
        <PaymentCard :phase="phase" />
      </div>

      <ItemsTable :empty="phase.key === 'received'" />
      <TotalCard v-if="phase.key !== 'received'" :invoice-issued="phase.invoiceIssued" />
      <PayerCard />
    </main>

    <footer class="footer">
      Прототип кабинета покупателя. Все данные учебные и вымышленные; счёт не предназначен
      для оплаты.
    </footer>
  </div>
</template>