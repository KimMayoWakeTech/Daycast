<script setup>
defineProps({
  weather: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section class="rounded-lg border p-6">
    <h2 class="text-2xl font-bold">
      {{ weather.location.name }}, {{ weather.location.region }}
    </h2>

    <p>{{ weather.location.country }}</p>

    <div class="flex items-center gap-4 my-4">
      <img
        :src="'https:' + weather.current.condition.icon"
        alt=""
        width="64"
        height="64"
      />

      <p class="text-4xl font-bold">
        {{ Math.round(weather.current.temp_f) }}°F
      </p>
    </div>

    <p class="text-lg">
      {{ weather.current.condition.text }}
    </p>

    <div class="flex gap-6 mt-4">
      <p>
        High: {{ Math.round(weather.forecast.forecastday[0].day.maxtemp_f) }}°F
      </p>

      <p>
        Low: {{ Math.round(weather.forecast.forecastday[0].day.mintemp_f) }}°F
      </p>
    </div>
  </section>
</template>