import { createRouter, createWebHashHistory } from 'vue-router'
import CurrentWeather from '../components/CurrentWeather.vue'
import HourlyChart from '../components/HourlyChart.vue'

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
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router