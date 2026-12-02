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
  <section class="rounded-lg border p-6">
    <h2 class="text-2xl font-bold mb-4">
      Hourly Forecast
    </h2>

    <p class="mb-4">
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
  </section>
</template>