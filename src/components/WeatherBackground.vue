<script setup>
import { computed } from 'vue'
import clearWeather from '../assets/sunny-weather.webp'
import rainyWeather from '../assets/rainy-weather.webp'

const props = defineProps({
  weather: {
    type: Object,
    default: null
  }
})

const backgroundImage = computed(() => {
  const condition = props.weather?.current.condition.text.toLowerCase() || ''

  const isRainy = /rain|drizzle|thunder|sleet|snow/.test(condition)

  return isRainy ? rainyWeather : clearWeather
})
</script>

<template>
  <div
    class="min-h-screen bg-cover bg-center bg-fixed"
    :style="{ backgroundImage: `url(${backgroundImage})` }"
  >
    <slot />
  </div>
</template>