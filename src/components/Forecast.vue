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
  <section class="bg-white rounded-2xl border border-blush shadow-sm p-6">
    <h2 class="text-2xl font-bold text-ink mb-2">
      3 Day Forecast
    </h2>

    <p class="text-dusky-blue mb-6">
      Three-day weather forecast for {{ weather.location.name }}.
    </p>

    <div class="overflow-x-auto rounded-xl">
      <table class="w-full text-left">
        <caption class="sr-only">
          Three-day weather forecast with conditions and daily
          high and low temperatures
        </caption>

        <thead class="bg-dusky-blue text-white">
          <tr>
            <th scope="col" class="p-4">Date</th>
            <th scope="col" class="p-4">Conditions</th>
            <th scope="col" class="p-4">High</th>
            <th scope="col" class="p-4">Low</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="day in weather.forecast.forecastday"
            :key="day.date"
            class="odd:bg-cream even:bg-white border-b border-blush"
          >
            <th scope="row" class="p-4 font-medium">
              {{ formatDate(day.date) }}
            </th>

            <td class="p-4">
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

            <td class="p-4 font-semibold">
              {{ Math.round(day.day.maxtemp_f) }}°F
            </td>

            <td class="p-4 font-semibold text-dusky-blue">
              {{ Math.round(day.day.mintemp_f) }}°F
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>