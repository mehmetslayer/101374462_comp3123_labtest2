import { iconUrl } from '../services/weatherService'
import { convertTemp, formatDay } from '../utils/format'

function Forecast({ days, offset, unit }) {
  if (!days.length) return null

  return (
    <div className="forecast">
      {days.map((day, index) => (
        <div key={day.dt} className={`forecast-day ${index === 0 ? 'today' : ''}`}>
          <span className="forecast-name">
            {index === 0 ? 'Today' : formatDay(day.dt, offset, 'short')}
          </span>
          <img src={iconUrl(day.weather[0].icon)} alt={day.weather[0].description} />
          <span className="forecast-temp">
            {convertTemp(day.main.temp, unit)}°{unit}
          </span>
        </div>
      ))}
    </div>
  )
}

export default Forecast