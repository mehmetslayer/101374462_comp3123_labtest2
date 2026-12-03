import axios from 'axios'
import { from, forkJoin, map } from 'rxjs'

const API_KEY = import.meta.env.VITE_OWM_API_KEY

const api = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
  params: { appid: API_KEY, units: 'metric' },
})

export const iconUrl = (icon, size = '2x') =>
  `https://openweathermap.org/img/wn/${icon}@${size}.png`

// Forecast endpoint returns 3-hour steps; keep the entry closest to noon for each day
const toDaily = (list) => {
  const days = {}
  list.forEach((item) => {
    const [date, time] = item.dt_txt.split(' ')
    const hour = Number(time.slice(0, 2))
    if (!days[date] || Math.abs(hour - 12) < Math.abs(days[date].hour - 12)) {
      days[date] = { ...item, hour }
    }
  })
  return Object.values(days).slice(0, 5)
}

export const getWeather = (city) =>
  forkJoin({
    current: from(api.get('/weather', { params: { q: city } })).pipe(map((res) => res.data)),
    forecast: from(api.get('/forecast', { params: { q: city } })).pipe(
      map((res) => toDaily(res.data.list))
    ),
  })