<script setup lang="ts">
import { order } from '../data/order'
</script>

<template>
  <section class="card payer-card">
    <h2 class="card__title">Реквизиты плательщика</h2>
    <dl class="payer-card__list">
      <div class="payer-card__field">
        <dt>Наименование</dt>
        <dd>{{ order.payer.name }}</dd>
      </div>
      <div class="payer-card__field">
        <dt>ИНН</dt>
        <dd>{{ order.payer.inn }}</dd>
      </div>
      <div class="payer-card__field">
        <dt>КПП</dt>
        <dd>{{ order.payer.kpp }}</dd>
      </div>
      <div class="payer-card__field">
        <dt>Адрес</dt>
        <dd>{{ order.payer.address }}</dd>
      </div>
      <div class="payer-card__field">
        <dt>E-mail</dt>
        <dd>{{ order.payer.email }}</dd>
      </div>
    </dl>
    <p class="payer-card__note">{{ order.payer.note }}</p>
  </section>
</template>