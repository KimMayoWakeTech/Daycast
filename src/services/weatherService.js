const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
const BASE_URL = 'https://api.weatherapi.com/v1'

export async function getWeather(location) {
  const response = await fetch(
    `${BASE_URL}/forecast.json?key=${API_KEY}&q=${encodeURIComponent(location)}&days=3&aqi=no&alerts=no`
  )

  if (!response.ok) {
    throw new Error('Unable to retrieve weather data.')
  }

  return await response.json()
}