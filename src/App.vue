<script setup>
import { ref, onMounted } from 'vue'
import { getWeather } from './services/weatherService.js'

const weather = ref(null)
const error = ref('')

onMounted(async () => {
  try {
    weather.value = await getWeather('Wilmington, NC')
  } catch (err) {
    error.value = err.message
  }
})
</script>

<template>
  <main class="p-6">
    <h1 class="text-3xl font-bold">Daycast</h1>
    <p>Know your day.</p>

    <div v-if="weather">
      <h2>{{ weather.location.name }}, {{ weather.location.region }}</h2>
      <p>{{ weather.location.country }}</p>
      <p>Temperature: {{ weather.current.temp_f }}°F</p>
      <p>Conditions: {{ weather.current.condition.text }}</p>
    </div>

    <p v-else-if="error">{{ error }}</p>
    <p v-else>Loading weather data...</p>
  </main>
</template>