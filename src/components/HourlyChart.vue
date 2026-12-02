<script setup>
import { computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

const props = defineProps({
  weather: {
    type: Object,
    required: true
  }
})

const hourlyData = computed(() =>
  props.weather.forecast.forecastday[0].hour
)

const chartData = computed(() => ({
  labels: hourlyData.value.map(hour => hour.time.slice(-5)),
  datasets: [
    {
      label: 'Temperature (°F)',
      data: hourlyData.value.map(hour => hour.temp_f),
      borderColor: '#E76F51',
      backgroundColor: '#E76F51',
      yAxisID: 'temperature',
      tension: 0.3
    },
    {
      label: 'Rainfall (in)',
      data: hourlyData.value.map(hour => hour.precip_in),
      borderColor: '#536B88',
      backgroundColor: '#536B88',
      yAxisID: 'rainfall',
      tension: 0.3
    }
  ]
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    temperature: {
      type: 'linear',
      position: 'left',
      title: {
        display: true,
        text: 'Temperature (°F)'
      }
    },
    rainfall: {
      type: 'linear',
      position: 'right',
      beginAtZero: true,
      title: {
        display: true,
        text: 'Rainfall (in)'
      },
      grid: {
        drawOnChartArea: false
      }
    }
  }
}
</script>

<template>
  <section class="bg-white rounded-2xl border border-blush shadow-sm p-6">
    <h2 class="text-2xl font-bold text-ink mb-2">
      Hourly Forecast
    </h2>

    <p class="text-dusky-blue mb-6">
      Hourly temperature and rainfall for
      {{ weather.location.name }}.
    </p>

    <div class="h-80">
      <Line
        :data="chartData"
        :options="chartOptions"
        aria-label="Hourly temperature and rainfall forecast"
        role="img"
      />
    </div>
    <details class="mt-6">
      <summary class="cursor-pointer font-medium text-dusky-blue">
        View hourly forecast data
      </summary>

      <div class="overflow-x-auto mt-4 rounded-xl">
        <table class="w-full text-left">
          <caption class="sr-only">
            Hourly temperature and rainfall forecast data
          </caption>

          <thead class="bg-dusky-blue text-white">
            <tr>
              <th scope="col" class="p-3">Time</th>
              <th scope="col" class="p-3">Temperature (°F)</th>
              <th scope="col" class="p-3">Rainfall (in)</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="hour in hourlyData"
              :key="hour.time"
              class="odd:bg-cream even:bg-white border-b border-blush"
            >
              <th scope="row" class="p-3 font-medium">
                {{ hour.time.slice(-5) }}
              </th>
              <td class="p-3">{{ hour.temp_f }}</td>
              <td class="p-3">{{ hour.precip_in }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </details>
  </section>
</template>