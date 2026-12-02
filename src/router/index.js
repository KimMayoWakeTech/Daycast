import { createRouter, createWebHashHistory } from 'vue-router'
import CurrentWeather from '../components/CurrentWeather.vue'
import HourlyChart from '../components/HourlyChart.vue'
import Forecast from '../components/Forecast.vue'

const routes = [
  {
    path: '/',
    name: 'current',
    component: CurrentWeather
  },
  {
    path: '/hourly',
    name: 'hourly',
    component: HourlyChart
  },
  {
    path: '/forecast',
    name: 'forecast',
    component: Forecast
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router