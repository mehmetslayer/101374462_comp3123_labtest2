import { convertTemp, formatTime } from '../utils/format'

const windDirection = (deg) => ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(deg / 45) % 8]

function DetailRow({ label, value }) {
  return (
    <div className="detail-row">
      <span className="detail-label">{label}</span>
      <span className="detail-value">{value}</span>
    </div>
  )
}

function WeatherDetails({ weather, unit }) {
  const { main, wind, clouds, visibility, sys, timezone, coord } = weather

  const rows = [
    { label: 'Humidity', value: `${main.humidity} %` },
    { label: 'Wind', value: `${Math.round(wind.speed * 3.6)} km/h ${windDirection(wind.deg)}` },
    { label: 'Air Pressure', value: `${main.pressure} mb` },
    { label: 'Max Temp', value: `${convertTemp(main.temp_max, unit)} °${unit}` },
    { label: 'Min Temp', value: `${convertTemp(main.temp_min, unit)} °${unit}` },
    { label: 'Cloudiness', value: `${clouds.all} %` },
    { label: 'Visibility', value: `${(visibility / 1000).toFixed(1)} km` },
    { label: 'Sunrise', value: formatTime(sys.sunrise, timezone) },
    { label: 'Sunset', value: formatTime(sys.sunset, timezone) },
    { label: 'Coordinates', value: `${coord.lat.toFixed(2)}, ${coord.lon.toFixed(2)}` },
  ]

  return (
    <div className="details">
      {rows.map((row) => (
        <DetailRow key={row.label} label={row.label} value={row.value} />
      ))}
    </div>
  )
}

export default WeatherDetails