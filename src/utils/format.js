// API gives UTC timestamps + the city's offset in seconds; shift and read with UTC
const cityDate = (unix, offset) => new Date((unix + offset) * 1000)

export const formatDay = (unix, offset, style = 'long') =>
  cityDate(unix, offset).toLocaleDateString('en-US', { weekday: style, timeZone: 'UTC' })

export const formatDate = (unix, offset) =>
  cityDate(unix, offset).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })

export const formatTime = (unix, offset) =>
  cityDate(unix, offset).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  })

export const convertTemp = (celsius, unit) =>
  Math.round(unit === 'F' ? (celsius * 9) / 5 + 32 : celsius)

export const capitalize = (text) => text.replace(/\b\w/g, (c) => c.toUpperCase())

const THEMES = {
  Clear: 'theme-clear',
  Clouds: 'theme-clouds',
  Rain: 'theme-rain',
  Drizzle: 'theme-rain',
  Thunderstorm: 'theme-storm',
  Snow: 'theme-snow',
}

export const themeFor = (weather) => {
  if (!weather) return 'theme-default'
  const { main, icon } = weather.weather[0]
  if (icon.endsWith('n')) return 'theme-night'
  return THEMES[main] || 'theme-mist'
}