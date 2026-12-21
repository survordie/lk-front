<script setup lang="ts">
import { order } from '../data/order'
import { formatLineTotal, formatMoney } from '../lib/format'

defineProps<{ empty: boolean }>()
</script>

<template>
  <section class="card items-card">
    <div v-if="empty" class="items-card__empty">
      <h2 class="card__title">Товарные позиции</h2>
      <p class="items-card__empty-text">
        Подбор товаров ещё не начинался — показывать нечего. Позиции заявки и
        предварительный итог появятся здесь, когда менеджер их подберёт.
      </p>
    </div>

    <template v-if="!empty">
      <div class="items-card__head">
        <h2 class="card__title">Товарные позиции</h2>
        <div class="items-card__chips">
          <span class="chip chip--ok">подобрано {{ order.processedCount }}</span>
          <span class="chip chip--warn">ожидает подбора {{ order.totalCount - order.processedCount }}</span>
        </div>
      </div>

      <div class="items-table" role="table" aria-label="Позиции заявки и предложения поставщика">
        <div class="items-table__row items-table__head" role="row">
          <span class="cell cell--num">№</span>
          <span class="cell">Вы запросили</span>
          <span class="cell">Предложено поставщиком</span>
          <span class="cell cell--right">Кол-во</span>
          <span class="cell cell--right">Цена</span>
          <span class="cell cell--right">Сумма</span>
          <span class="cell">Отгрузка</span>
        </div>

        <div
          v-for="item in order.items"
          :key="item.id"
          class="items-table__row"
          :class="{ 'is-pending': item.status === 'pending' }"
          role="row"
        >
          <span class="cell cell--num" data-label="№">{{ item.id }}</span>

          <span class="cell" data-label="Вы запросили">
            <span class="cell__name">{{ item.clientName }}</span>
          </span>

          <span class="cell" data-label="Предложено поставщиком">
            <template v-if="item.supplierName">
              <span class="cell__name">{{ item.supplierName }}</span>
              <span class="cell__sku">артикул {{ item.supplierSku }}</span>
            </template>
            <span v-else class="cell__pending">
              Подбор не завершён — товар будет предложен позже
            </span>
          </span>

          <span class="cell cell--right" data-label="Кол-во">{{ item.quantity }} {{ item.unit }}</span>

          <span class="cell cell--right" data-label="Цена">
            {{ item.unitPriceKopecks === null ? 'Уточняется' : formatMoney(item.unitPriceKopecks) }}
          </span>

          <span class="cell cell--right cell--total" data-label="Сумма">
            {{ formatLineTotal(item.lineTotalKopecks) }}
          </span>

          <span class="cell cell--eta" data-label="Отгрузка">
            {{ item.shippingEta ?? 'Станет известна после подбора' }}
          </span>
        </div>
      </div>

      <p class="items-card__note">
        Наименования в вашей заявке и у поставщика могут отличаться — рядом показано, что именно
        вам предлагают. Позиция без подбора не бесплатна: её цена появится после подбора и изменит итог.
      </p>
    </template>
  </section>
</template>