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
    <main class="max-w-5xl mx-auto p-4 md:p-8 min-h-screen">

      <header class="bg-peach rounded-2xl shadow-lg p-6 mb-6">
        <h1 class="text-4xl md:text-5xl font-bold tracking-tight">
          Daycast
        </h1>
        <p class="text-lg mt-1">Know your day.</p>
      </header>

      <div class="bg-cream/95 rounded-2xl shadow-lg p-4 md:p-6">

        <SearchBar @search="searchWeather" />

        <nav
          aria-label="Weather navigation"
          class="flex flex-wrap gap-2 my-6"
        >
          <RouterLink
            to="/"
            class="px-4 py-2 rounded-lg font-medium hover:bg-blush"
            exact-active-class="bg-dusky-blue text-white hover:bg-dusky-blue"
          >
            Current Weather
          </RouterLink>

          <RouterLink
            to="/hourly"
            class="px-4 py-2 rounded-lg font-medium hover:bg-blush"
            exact-active-class="bg-dusky-blue text-white hover:bg-dusky-blue"
          >
            Hourly
          </RouterLink>

          <RouterLink
            to="/forecast"
            class="px-4 py-2 rounded-lg font-medium hover:bg-blush"
            exact-active-class="bg-dusky-blue text-white hover:bg-dusky-blue"
          >
            3 Day Forecast
          </RouterLink>
        </nav>

        <p v-if="loading" role="status" class="p-4">
          Loading weather data...
        </p>

        <p
          v-else-if="error"
          role="alert"
          class="bg-blush text-ink rounded-lg p-4"
        >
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

      </div>
    </main>
  </WeatherBackground>
</template>