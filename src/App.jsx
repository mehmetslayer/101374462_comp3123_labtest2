import { useEffect, useRef, useState } from 'react'
import { Subject, of } from 'rxjs'
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  filter,
  map,
  switchMap,
  tap,
} from 'rxjs/operators'
import { getWeather } from './services/weatherService'
import { themeFor } from './utils/format'
import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import Forecast from './components/Forecast'
import WeatherDetails from './components/WeatherDetails'
import './App.css'

function App() {
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [unit, setUnit] = useState('C')
  const search$ = useRef(new Subject()).current

  useEffect(() => {
    const subscription = search$
      .pipe(
        map((city) => city.trim()),
        filter((city) => city.length > 0),
        debounceTime(600),
        distinctUntilChanged((a, b) => a.toLowerCase() === b.toLowerCase()),
        tap(() => {
          setLoading(true)
          setError('')
        }),
        // switchMap cancels the previous request if a new search comes in
        switchMap((city) =>
          getWeather(city).pipe(
            map((data) => ({ data })),
            catchError((err) => of({ err }))
          )
        )
      )
      .subscribe(({ data, err }) => {
        setLoading(false)
        if (err) {
          setError(
            err.response?.status === 404
              ? 'City not found. Check the spelling and try again.'
              : 'Could not load weather data. Please try again later.'
          )
          return
        }
        setWeather(data.current)
        setForecast(data.forecast)
      })

    search$.next('Toronto')
    return () => subscription.unsubscribe()
  }, [search$])

  return (
    <div className={`app ${themeFor(weather)}`}>
      <header className="app-header">
        <h1>
          Weather <span>Forecast</span>
        </h1>
        <SearchBar onSearch={(city) => search$.next(city)} unit={unit} onUnitChange={setUnit} />
      </header>

      {error && <p className="status error">{error}</p>}
      {loading && !error && <p className="status">Loading weather...</p>}

      {weather && (
        <main className={`dashboard ${loading ? 'is-loading' : ''}`}>
          <CurrentWeather weather={weather} unit={unit} />
          <section className="side-panel">
            <Forecast days={forecast} offset={weather.timezone} unit={unit} />
            <WeatherDetails weather={weather} unit={unit} />
          </section>
        </main>
      )}

      <footer className="app-footer">Data from OpenWeatherMap</footer>
    </div>
  )
}

export default App