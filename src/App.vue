<script setup>
import { ref, onMounted, watch } from 'vue'
import { getWeather } from './services/weatherService.js'
import SearchBar from './components/SearchBar.vue'
import SavedLocations from './components/SavedLocations.vue'
import WeatherBackground from './components/WeatherBackground.vue'


const weather = ref(null)
const error = ref('')
const loading = ref(false)

const savedLocations = ref(
  JSON.parse(localStorage.getItem('daycast-locations') || '[]')
)

watch(savedLocations, (locations) => {
  localStorage.setItem('daycast-locations', JSON.stringify(locations))
}, { deep: true })

function saveLocation() {
  if (!weather.value) return

  const location = weather.value.location
  const id = `${location.lat},${location.lon}`

  if (savedLocations.value.some(saved => saved.id === id)) {
    return
  }

  savedLocations.value.push({
    id: id,
    name: [location.name, location.region, location.country]
      .filter(Boolean)
      .join(', '),
    query: id
  })
}

function removeLocation(id) {
  savedLocations.value = savedLocations.value.filter(
    location => location.id !== id
  )
}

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
  <WeatherBackground :weather="weather">
    <main class="max-w-5xl mx-auto p-6 bg-white/90 min-h-screen">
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
    <SavedLocations
      v-if="weather && !loading && !error && $route.name === 'current'"
      :locations="savedLocations"
      @save="saveLocation"
      @select="searchWeather"
      @remove="removeLocation"
    />
    </main>
  </WeatherBackground>
</template>