<script setup>
defineProps({
  weather: {
    type: Object,
    required: true
  }
})

function formatDate(date) {
  return new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  })
}
</script>

<template>
  <section class="rounded-lg border p-6">
    <h2 class="text-2xl font-bold mb-4">
      3 Day Forecast
    </h2>

    <p class="mb-4">
      Three-day weather forecast for {{ weather.location.name }}.
    </p>

    <div class="overflow-x-auto">
      <table class="w-full text-left">
        <caption class="sr-only">
          Three-day weather forecast with conditions and daily high
          and low temperatures
        </caption>

        <thead>
          <tr class="border-b">
            <th scope="col" class="p-3">Date</th>
            <th scope="col" class="p-3">Conditions</th>
            <th scope="col" class="p-3">High</th>
            <th scope="col" class="p-3">Low</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="day in weather.forecast.forecastday"
            :key="day.date"
            class="border-b"
          >
            <th scope="row" class="p-3">
              {{ formatDate(day.date) }}
            </th>

            <td class="p-3">
              <div class="flex items-center gap-2">
                <img
                  :src="'https:' + day.day.condition.icon"
                  alt=""
                  width="40"
                  height="40"
                />
                {{ day.day.condition.text }}
              </div>
            </td>

            <td class="p-3">
              {{ Math.round(day.day.maxtemp_f) }}°F
            </td>

            <td class="p-3">
              {{ Math.round(day.day.mintemp_f) }}°F
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>