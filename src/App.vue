<script setup>
import { ref, onMounted } from 'vue'
import { getWeather } from './services/weatherService.js'
import SearchBar from './components/SearchBar.vue'

const weather = ref(null)
const error = ref('')
const loading = ref(false)

async function searchWeather(location) {
  loading.value = true
  error.value = ''

  try {
    weather.value = await getWeather(location)
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  searchWeather('Wilmington, NC')
})
</script>

<template>
  <main class="p-6">
    <h1 class="text-3xl font-bold">Daycast</h1>
    <p>Know your day.</p>

    <SearchBar @search="searchWeather" />

    <p v-if="loading" role="status">
      Loading weather data...
    </p>

    <p v-else-if="error" role="alert" class="text-red-600">
      {{ error }}
    </p>

    <div v-else-if="weather">
      <h2>{{ weather.location.name }}, {{ weather.location.region }}</h2>
      <p>{{ weather.location.country }}</p>
      <p>Temperature: {{ weather.current.temp_f }}°F</p>
      <p>Conditions: {{ weather.current.condition.text }}</p>
    </div>
  </main>
</template>