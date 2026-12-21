<script setup lang="ts">
import { phaseOrder, phases, type PhaseKey } from '../data/phases'

defineProps<{ current: PhaseKey }>()
const emit = defineEmits<{ change: [phase: PhaseKey] }>()
</script>

<template>
  <div class="demo-switcher" role="group" aria-label="Демо-состояния заявки">
    <span class="demo-switcher__caption">Демо: состояние заявки</span>
    <div class="demo-switcher__buttons">
      <button
        v-for="key in phaseOrder"
        :key="key"
        type="button"
        class="demo-switcher__btn"
        :class="{ 'is-active': key === current }"
        :aria-pressed="key === current"
        @click="emit('change', key)"
      >
        {{ phases[key].label }}
      </button>
    </div>
  </div>
</template>