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
    <nav aria-label="Weather navigation" class="flex flex-wrap gap-4 my-4">
      <RouterLink to="/" class="text-blue-600 underline">
        Current Weather
      </RouterLink>

      <RouterLink to="/hourly" class="text-blue-600 underline">
        Hourly
      </RouterLink>

      <RouterLink to="/forecast" class="text-blue-600 underline">
        3 Day Forecast
      </RouterLink>
    </nav>

    <p v-if="loading" role="status">
      Loading weather data...
    </p>

    <p v-else-if="error" role="alert" class="text-red-600">
      {{ error }}
    </p>

    <RouterView v-else-if="weather" :weather="weather" />
  </main>
</template>