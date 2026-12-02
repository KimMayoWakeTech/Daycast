# Daycast

**Know your day.**
**Live Application:** [Daycast](https://kimmayowaketech.github.io/Daycast/)

Daycast is a responsive weather application that provides current weather conditions, hourly weather data, and three-day forecasts for locations worldwide.

Developed by Kim Mayo as the final project for WEB 125 — Web Frameworks at Wake Technical Community College.

## Features

- Search for weather by city name or ZIP code.
- View current temperature, weather conditions, and daily high and low temperatures.
- Explore hourly temperature and rainfall forecasts through an interactive chart.
- Access hourly forecast data through an expandable, accessible table.
- View three-day forecasts with weather conditions and daily high and low temperatures.
- Save, select, and remove favorite locations.
- Retain saved locations using browser local storage.
- Display dynamic background photographs based on current weather conditions.
- Responsive design for desktop and mobile devices.
- Keyboard-accessible navigation and visible focus indicators.

## Technologies

- Vue 3
- Vite
- Vue Router
- Tailwind CSS
- Chart.js
- vue-chartjs
- WeatherAPI
- Browser Local Storage
- Git and GitHub

## Local Installation

1. Clone the repository.
2. Install dependencies using `npm install`.
3. Obtain a free API key from [WeatherAPI](https://www.weatherapi.com/).
4. Create a `.env.local` file in the project root.
5. Add `VITE_WEATHER_API_KEY=your_api_key_here` to the file.
6. Start the development server using `npm run dev`.

## Production Build

Run `npm run build` to generate the production files.

Run `npm run preview` to preview the production build locally.

## Design Palette

| Color | Hex Code |
|---|---|
| Sunset Peach | #F4A261 |
| Warm Coral | #E76F51 |
| Soft Blush | #F7C6B5 |
| Dusky Blue | #536B88 |
| Warm Cream | #FFF8F2 |
| Deep Ink | #243447 |

## Testing and Accessibility

Daycast was developed incrementally using feature branches, pull requests, and manual functional and regression testing.

Testing included weather API integration, location searches, forecast accuracy against returned API data, saved location persistence, dynamic backgrounds, mobile responsiveness, and keyboard navigation.

Accessibility considerations include semantic HTML, labeled form controls, visible focus indicators, semantic data tables, and an accessible data alternative to the hourly forecast chart.

## Image Credits

- **Clear weather:** [Landscape Photograph of Skies](https://www.pexels.com/photo/landscape-photograph-of-skies-912364/) by Brett Sayles, via Pexels.
- **Rainy weather:** [Photo of Water Drops](https://www.pexels.com/photo/photo-of-a-water-drops-12179233/) by K Kannan, via Pexels.

Background photographs are stored in WebP format for improved web performance.

Weather data and weather condition icons are provided by [WeatherAPI](https://www.weatherapi.com/).