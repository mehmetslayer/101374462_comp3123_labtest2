import { iconUrl } from '../services/weatherService'
import { capitalize, convertTemp, formatDate, formatDay } from '../utils/format'

function CurrentWeather({ weather, unit }) {
  const { name, sys, dt, timezone, main } = weather
  const condition = weather.weather[0]

  return (
    <section className="current-card">
      <div>
        <h2 className="day">{formatDay(dt, timezone)}</h2>
        <p className="date">{formatDate(dt, timezone)}</p>
        <p className="location">
          {name}, {sys.country}
        </p>
      </div>

      <img className="main-icon" src={iconUrl(condition.icon, '4x')} alt={condition.description} />

      <div>
        <p className="temp">
          {convertTemp(main.temp, unit)}°{unit}
        </p>
        <p className="condition">{capitalize(condition.description)}</p>
        <p className="feels-like">
          Feels like {convertTemp(main.feels_like, unit)}°{unit}
        </p>
      </div>
    </section>
  )
}

export default CurrentWeather