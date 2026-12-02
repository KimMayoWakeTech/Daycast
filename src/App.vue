<script setup>
import { ref, onMounted } from 'vue'
import { getWeather } from './services/weatherService.js'
import SearchBar from './components/SearchBar.vue'
import CurrentWeather from './components/CurrentWeather.vue'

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

    <CurrentWeather v-else-if="weather" :weather="weather" />
  </main>
</template>