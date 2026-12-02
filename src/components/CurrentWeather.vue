<script setup>
defineProps({
  weather: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section class="bg-white rounded-2xl border border-blush shadow-sm p-6">
    <h2 class="text-2xl font-bold text-ink">
      {{ weather.location.name }}, {{ weather.location.region }}
    </h2>

    <p class="text-dusky-blue">
      {{ weather.location.country }}
    </p>

    <div class="flex items-center gap-4 my-6">
      <img
        :src="'https:' + weather.current.condition.icon"
        alt=""
        width="80"
        height="80"
      />

      <div>
        <p class="text-6xl font-bold text-ink">
          {{ Math.round(weather.current.temp_f) }}°F
        </p>

        <p class="text-lg text-dusky-blue mt-1">
          {{ weather.current.condition.text }}
        </p>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-4 mt-4">
      <div class="bg-blush/40 rounded-xl p-4">
        <p class="font-medium">High</p>
        <p class="text-2xl font-bold">
          {{ Math.round(weather.forecast.forecastday[0].day.maxtemp_f) }}°F
        </p>
      </div>

      <div class="bg-dusky-blue/10 rounded-xl p-4">
        <p class="font-medium">Low</p>
        <p class="text-2xl font-bold">
          {{ Math.round(weather.forecast.forecastday[0].day.mintemp_f) }}°F
        </p>
      </div>
    </div>
  </section>
</template>